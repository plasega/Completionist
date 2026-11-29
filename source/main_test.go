package main

import (
	"net/http"
	"net/http/httptest"
	"net/url"
	"strings"
	"testing"
)

func TestRetroURL(t *testing.T) {
	input := retroRequest{User: "name&admin=1", Key: "example+key", Action: "progress", ID: 2762}
	target, ok := retroURL(input)
	if !ok {
		t.Fatal("rejected valid progress request")
	}
	u, err := url.Parse(target)
	if err != nil {
		t.Fatal(err)
	}
	if u.Host != "retroachievements.org" || u.Query().Get("u") != input.User || u.Query().Get("y") != input.Key ||
		u.Query().Get("g") != "2762" || u.Query().Has("admin") {
		t.Fatalf("incorrect URL encoding or game selection: %v", u)
	}
	input.Action = "profile"
	target, ok = retroURL(input)
	if !ok || !strings.Contains(target, "/API/API_GetUserProfile.php?") {
		t.Fatal("profile request did not use the dedicated API endpoint")
	}
	input.Action = "../invalid"
	if _, ok := retroURL(input); ok {
		t.Fatal("accepted an unknown action")
	}
}

func TestPortableState(t *testing.T) {
	origin := "http://127.0.0.1:4000"
	a := application{origin: origin, dir: t.TempDir()}
	handler := a.routes()
	write := func(source, body string) int {
		r := httptest.NewRequest(http.MethodPut, origin+"/api/state", strings.NewReader(body))
		r.Header.Set("Origin", source)
		w := httptest.NewRecorder()
		handler.ServeHTTP(w, r)
		return w.Code
	}
	if code := write("https://example.org", `{"last":55}`); code != http.StatusForbidden {
		t.Fatalf("cross-origin write returned %d", code)
	}
	if code := write(origin, `{"last":3}`); code != http.StatusNoContent {
		t.Fatalf("first write returned %d", code)
	}
	if code := write(origin, `{"last":4}`); code != http.StatusNoContent {
		t.Fatalf("second write returned %d", code)
	}
	if code := write(origin, `[]`); code != http.StatusBadRequest {
		t.Fatalf("invalid state write returned %d", code)
	}
	w := httptest.NewRecorder()
	handler.ServeHTTP(w, httptest.NewRequest(http.MethodGet, origin+"/api/state", nil))
	if w.Code != http.StatusOK || w.Body.String() != `{"last":4}` {
		t.Fatalf("unexpected state %d: %s", w.Code, w.Body.String())
	}
}
