# Changelog

## v0.8.0

### Added

- Dark and light themes with a portable preference.
- Desktop navigation rail with dedicated workspace and account controls.

### Changed

- Reorganized game pages around an overview, progress cards, the current route, and the guide.
- Rebuilt the library as a readable list with cover art, system, and progress.
- Gave the three recommendations a prominent lead card and two supporting picks.

### Removed

- Replaced the old top navigation and mint dashboard styling.

### Fixed

- Kept route tools visible as separate sections and checked the desktop layout at multiple widths.

## v0.7.2

### Added

- An option to forget the saved RetroAchievements account without removing game progress.

### Changed

- Windows DPAPI now protects the saved RetroAchievements account for the current Windows user.

### Fixed

- Automatically reconnect to RetroAchievements at startup after connecting once.

## v0.7.1

### Added

- RetroAchievements account card with avatar, username, and separate Hardcore and Softcore point totals.

### Changed

- Compact game artwork, readable sans-serif typography, full-width desktop workspace, and a mint accent for the current objective.

### Removed

- Replaced the full-bleed game banner with a compact cover beside progress.

### Fixed

- Game Route now opens the last selected game. The library opens when no game has been selected.

## v0.7.0

### Added

- Full RetroAchievements completion history in the library, with title, console, and achievement-set filters.
- A shared game route page for sets in the library, with the next objective, ordered progression, missable entries, and unlock requirements.
- Bilingual, manually tracked chapter routes for Def Jam: Fight for NY, Tenchu: Fatal Shadows, 007: From Russia with Love, Resident Evil: Director's Cut, and Drakengard.

### Changed

- Replaced the left navigation with a top bar and rebuilt the library, recommendations, and game routes around larger artwork and a more readable desktop layout.
- Added a one-click mission completion action to the Vice City Stories route while preserving existing progress.

### Removed

- Removed the permanent full-height guide column. Guides now sit in a standalone panel.

### Fixed

- Filter out decorated RetroAchievements subset names and bonus sets from recommendations.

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
