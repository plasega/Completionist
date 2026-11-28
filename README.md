<div align="center">

# 🏆 Completionist

**Play. Track. Complete. Remember.**

Your personal gaming library, achievement companion, and completion journal — from modern Steam releases to retro console classics.

![Version](https://img.shields.io/badge/version-0.5.0-gold)
![Platform](https://img.shields.io/badge/platform-Windows%20x64-0078D4)
![Portable](https://img.shields.io/badge/install-portable-2ea043)
![Status](https://img.shields.io/badge/status-early%20development-orange)

[Features](#features) · [Getting started](#getting-started) · [Roadmap](ROADMAP.md) · [Changelog](CHANGELOG.md) · [Sponsor](https://github.com/sponsors/plasega)

</div>

## Beyond the credits

Finishing a game is one thing. Completing it is another. Completionist brings your game collection, achievements, personal reviews and completion goals into one local-first desktop companion. Keep track of what you have played, what you still want to play, and what to tackle next.

## Features

| Feature | What it does |
| --- | --- |
| 🎮 Game library | Organize games by playing, completed, mastered or backlog status. |
| 🏆 Steam | Import your owned games and synchronize achievements, on a per-game basis. |
| 🕹️ RetroAchievements | Track retro games, unlocks and Hardcore progress separately. |
| 🗂️ Multiple editions | Discover matching console editions and group related versions without combining their achievements. |
| 🧭 Completion guides | Spoiler-conscious routing for all 55 GTA IV achievements across the main game and both episodes. |
| 💾 Save tools | Read and edit selected GTA IV PC save fields and export a separate copy. |
| 📝 Gaming journal | Record ratings, reviews, start and finish dates, and playtime. |
| 🔗 Backloggd export | Prepare a compatible journal file for a community-maintained transfer tool. |
| 🔒 Local-first | Your archive and settings live next to the portable executable. |

## Getting started

Completionist is currently an early development Windows x64 application with a Turkish interface. Portable Windows builds are available to repository members under [GitHub Releases](https://github.com/plasega/Completionist/releases).

To install the portable build:

1. Extract it to a writable folder, for example `D:\Completionist`.
2. Run `Completionist.exe`.
3. Open Settings to configure the integrations you want.
4. Import your library, select a game and synchronize its achievements.

For an upgrade, close the app, back up the `data/` directory, and replace the executable with the new version. Keep `data/` intact.

### Integrations

| Service | Purpose |
| --- | --- |
| [Steam Web API](https://steamcommunity.com/dev/apikey) | Owned games and achievement data |
| [RetroAchievements](https://retroachievements.org/controlpanel.php) | Retro achievement sets and user progress |
| [RAWG](https://rawg.io/apidocs) | Game search |
| [SteamGridDB](https://www.steamgriddb.com/profile/preferences/api) | Artwork lookup (currently GTA IV hero artwork) |
| [Backloggd Data Transfer](https://github.com/NemoKing1210/backloggd-data-transfer) | User-approved import of exported gaming journals |

Supply your own API keys in Settings. Some Steam data requires suitable profile visibility. RetroAchievements unlocks belong to supported emulator/game editions, not the corresponding Steam PC edition. Backloggd export is not direct account synchronization.

## RetroAchievements recommendations

Supply a RetroAchievements API key in Settings. On the home page you can load or refresh a set of three suggestions from supported system catalogs. The app excludes existing RetroAchievements entries and weights suggestions toward completed titles and systems.

## Gaming journal

The first recorded achievement can suggest a start date; the last can suggest a finish date once a game is marked completed or mastered. These are estimates, not proof of actual play sessions. You can override both dates. Exported entries can include ratings, reviews, playtime and platform information; review matches before importing.

## GTA IV: the first completion guide

The game-specific toolkit covers the Complete Edition achievement list, main-game completion tracking, 200 flying rats, 50 stunt jumps and selected statistics. Save editing is experimental, limited to supported PC main-game fields, and does not guarantee achievement unlocks. Always back up your original save. Steam achievements and in-game completion are tracked independently. In Achievement Guide, choose the campaign and story stage to see available objectives. Roman’s taxi achievement can be deferred until the service is available. Sources: [Steam achievement catalog](https://steamcommunity.com/achievements/12210), [GTA Base 100% checklist](https://www.gtabase.com/grand-theft-auto-iv/100-completion-gta4) and [Complete Edition walkthrough](https://vandal.elespanol.com/en/grand-theft-auto-iv/gta-4-steam-achievements.html).

## Under the hood

The current implementation uses a Go backend, embedded HTML/CSS/JavaScript and a loopback HTTP server displayed in a browser app window. User data is stored in the portable `data/` directory. No Completionist cloud account is required; configured third-party integrations use network requests.

### Building from source

Use Go 1.21 or newer and Python 3. From the repository root in PowerShell:

```powershell
Set-Location source
$env:GOOS="windows"
$env:GOARCH="amd64"
$env:CGO_ENABLED="0"
go build -buildvcs=false -ldflags="-s -w -H windowsgui" -o Completionist.exe .
python patch_icon.py Completionist.exe
```

## Development status

**Current application baseline: v0.5.0.** Chrome app mode is preferred on Windows. The app window profile and cache remain under the local `data/` directory. See the [roadmap](ROADMAP.md) for planned features and the [changelog](CHANGELOG.md) for release history. Features listed as planned are not shipped yet.

## Support Completionist

Completionist is a passion project for people who love exploring and completing games. If you enjoy the idea and want to help it grow, you can support development through [GitHub Sponsors](https://github.com/sponsors/plasega). Sponsorship is entirely optional and helps support development, testing, documentation and game-specific guides. The goal is to keep the application free without sponsor-only features.

[![Sponsor on GitHub](https://img.shields.io/badge/Sponsor-GitHub%20Sponsors-ea4aaa?logo=githubsponsors)](https://github.com/sponsors/plasega)

## Privacy, feedback and licensing

Never commit API keys, browser profiles, personal libraries, save files or exported journals. Settings are stored locally; treat them as sensitive and exclude them from shared backups. Report bugs or suggestions through [Issues](https://github.com/plasega/Completionist/issues) with credentials and personal information removed.

Completionist is an independent project, not affiliated with Valve, RetroAchievements, Backloggd, Rockstar Games or other providers. Game artwork and trademarks belong to their respective owners. A distribution license has not yet been selected; no open-source license is implied.

<div align="center">

**One more achievement. One more game. One more memory.**

</div>
