# Completionist

**A portable RetroAchievements companion for Windows.**

Completionist shows what you can play next and how to unlock achievements without losing your place in the story. The most detailed route covers **Grand Theft Auto: Vice City Stories on PlayStation 2**. Every library game with an achievement set has a game page with progress, an ordered achievement route where available, and unlock requirements.

## Features

- **Desktop workspace.** A dedicated navigation rail, a compact game summary, a list-based library, and dark and light themes. Theme and route selection are kept with your local progress.

- **RetroAchievements profile.** Your avatar, username, and Hardcore and Softcore point totals appear in the toolbar after connecting. The Game Route tab remembers your last selected game.

- **Cover-led library.** Browse recent games and the paginated completion history, search by title, filter by console, and show games with an achievement set.
- **Guides across the library.** RetroAchievements progression tags determine the suggested order, and missable entries appear separately. Def Jam: Fight for NY, Tenchu: Fatal Shadows, 007: From Russia with Love, Resident Evil: Director’s Cut, and Drakengard also include bilingual chapter notes and a manually tracked chapter route.

- **Story route.** Select the latest mission you finished along the suggested route, or mark parallel missions individually. Story, in-game 100% checklist, and RetroAchievements progress have separate counters.
- **Vice City Stories guides.** Browse all 59 story missions and search the 167-entry PS2 achievement catalog. The route surfaces optional activities and warns about mission-linked missables with known prerequisites. The taxi and firefighter guides cover setup, technique, and retrying.
- **Recommendations.** Get three RetroAchievements picks based on your recent titles and systems, with a small-set pick and a reason for each result. Previously played games are filtered using your completion history. Refresh rotates the results when enough candidates are available.
- **Turkish and English.** Switch the interface and authored guide text at any time. Titles and descriptions supplied by RetroAchievements retain their original language.

## Get started

1. Download a portable Windows x64 ZIP from [Releases](https://github.com/plasega/Completionist/releases) when available, and extract it into a writable directory.
2. Open `Completionist.exe`. Chrome opens the app in its own window when installed. Otherwise, Completionist opens in your default browser.
3. Open the PS2 route to start offline, or choose **RA account** and enter your RetroAchievements username and Web API key. Completionist reconnects on launch. Windows DPAPI encrypts the saved account for the current Windows user. Use **Forget account** to remove it. A different Windows user or PC may need to connect again.

The app listens on a random loopback port and stores progress and Chrome session data beside the executable in `CompletionistData/`. Keep that directory when updating. Copy it to back up your progress. This release starts a new RetroAchievements profile and leaves legacy archives in their original location. Use a separate folder if you still use a v0.5.x installation.

## Build

Use Go 1.24+ and a Windows x64 target. The app has no third-party Go dependencies. The workflow builds, tests, and packages the portable ZIP.

```sh
cd source
go test ./...
go vet ./...
GOOS=windows GOARCH=amd64 CGO_ENABLED=0 go build -buildvcs=false -ldflags="-s -w -H=windowsgui" -o Completionist.exe .
```

Use `go run . --serve` for local development without opening a browser. The built-in web server prints the loopback URL. In a release, keep the executable next to `CompletionistData/` so it reuses the saved progress.

## Credits

Achievement names and links are provided by [RetroAchievements](https://retroachievements.org/game/2762). Mission order and completion criteria were checked against the [GTA Base mission guide](https://www.gtabase.com/gta-vice-city-stories/missions/) and [GTA Wiki completion checklist](https://thegta.wiki/wiki/100-completion-in-gta-vice-city-stories/). The header illustration was created for this application. This project is independent of RetroAchievements and Rockstar Games.

[Support the developer on GitHub Sponsors](https://github.com/sponsors/plasega)
