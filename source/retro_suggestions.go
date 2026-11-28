package main

import (
	"fmt"
	"sync"
)

func retroSuggestions(key string) (Obj, error) {
	if key == "" {
		return nil, fmt.Errorf("RetroAchievements API anahtarını Ayarlar’a gir")
	}
	systems := map[int]string{1: "Mega Drive", 2: "Nintendo 64", 3: "SNES", 4: "Game Boy", 5: "Game Boy Advance", 7: "NES", 12: "PlayStation", 21: "PlayStation 2"}
	type result struct {
		system string
		rows   []Obj
		err    error
	}
	catalogs := make(chan result, len(systems))
	var group sync.WaitGroup
	for id, system := range systems {
		group.Add(1)
		go func(id int, system string) {
			defer group.Done()
			rows, err := raCatalog(key, id)
			catalogs <- result{system, rows, err}
		}(id, system)
	}
	group.Wait()
	close(catalogs)
	games := []Obj{}
	failures := 0
	for catalog := range catalogs {
		if catalog.err != nil {
			failures++
			continue
		}
		for _, row := range catalog.rows {
			id, title, achievements := num(row["ID"]), str(row["Title"]), num(row["NumAchievements"])
			if id > 0 && title != "" && achievements > 0 {
				games = append(games, Obj{"id": id, "title": title, "system": catalog.system, "total": achievements, "icon": str(row["ImageIcon"])})
			}
		}
	}
	if failures == len(systems) {
		return nil, fmt.Errorf("RetroAchievements kataloglarına ulaşılamadı")
	}
	return Obj{"games": games, "partial": failures > 0}, nil
}
