# Changelog

## v0.6.0

### Added

- Vice City Stories PS2 story route with 59 missions, a 100% checklist, and searchable links for the 167-entry RetroAchievements set.
- Mission-linked missable warnings and bilingual methods for supported achievements, including detailed taxi and firefighter guidance.
- RetroAchievements account session for recent games, live set progress, and three personalized recommendations with refresh.
- Portable Chrome app mode, a new app icon, and an English/Turkish interface.

### Changed

- Rebuilt the interface around story progression, with separate game completion and achievement counters.
- Moved new route progress into the portable `CompletionistData/` directory.

### Removed

- Steam integration, GTA IV guides and save editing, and the Backloggd integration from the rewritten app. Earlier releases remain available in GitHub Releases.

### Fixed

- The Chrome app instance uses its own profile. Completionist shuts down its loopback server when the Chrome instance exits, and the in-app Quit button is available in either browser mode.

## v0.5.0
### Added
- A spoiler-conscious GTA IV guide covering all 55 Steam achievements across the base game and both episodes.
- Separate story-stage controls and an actionable list of currently available objectives.
- Three RetroAchievements suggestions with a refresh action and a GitHub Sponsors link in Settings.

### Changed
- Prefer Chrome app mode on Windows with a portable browser profile and cache.
- Separate the Steam achievement count from the main game's in-game completion percentage.
- Start new installations with blank progress and account settings.

### Removed
- Batch Steam achievement synchronization. Per-game synchronization remains available.

### Fixed
- Reconcile the GTA IV catalog with legacy archives while retaining recorded unlocks.
- Keep Roman's taxi achievement out of active recommendations while the service is unavailable.

## v0.4.0
- Added playing, completed and backlog categories and recommendations based on completed games.
- Added resumable bulk Steam achievement synchronization.
- Added achievement-derived journal dates and Backloggd transfer-file export.
- Added Windows executable icon and browser/server shutdown improvements.

## v0.3.0
- Added related-edition grouping and RetroAchievements catalog matching.
- Improved portrait artwork, archive filters and pagination.
- Distinguished unknown achievement data from games without achievements.

## v0.2.0
- Added game-specific navigation, achievement recommendations and GTA IV guides.
- Added RetroAchievements progress, ratings and reviews.
- Added experimental GTA IV PC save tools with separate output copies.

## v0.1.0
- Initial portable Windows build.
- GTA IV achievement and completion tracking.
- Local library persistence and integration settings.
