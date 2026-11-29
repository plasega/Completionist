package main

import (
	"bytes"
	"embed"
	"encoding/json"
	"errors"
	"flag"
	"fmt"
	"io"
	"io/fs"
	"log"
	"net"
	"net/http"
	"net/url"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strconv"
	"strings"
	"sync"
	"time"
)

//go:embed web/*.html web/*.css web/*.js web/*.jpg web/*.ico
var assets embed.FS

const version = "0.8.0"
const stateLimit = 1 << 20

type application struct {
	origin string
	dir    string
	quit   chan struct{}
	mu     sync.Mutex
	client *http.Client
	browser *os.Process
	browserDone chan struct{}
}

func main() {
	serve := flag.Bool("serve", false, "Run without opening a browser")
	flag.Parse()
	exe, err := os.Executable()
	if err != nil {
		report(err)
	}
	dir := filepath.Join(filepath.Dir(exe), "CompletionistData")
	if err := os.MkdirAll(dir, 0700); err != nil {
		report(err)
	}
	ln, err := net.Listen("tcp4", "127.0.0.1:0")
	if err != nil {
		report(err)
	}
	app := &application{
		origin: "http://" + ln.Addr().String(),
		dir: dir, quit: make(chan struct{}, 1),
		client: &http.Client{Timeout: 20 * time.Second, CheckRedirect: func(*http.Request, []*http.Request) error {
			return http.ErrUseLastResponse
		}},
	}
	srv := &http.Server{Handler: app.routes(), ReadHeaderTimeout: 5 * time.Second, ReadTimeout: 12 * time.Second, WriteTimeout: 30 * time.Second, IdleTimeout: 30 * time.Second}
	done := make(chan error, 1)
	go func() { done <- srv.Serve(ln) }()
	fmt.Printf("Completionist %s: %s\n", version, app.origin)
	if !*serve {
		if err := app.openBrowser(); err != nil {
			log.Print(err)
			_ = os.WriteFile(filepath.Join(dir, "startup-error.txt"), []byte(err.Error()+"\n"+app.origin+"\n"), 0600)
		}
	}
	select {
	case <-app.quit:
		_ = srv.Close()
		if app.browser != nil {
			_ = app.browser.Kill()
			select {
			case <-app.browserDone:
			case <-time.After(3 * time.Second):
			}
		}
	case err := <-done:
		if !errors.Is(err, http.ErrServerClosed) {
			report(err)
		}
	}
}

func report(err error) {
	log.Print(err)
	if exe, locationErr := os.Executable(); locationErr == nil {
		_ = os.WriteFile(filepath.Join(filepath.Dir(exe), "Completionist-error.txt"), []byte(err.Error()+"\n"), 0600)
	}
	os.Exit(1)
}

func chromePath() string {
	candidates := []string{"google-chrome", "google-chrome-stable", "chromium", "chromium-browser"}
	if runtime.GOOS == "windows" {
		candidates = []string{"chrome.exe"}
		for _, root := range []string{"ProgramFiles", "ProgramFiles(x86)", "LOCALAPPDATA"} {
			if path := os.Getenv(root); path != "" {
				candidates = append(candidates, filepath.Join(path, "Google", "Chrome", "Application", "chrome.exe"))
			}
		}
	}
	for _, candidate := range candidates {
		if path, err := exec.LookPath(candidate); err == nil {
			return path
		}
	}
	return ""
}

func (a *application) openBrowser() error {
	if chrome := chromePath(); chrome != "" {
		// A separate profile keeps Chrome cache and browser data next to the executable.
		// A per-process subdirectory avoids joining an unrelated Chrome instance.
		profile := filepath.Join(a.dir, "Chrome", strconv.Itoa(os.Getpid()))
		cmd := exec.Command(chrome, "--app="+a.origin, "--user-data-dir="+profile,
			"--no-first-run", "--disable-background-mode", "--disable-sync", "--disable-crash-reporter")
		if err := cmd.Start(); err != nil {
			return err
		}
		a.browser = cmd.Process
		a.browserDone = make(chan struct{})
		go func() {
			_ = cmd.Wait()
			_ = os.RemoveAll(profile)
			a.requestQuit()
			close(a.browserDone)
		}()
		return nil
	}
	if runtime.GOOS == "windows" {
		return exec.Command("rundll32.exe", "url.dll,FileProtocolHandler", a.origin).Run()
	}
	return exec.Command("xdg-open", a.origin).Run()
}

func (a *application) requestQuit() {
	select {
	case a.quit <- struct{}{}:
	default:
	}
}

func (a *application) routes() http.Handler {
	web, _ := fs.Sub(assets, "web")
	mux := http.NewServeMux()
	mux.HandleFunc("GET /api/state", a.readState)
	mux.HandleFunc("PUT /api/state", a.writeState)
	mux.HandleFunc("GET /api/account", a.readAccount)
	mux.HandleFunc("PUT /api/account", a.writeAccount)
	mux.HandleFunc("DELETE /api/account", a.forgetAccount)
	mux.HandleFunc("POST /api/ra", a.retro)
	mux.HandleFunc("POST /api/quit", func(w http.ResponseWriter, _ *http.Request) {
		w.WriteHeader(http.StatusNoContent)
		// Give the response time to flush before closing the listener.
		time.AfterFunc(200*time.Millisecond, a.requestQuit)
	})
	mux.Handle("/", http.FileServerFS(web))
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if "http://"+r.Host != a.origin || (r.Header.Get("Origin") != "" && r.Header.Get("Origin") != a.origin) {
			http.Error(w, "Forbidden", http.StatusForbidden)
			return
		}
		if r.Method != http.MethodGet && r.Method != http.MethodHead && r.Header.Get("Origin") != a.origin {
			http.Error(w, "Forbidden", http.StatusForbidden)
			return
		}
		w.Header().Set("Content-Security-Policy", "default-src 'self'; img-src 'self' https://media.retroachievements.org https://static.retroachievements.org https://retroachievements.org; style-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'")
		w.Header().Set("X-Content-Type-Options", "nosniff")
		w.Header().Set("Referrer-Policy", "no-referrer")
		if strings.HasPrefix(r.URL.Path, "/api/") {
			w.Header().Set("Cache-Control", "no-store")
		}
		mux.ServeHTTP(w, r)
	})
}

func (a *application) readState(w http.ResponseWriter, _ *http.Request) {
	a.mu.Lock()
	defer a.mu.Unlock()
	b, err := os.ReadFile(filepath.Join(a.dir, "progress.json"))
	if errors.Is(err, os.ErrNotExist) {
		b = []byte("{}")
	} else if err != nil || !json.Valid(b) {
		http.Error(w, "Could not read the local progress file", http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	_, _ = w.Write(b)
}

func (a *application) writeState(w http.ResponseWriter, r *http.Request) {
	data, err := io.ReadAll(http.MaxBytesReader(w, r.Body, stateLimit))
	if err != nil || !json.Valid(data) || !bytes.HasPrefix(bytes.TrimSpace(data), []byte("{")) {
		http.Error(w, "Invalid progress data", http.StatusBadRequest)
		return
	}
	a.mu.Lock()
	defer a.mu.Unlock()
	if err := writeLocalFile(filepath.Join(a.dir, "progress.json"), data); err != nil {
		http.Error(w, "Could not save progress", http.StatusInternalServerError)
		return
	}
	w.WriteHeader(http.StatusNoContent)
}

func writeLocalFile(path string, data []byte) error {
	tmp, err := os.CreateTemp(filepath.Dir(path), ".completionist-*.tmp")
	if err != nil {
		return err
	}
	defer os.Remove(tmp.Name())
	_, err = tmp.Write(data)
	if err == nil {
		err = tmp.Sync()
	}
	if closeErr := tmp.Close(); err == nil {
		err = closeErr
	}
	if err != nil {
		return err
	}
	return os.Rename(tmp.Name(), path)
}

type retroRequest struct {
	User   string `json:"user"`
	Key    string `json:"key"`
	Action string `json:"action"`
	ID     int    `json:"id"`
	Offset int    `json:"offset"`
}

func retroURL(input retroRequest) (string, bool) {
	if len(input.User) == 0 || len(input.User) > 64 || len(input.Key) == 0 || len(input.Key) > 128 || input.Offset < 0 || input.Offset > 100000 {
		return "", false
	}
	params := url.Values{"y": {input.Key}}
	var path string
	switch input.Action {
	case "profile":
		path = "GetUserProfile"
		params.Set("u", input.User)
	case "recent":
		path = "GetUserRecentlyPlayedGames"
		params.Set("u", input.User)
		params.Set("c", "25")
	case "history":
		path = "GetUserCompletionProgress"
		params.Set("u", input.User)
		params.Set("c", "100")
		params.Set("o", strconv.Itoa(input.Offset))
	case "progress":
		if input.ID <= 0 {
			return "", false
		}
		path = "GetGameInfoAndUserProgress"
		params.Set("u", input.User)
		params.Set("g", strconv.Itoa(input.ID))
	case "catalog":
		if input.ID <= 0 || input.ID > 200 {
			return "", false
		}
		path = "GetGameList"
		params.Set("i", strconv.Itoa(input.ID))
		params.Set("f", "1")
	default:
		return "", false
	}
	return "https://retroachievements.org/API/API_" + path + ".php?" + params.Encode(), true
}

func (a *application) retro(w http.ResponseWriter, r *http.Request) {
	var input retroRequest
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 4096)).Decode(&input); err != nil {
		http.Error(w, "Invalid API request", http.StatusBadRequest)
		return
	}
	if input.Key == "" {
		saved, err := a.savedAccount()
		if err != nil || saved.User != input.User {
			http.Error(w, "No matching saved account", http.StatusUnauthorized)
			return
		}
		input.Key = saved.Key
	}
	target, valid := retroURL(input)
	if !valid {
		http.Error(w, "Invalid API request", http.StatusBadRequest)
		return
	}
	var catalogFile string
	if input.Action == "catalog" {
		catalogFile = filepath.Join(a.dir, "catalog-"+strconv.Itoa(input.ID)+".json")
		if info, err := os.Stat(catalogFile); err == nil && time.Since(info.ModTime()) < 7*24*time.Hour {
			if data, err := os.ReadFile(catalogFile); err == nil && json.Valid(data) {
				w.Header().Set("Content-Type", "application/json")
				_, _ = w.Write(data)
				return
			}
		}
	}
	ctxReq, err := http.NewRequestWithContext(r.Context(), http.MethodGet, target, nil)
	if err != nil {
		http.Error(w, "Invalid API request", http.StatusBadRequest)
		return
	}
	ctxReq.Header.Set("User-Agent", "Completionist/"+version)
	res, err := a.client.Do(ctxReq)
	if err != nil {
		http.Error(w, "RetroAchievements is unreachable", http.StatusBadGateway)
		return
	}
	defer res.Body.Close()
	if res.StatusCode != http.StatusOK {
		w.Header().Set("Retry-After", res.Header.Get("Retry-After"))
		http.Error(w, "RetroAchievements HTTP "+strconv.Itoa(res.StatusCode), res.StatusCode)
		return
	}
	const limit = 16 << 20
	data, err := io.ReadAll(io.LimitReader(res.Body, limit+1))
	if err != nil || len(data) > limit || !json.Valid(data) {
		http.Error(w, "Invalid RetroAchievements response", http.StatusBadGateway)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	if catalogFile != "" && bytes.HasPrefix(bytes.TrimSpace(data), []byte("[")) {
		_ = os.WriteFile(catalogFile, data, 0600)
	}
	_, _ = w.Write(data)
}
