package main

import (
	"bytes"
	"embed"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"io"
	"io/fs"
	"net"
	"net/http"
	"net/url"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"sort"
	"strconv"
	"strings"
	"sync"
	"sync/atomic"
	"time"
	"unicode"
)

//go:embed web/*
var assets embed.FS
var dir string
var mu sync.Mutex
var closeGeneration atomic.Uint64
var browserMu sync.Mutex
var browserProcess *os.Process

func shutdown() {
	mu.Lock()
	defer mu.Unlock()
	browserMu.Lock()
	if browserProcess != nil {
		_ = browserProcess.Kill()
	}
	browserMu.Unlock()
	os.Exit(0)
}

var client = &http.Client{Timeout: 25 * time.Second}

type Obj = map[string]any

func read(name string) Obj {
	b, e := os.ReadFile(filepath.Join(dir, name))
	if e != nil {
		return Obj{}
	}
	v := Obj{}
	if json.Unmarshal(b, &v) != nil || v == nil {
		return Obj{}
	}
	return v
}
func write(name string, v Obj) error {
	mu.Lock()
	defer mu.Unlock()
	b, e := json.MarshalIndent(v, "", "  ")
	if e != nil {
		return e
	}
	p := filepath.Join(dir, name)
	if old, e := os.ReadFile(p); e == nil {
		if e = os.WriteFile(p+".bak", old, 0600); e != nil {
			return e
		}
	}
	if e = os.WriteFile(p+".tmp", b, 0600); e != nil {
		return e
	}
	return os.Rename(p+".tmp", p)
}
func str(v any) string { s, _ := v.(string); return s }
func respond(w http.ResponseWriter, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	json.NewEncoder(w).Encode(v)
}
func fail(w http.ResponseWriter, e string) { w.WriteHeader(400); respond(w, Obj{"error": e}) }
func get(raw string, q url.Values, bearer string) (Obj, error) {
	u, _ := url.Parse(raw)
	u.RawQuery = q.Encode()
	req, _ := http.NewRequest("GET", u.String(), nil)
	if bearer != "" {
		req.Header.Set("Authorization", "Bearer "+bearer)
	}
	req.Header.Set("User-Agent", "Completionist/0.2")
	r, e := client.Do(req)
	if e != nil {
		return nil, fmt.Errorf("Bağlantı kurulamadı")
	}
	defer r.Body.Close()
	if r.StatusCode != 200 {
		return nil, fmt.Errorf("Servis HTTP %d döndürdü; anahtar ve profil ayarlarını kontrol et", r.StatusCode)
	}
	var v Obj
	if json.NewDecoder(io.LimitReader(r.Body, 20<<20)).Decode(&v) != nil || v == nil {
		return nil, fmt.Errorf("Servis geçersiz yanıt döndürdü")
	}
	return v, nil
}
func m(v any) Obj     { o, _ := v.(map[string]any); return o }
func arr(v any) []any { a, _ := v.([]any); return a }
func num(v any) int   { f, _ := v.(float64); return int(f) }
func steamID(c Obj) (string, error) {
	s := str(c["steamUser"])
	if s == "" {
		return "", fmt.Errorf("Steam profil adını veya SteamID64 değerini Ayarlar’a gir")
	}
	if len(s) == 17 {
		if _, e := strconv.ParseUint(s, 10, 64); e == nil {
			return s, nil
		}
	}
	v, e := get("https://api.steampowered.com/ISteamUser/ResolveVanityURL/v1/", url.Values{"key": {str(c["steamKey"])}, "vanityurl": {s}}, "")
	if e != nil {
		return "", e
	}
	id := str(m(v["response"])["steamid"])
	if id == "" {
		return "", fmt.Errorf("Steam profili bulunamadı")
	}
	return id, nil
}

// RA catalog responses are arrays, unlike the player endpoints.
func getArray(raw string, q url.Values) ([]Obj, error) {
	u, _ := url.Parse(raw)
	u.RawQuery = q.Encode()
	req, _ := http.NewRequest("GET", u.String(), nil)
	req.Header.Set("User-Agent", "Completionist/0.3")
	r, e := client.Do(req)
	if e != nil {
		return nil, fmt.Errorf("Retro kataloğuna bağlanılamadı")
	}
	defer r.Body.Close()
	if r.StatusCode != 200 {
		return nil, fmt.Errorf("Retro HTTP %d", r.StatusCode)
	}
	var rows []Obj
	if json.NewDecoder(io.LimitReader(r.Body, 32<<20)).Decode(&rows) != nil || rows == nil {
		return nil, fmt.Errorf("Retro katalog yanıtı geçersiz")
	}
	return rows, nil
}
func titleKey(s string) string {
	return strings.Map(func(r rune) rune {
		if unicode.IsLetter(r) || unicode.IsDigit(r) {
			return unicode.ToLower(r)
		}
		return -1
	}, s)
}
func raCatalog(key string, id int) ([]Obj, error) {
	path := filepath.Join(dir, "cache", fmt.Sprintf("ra-catalog-%d.json", id))
	var rows []Obj
	if info, e := os.Stat(path); e == nil && time.Since(info.ModTime()) < 7*24*time.Hour {
		if b, e := os.ReadFile(path); e == nil && json.Unmarshal(b, &rows) == nil && rows != nil {
			return rows, nil
		}
	}
	rows, e := getArray("https://retroachievements.org/API/API_GetGameList.php", url.Values{"y": {key}, "i": {strconv.Itoa(id)}, "f": {"1"}})
	if e != nil {
		return nil, e
	}
	if b, e := json.Marshal(rows); e == nil {
		os.MkdirAll(filepath.Dir(path), 0700)
		os.WriteFile(path, b, 0600)
	}
	return rows, nil
}
func raMatches(key string, names []string) (Obj, error) {
	if key == "" {
		return nil, fmt.Errorf("RetroAchievements API anahtarını Ayarlar'a gir")
	}
	// Scope is explicit; additional consoles can be searched via RA site.
	ids := []int{12, 21, 41, 2, 5, 3, 1, 40, 18, 27, 39, 11, 4, 6, 7, 16}
	wanted := map[string]bool{}
	for _, n := range names {
		wanted[titleKey(n)] = true
	}
	delete(wanted, "")
	results := []Obj{}
	failed := 0
	var lock sync.Mutex
	var wg sync.WaitGroup
	sem := make(chan struct{}, 4)
	for _, id := range ids {
		wg.Add(1)
		go func(id int) {
			defer wg.Done()
			sem <- struct{}{}
			defer func() { <-sem }()
			rows, e := raCatalog(key, id)
			lock.Lock()
			defer lock.Unlock()
			if e != nil {
				failed++
				return
			}
			for _, r := range rows {
				if wanted[titleKey(str(r["Title"]))] && num(r["NumAchievements"]) > 0 {
					results = append(results, r)
				}
			}
		}(id)
	}
	wg.Wait()
	if failed == len(ids) {
		return nil, fmt.Errorf("Retro katalogları okunamadı; API anahtarını veya bağlantını kontrol et")
	}
	sort.Slice(results, func(i, j int) bool { return num(results[i]["ID"]) < num(results[j]["ID"]) })
	return Obj{"results": results, "partial": failed > 0, "scope": "16 sistem kataloğu · Birebir oyun adı eşleşmesi", "failed": failed}, nil
}

func api(w http.ResponseWriter, r *http.Request) {
	if r.Header.Get("X-Completionist") != "1" {
		fail(w, "Yerel istek gerekli")
		return
	}
	w.Header().Set("Cache-Control", "no-store")
	path := strings.TrimPrefix(r.URL.Path, "/api/")
	if path == "windowOpen" || path == "windowClose" {
		if r.Method != "POST" {
			fail(w, "POST gerekli")
			return
		}
		generation := closeGeneration.Add(1)
		respond(w, Obj{"ok": true})
		if path == "windowClose" {
			go func() {
				time.Sleep(7 * time.Second)
				if closeGeneration.Load() == generation {
					shutdown()
				}
			}()
		}
		return
	}
	c := read("settings.json")
	if path == "state" {
		if r.Method == "GET" {
			v := read("library.json")
			if len(v) == 0 {
				v = read("library.json.bak")
			}
			respond(w, v)
			return
		}
		if r.Method == "POST" {
			var v Obj
			if json.NewDecoder(http.MaxBytesReader(w, r.Body, 20<<20)).Decode(&v) != nil || v == nil || v["games"] == nil {
				fail(w, "Geçersiz kayıt")
				return
			}
			if e := write("library.json", v); e != nil {
				fail(w, "Kayıt yazılamadı: "+e.Error())
				return
			}
			respond(w, Obj{"ok": true})
			return
		}
	}
	if path == "settings" {
		if r.Method == "POST" {
			var v Obj
			if json.NewDecoder(http.MaxBytesReader(w, r.Body, 65536)).Decode(&v) != nil {
				fail(w, "Geçersiz ayar")
				return
			}
			for _, k := range []string{"steamUser", "retroUser", "steamKey", "retroKey", "rawgKey", "gridKey"} {
				if x, ok := v[k].(string); ok {
					if strings.HasSuffix(k, "Key") && x == "" {
						continue
					}
					if x == "!clear" {
						x = ""
					}
					c[k] = strings.TrimSpace(x)
				}
			}
			if e := write("settings.json", c); e != nil {
				fail(w, "Ayarlar yazılamadı")
				return
			}
		}
		o := Obj{"steamUser": str(c["steamUser"]), "retroUser": str(c["retroUser"]), "dataPath": dir}
		for _, k := range []string{"steamKey", "retroKey", "rawgKey", "gridKey"} {
			o[k] = str(c[k]) != ""
		}
		respond(w, o)
		return
	}
	if r.Method != "POST" {
		fail(w, "POST gerekli")
		return
	}
	var v Obj
	var e error
	switch path {
	case "journalExport":
		var doc Obj
		if json.NewDecoder(http.MaxBytesReader(w, r.Body, 20<<20)).Decode(&doc) != nil || str(doc["format"]) != "backloggd-transfer" || num(doc["version"]) != 2 || len(arr(doc["entries"])) == 0 {
			fail(w, "Geçersiz aktarım dosyası")
			return
		}
		folder := filepath.Join(dir, "exports")
		if e := os.MkdirAll(folder, 0700); e != nil {
			fail(w, "Dışa aktarım klasörü oluşturulamadı")
			return
		}
		dest := filepath.Join(folder, "backloggd-"+time.Now().Format("20060102-150405.000")+".json")
		b, e := json.MarshalIndent(doc, "", "  ")
		if e != nil {
			fail(w, "JSON oluşturulamadı")
			return
		}
		if e = os.WriteFile(dest, b, 0600); e != nil {
			fail(w, "Aktarım yazılamadı")
			return
		}
		respond(w, Obj{"path": dest, "count": len(arr(doc["entries"]))})
		return
	case "steam", "owned":
		if str(c["steamKey"]) == "" {
			fail(w, "Önce Steam API anahtarını Ayarlar'a gir")
			return
		}
		id, err := steamID(c)
		if err != nil {
			fail(w, err.Error())
			return
		}
		q := url.Values{"key": {str(c["steamKey"])}, "steamid": {id}}
		if path == "owned" {
			q.Set("include_appinfo", "1")
			q.Set("include_played_free_games", "1")
			v, e = get("https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/", q, "")
			if e == nil && m(v["response"])["games"] == nil {
				e = fmt.Errorf("Steam kütüphanesi görünür değil veya boş")
			}
			break
		}
		app := r.URL.Query().Get("app")
		if app == "" {
			app = "12210"
		}
		if _, err := strconv.Atoi(app); err != nil {
			fail(w, "Geçersiz oyun ID")
			return
		}
		q.Set("appid", app)
		q.Set("l", "english")
		v, e = get("https://api.steampowered.com/ISteamUserStats/GetPlayerAchievements/v1/", q, "")
		if e == nil {
			p := m(v["playerstats"])
			if p["success"] != true {
				e = fmt.Errorf("Başarımlar alınamadı; profil ve oyun ayrıntıları herkese açık olmalı")
			} else {
				schema, err := get("https://api.steampowered.com/ISteamUserStats/GetSchemaForGame/v2/", url.Values{"key": {str(c["steamKey"])}, "appid": {app}, "l": {"english"}}, "")
				if err == nil {
					v["schema"] = arr(m(m(schema["game"])["availableGameStats"])["achievements"])
				}
			}
		}
	case "retroSuggestions":
		v, e = retroSuggestions(str(c["retroKey"]))
	case "steamSchema":
		app := r.URL.Query().Get("app")
		if _, err := strconv.Atoi(app); err != nil || str(c["steamKey"]) == "" {
			fail(w, "Steam ayarı veya oyun ID eksik")
			return
		}
		var schema Obj
		schema, e = get("https://api.steampowered.com/ISteamUserStats/GetSchemaForGame/v2/", url.Values{"key": {str(c["steamKey"])}, "appid": {app}, "l": {"english"}}, "")
		if e == nil {
			g := m(schema["game"])
			if g == nil || str(g["gameName"]) == "" {
				v = Obj{"state": "unknown"}
			} else if len(arr(m(g["availableGameStats"])["achievements"])) == 0 {
				v = Obj{"state": "none"}
			} else {
				v = Obj{"state": "known"}
			}
		}
	case "raMatch":
		v, e = raMatches(str(c["retroKey"]), []string{r.URL.Query().Get("q")})
	case "raBatchMatch":
		var body struct{ Names []string }
		if json.NewDecoder(http.MaxBytesReader(w, r.Body, 2<<20)).Decode(&body) != nil || len(body.Names) > 20000 {
			fail(w, "Geçersiz oyun listesi")
			return
		}
		v, e = raMatches(str(c["retroKey"]), body.Names)
	case "savecopy":
		var b struct {
			Name     string
			Original string
			Edited   string
		}
		if json.NewDecoder(http.MaxBytesReader(w, r.Body, 8<<20)).Decode(&b) != nil {
			fail(w, "Geçersiz dosya")
			return
		}
		if len(b.Name) != 7 || !strings.HasPrefix(b.Name, "SGTA4") {
			fail(w, "SGTA4xx dosyası seç")
			return
		}
		if _, err := strconv.Atoi(b.Name[5:]); err != nil {
			fail(w, "Geçersiz dosya adı")
			return
		}
		orig, er := base64.StdEncoding.DecodeString(b.Original)
		edited, er2 := base64.StdEncoding.DecodeString(b.Edited)
		if er != nil || er2 != nil || len(orig) != len(edited) || len(orig) < 280 || len(orig) > 3000000 {
			fail(w, "Geçersiz kayıt boyutu")
			return
		}
		dest := filepath.Join(dir, "saves", time.Now().Format("20060102-150405.000000000"))
		if er = os.MkdirAll(filepath.Join(dest, "original"), 0700); er != nil {
			fail(w, er.Error())
			return
		}
		if er = os.WriteFile(filepath.Join(dest, "original", b.Name), orig, 0600); er == nil {
			er = os.WriteFile(filepath.Join(dest, b.Name), edited, 0600)
		}
		if er != nil {
			fail(w, er.Error())
			return
		}
		v = Obj{"path": filepath.Join(dest, b.Name)}
	case "retroGame":
		id := r.URL.Query().Get("id")
		if _, err := strconv.Atoi(id); err != nil {
			fail(w, "Geçersiz oyun ID")
			return
		}
		if str(c["retroKey"]) == "" || str(c["retroUser"]) == "" {
			fail(w, "RetroAchievements ayarları eksik")
			return
		}
		v, e = get("https://retroachievements.org/API/API_GetGameInfoAndUserProgress.php", url.Values{"y": {str(c["retroKey"])}, "u": {str(c["retroUser"])}, "g": {id}}, "")
	case "retro":
		if str(c["retroKey"]) == "" || str(c["retroUser"]) == "" {
			fail(w, "RetroAchievements kullanıcı adı ve anahtarı gerekli")
			return
		}
		all := []any{}
		for offset := 0; offset < 10000; offset += 500 {
			var page Obj
			page, e = get("https://retroachievements.org/API/API_GetUserCompletionProgress.php", url.Values{"y": {str(c["retroKey"])}, "u": {str(c["retroUser"])}, "c": {"500"}, "o": {strconv.Itoa(offset)}}, "")
			if e != nil {
				break
			}
			rows := arr(page["Results"])
			all = append(all, rows...)
			if len(rows) < 500 || len(all) >= num(page["Total"]) {
				break
			}
		}
		v = Obj{"Results": all}
	case "rawg":
		if str(c["rawgKey"]) == "" {
			fail(w, "RAWG API anahtarı gerekli")
			return
		}
		query := r.URL.Query().Get("q")
		if query == "" {
			query = "Grand Theft Auto"
		}
		v, e = get("https://api.rawg.io/api/games", url.Values{"key": {str(c["rawgKey"])}, "search": {query}, "page_size": {"12"}}, "")
	case "grid":
		key := str(c["gridKey"])
		if key == "" {
			fail(w, "SteamGridDB anahtarı gerekli")
			return
		}
		var g Obj
		g, e = get("https://www.steamgriddb.com/api/v2/games/steam/12210", url.Values{}, key)
		if e == nil {
			id := num(m(g["data"])["id"])
			if id == 0 {
				e = fmt.Errorf("GTA IV görsel kaydı bulunamadı")
			} else {
				v, e = get(fmt.Sprintf("https://www.steamgriddb.com/api/v2/heroes/game/%d", id), url.Values{}, key)
			}
		}
	case "quit":
		respond(w, Obj{"ok": true})
		go func() { time.Sleep(300 * time.Millisecond); shutdown() }()
		return
	default:
		fail(w, "Bilinmeyen işlem")
		return
	}
	if e != nil {
		fail(w, e.Error())
		return
	}
	respond(w, v)
}
func launch(address string) {
	if runtime.GOOS == "windows" {
		for _, p := range []string{"Google/Chrome/Application/chrome.exe", "Microsoft/Edge/Application/msedge.exe"} {
			for _, root := range []string{os.Getenv("ProgramFiles"), os.Getenv("ProgramFiles(x86)"), os.Getenv("LOCALAPPDATA")} {
				if root == "" {
					continue
				}
				exe := filepath.Join(root, filepath.FromSlash(p))
				if _, e := os.Stat(exe); e == nil {
					cmd := exec.Command(exe, "--app="+address, "--user-data-dir="+filepath.Join(dir, "browser"), "--disk-cache-dir="+filepath.Join(dir, "cache"), "--no-first-run", "--disable-background-mode", "--window-size=1440,900")
					cmd.Env = append(os.Environ(), "TEMP="+filepath.Join(dir, "temp"), "TMP="+filepath.Join(dir, "temp"))
					if cmd.Start() == nil {
						browserMu.Lock()
						browserProcess = cmd.Process
						browserMu.Unlock()
						go func() {
							started := time.Now()
							_ = cmd.Wait()
							browserMu.Lock()
							browserProcess = nil
							browserMu.Unlock()
							// A very short launcher exit can be a browser handoff, not a closed window.
							if time.Since(started) > 3*time.Second {
								shutdown()
							}
						}()
						return
					}
				}
			}
		}
		exec.Command("rundll32", "url.dll,FileProtocolHandler", address).Start()
	} else {
		exec.Command("xdg-open", address).Start()
	}
}
func main() {
	exe, _ := os.Executable()
	dir = filepath.Join(filepath.Dir(exe), "data")
	if e := os.MkdirAll(dir, 0700); e != nil {
		panic(e)
	}
	os.MkdirAll(filepath.Join(dir, "temp"), 0700)
	l, e := net.Listen("tcp", "127.0.0.1:0")
	if e != nil {
		panic(e)
	}
	host := l.Addr().String()
	sub, _ := fs.Sub(assets, "web")
	files := http.FileServer(http.FS(sub))
	h := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Host != host {
			http.Error(w, "Local only", 403)
			return
		}
		w.Header().Set("X-Content-Type-Options", "nosniff")
		w.Header().Set("Referrer-Policy", "no-referrer")
		if strings.HasPrefix(r.URL.Path, "/api/") {
			api(w, r)
			return
		}
		if r.URL.Path == "/" {
			b, _ := assets.ReadFile("web/index.html")
			http.ServeContent(w, r, "index.html", time.Time{}, bytes.NewReader(b))
			return
		}
		files.ServeHTTP(w, r)
	})
	address := "http://" + host
	fmt.Println(address)
	if len(os.Args) < 2 || os.Args[1] != "--no-browser" {
		launch(address)
	}
	http.Serve(l, h)
}
