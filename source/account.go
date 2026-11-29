package main

import (
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"os"
	"path/filepath"
)

type account struct {
	User string `json:"user"`
	Key  string `json:"key"`
}

const accountFile = "retro-account.dpapi"

func (c account) valid() bool {
	return len(c.User) > 0 && len(c.User) <= 64 && len(c.Key) > 0 && len(c.Key) <= 128
}

func (a *application) savedAccount() (account, error) {
	a.mu.Lock()
	defer a.mu.Unlock()
	f, err := os.Open(filepath.Join(a.dir, accountFile))
	if err != nil {
		return account{}, err
	}
	defer f.Close()
	const limit = 8192
	blob, err := io.ReadAll(io.LimitReader(f, limit+1))
	if err != nil || len(blob) > limit {
		return account{}, errors.New("invalid encrypted credential file")
	}
	plain, err := unprotectAccount(blob)
	if err != nil {
		return account{}, err
	}
	defer clear(plain)
	var saved account
	if json.Unmarshal(plain, &saved) != nil || !saved.valid() {
		return account{}, errors.New("invalid saved credential")
	}
	return saved, nil
}

func (a *application) readAccount(w http.ResponseWriter, _ *http.Request) {
	saved, err := a.savedAccount()
	if errors.Is(err, os.ErrNotExist) {
		w.WriteHeader(http.StatusNoContent)
		return
	}
	if err != nil {
		http.Error(w, "Could not open the saved account", http.StatusConflict)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(w).Encode(struct {
		User string `json:"user"`
	}{User: saved.User})
}

func (a *application) writeAccount(w http.ResponseWriter, r *http.Request) {
	var saved account
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 4096)).Decode(&saved); err != nil || !saved.valid() {
		http.Error(w, "Invalid account", http.StatusBadRequest)
		return
	}
	plain, err := json.Marshal(saved)
	if err != nil {
		http.Error(w, "Could not save account", http.StatusInternalServerError)
		return
	}
	defer clear(plain)
	encrypted, err := protectAccount(plain)
	if err == nil {
		a.mu.Lock()
		err = writeLocalFile(filepath.Join(a.dir, accountFile), encrypted)
		a.mu.Unlock()
	}
	if err != nil {
		http.Error(w, "Could not securely save the account", http.StatusInternalServerError)
		return
	}
	w.WriteHeader(http.StatusNoContent)
}

func (a *application) forgetAccount(w http.ResponseWriter, _ *http.Request) {
	a.mu.Lock()
	err := os.Remove(filepath.Join(a.dir, accountFile))
	a.mu.Unlock()
	if err != nil && !errors.Is(err, os.ErrNotExist) {
		http.Error(w, "Could not remove the saved account", http.StatusInternalServerError)
		return
	}
	w.WriteHeader(http.StatusNoContent)
}
