# Tasks: Photo Album Organizer

**Feature**: Photo Album Organizer
**Branch**: `001-photo-album-organizer`
**Spec**: `d:\speckit-workshop\specs\001-photo-album-organizer\spec.md`
**Plan**: `d:\speckit-workshop\specs\001-photo-album-organizer\plan.md`

---

## Phase 1 — Setup (project initialization)

- [X] T001 [P] Add `sql.js` dependency to `d:\speckit-workshop\photo-organizer\package.json` and run `npm install` in `d:\speckit-workshop\photo-organizer`
- [X] T002 [P] Create a database adapter `d:\speckit-workshop\photo-organizer\src\services\db.js` that initializes a client-side SQLite instance (sql.js) and exposes basic methods: `init()`, `run(sql, params)`, `query(sql, params)`
- [X] T003 [P] Create a seed file with sample albums and photos `d:\speckit-workshop\photo-organizer\src\utils\sampleData.js` containing representative records for manual/automated testing
- [X] T004 [P] Add an environment README / quickstart `d:\speckit-workshop\specs\001-photo-album-organizer\quickstart.md` with commands to start the app and run installs

## Phase 2 — Foundational (blocking prerequisites)

- [X] T005 Create data model doc `d:\speckit-workshop\specs\001-photo-album-organizer\data-model.md` describing `Album` and `Photo` entities, attributes and relationships (absolute paths included)
- [X] T006 [P] Implement a small `AlbumService` in `d:\speckit-workshop\photo-organizer\src\services\albumService.js` that exposes `listAlbums()`, `getAlbum(id)`, `saveOrder(orderArray)` and uses `db.js`
- [X] T007 [P] Implement a `PhotoService` in `d:\speckit-workshop\photo-organizer\src\services\photoService.js` that exposes `listPhotos(albumId)` and `getPhoto(id)` and uses `db.js`
- [X] T008 Create `d:\speckit-workshop\photo-organizer\src\models\album.js` and `d:\speckit-workshop\photo-organizer\src\models\photo.js` with simple JS data shapes used by services
- [X] T009 Add a small test harness `d:\speckit-workshop\photo-organizer\tests\integration\db-init.test.js` that runs `db.init()` and seeds sample data (can be manual script if test framework not yet configured)

## Phase 3 — User Story Phases (priority order)

### User Story 1 — View Photo Albums (Priority: P1)

- [X] T010 [US1] Create Albums Page `d:\speckit-workshop\photo-organizer\src\pages\AlbumsPage.jsx` that renders a list of albums fetched from `AlbumService.listAlbums()`
- [X] T011 [US1] Update `d:\speckit-workshop\photo-organizer\src\components\AlbumGrid.jsx` to accept album data and render album tiles (use responsive CSS)
- [X] T012 [US1] Ensure `d:\speckit-workshop\photo-organizer\index.html` and `d:\speckit-workshop\photo-organizer\src\main.jsx` route the root (`/`) to `AlbumsPage.jsx`
- [X] T013 [US1] Implement `d:\speckit-workshop\photo-organizer\src\components\Album.jsx` to show album title, month grouping label and preview thumbnail
- [X] T013a [US1] Add month header rendering in `d:\speckit-workshop\photo-organizer\src\components\AlbumGrid.jsx` to display formatted month labels between album groups (implements FR-008)
- [X] T014 [US1] Add UI state for empty albums to `d:\speckit-workshop\photo-organizer\src\pages\AlbumsPage.jsx` showing a helpful message when `AlbumService.listAlbums()` returns no albums
- [X] T015 [US1] Add accessibility attributes and keyboard focus states in `d:\speckit-workshop\photo-organizer\src\components\AlbumGrid.css` and `d:\speckit-workshop\photo-organizer\src\components\Album.css`
- [X] T016 [US1] Add a manual test script `d:\speckit-workshop\specs\001-photo-album-organizer\tests\US1_manual.md` describing steps to verify: (1) albums displayed grouped by month, (2) empty state message when no albums exist (FR-006), (3) chronological ordering (most recent first)

### User Story 2 — View Photos within an Album (Priority: P2)

- [ ] T017 [US2] Create Album Detail Page `d:\speckit-workshop\photo-organizer\src\pages\AlbumPage.jsx` that fetches photos for an album via `PhotoService.listPhotos(albumId)`
- [ ] T018 [US2] Update or create `d:\speckit-workshop\photo-organizer\src\components\PhotoGrid.jsx` to render photos in a responsive tile/grid layout using CSS only
- [ ] T019 [US2] Wire navigation from `Album.jsx` to `AlbumPage.jsx` (update `d:\speckit-workshop\photo-organizer\src\components\Album.jsx` and `d:\speckit-workshop\photo-organizer\src\main.jsx` routes)
- [ ] T020 [US2] Add back navigation affordance in `d:\speckit-workshop\photo-organizer\src\pages\AlbumPage.jsx` (link/button to go back to `/`)
- [ ] T021 [US2] Add a manual test script `d:\speckit-workshop\specs\001-photo-album-organizer\tests\US2_manual.md` describing steps to verify: (1) photos display in tile/grid layout, (2) responsive behavior at mobile/tablet/desktop widths (FR-007), (3) navigation to/from album detail works

### User Story 3 — Re-organize Albums (Priority: P3)

- [ ] T022 [P] [US3] Enable drag-and-drop in `d:\speckit-workshop\photo-organizer\src\components\AlbumGrid.jsx` using `react-dnd` (implement drag source + drop target for album tiles)
- [ ] T023 [US3] Implement order persistence in `d:\speckit-workshop\photo-organizer\src\services\albumService.js` (`saveOrder(orderArray)` writes order to SQLite via `db.js`)
- [ ] T024 [US3] Add visual feedback for drag operations in `d:\speckit-workshop\photo-organizer\src\components\AlbumGrid.css`
- [ ] T025 [US3] Add an integration test `d:\speckit-workshop\photo-organizer\tests\integration\reorder.test.js` that simulates re-order and verifies `AlbumService.listAlbums()` returns the new order (or a manual test document if automated frameworks are not yet ready)
- [ ] T026 [US3] Create `d:\speckit-workshop\specs\001-photo-album-organizer\tests\US3_manual.md` describing manual verification steps, including persistence across reloads
- [ ] T026a [US3] Add drag validation in `d:\speckit-workshop\photo-organizer\src\components\AlbumGrid.jsx` to prevent invalid drop positions and provide user feedback

## Final Phase — Polish & Cross-cutting Concerns

- [X] T027 [P] Add unit / integration test tasks in `d:\speckit-workshop\photo-organizer\specs\001-photo-album-organizer\tests\test-plan.md` and configure Vitest in `d:\speckit-workshop\photo-organizer\package.json` scripts
- [X] T028 [P] Accessibility and keyboard navigation review for `d:\speckit-workshop\photo-organizer\src\components\*` files
- [X] T029 [P] Add `d:\speckit-workshop\specs\001-photo-album-organizer\README.md` with development and deployment instructions and quickstart commands
- [X] T029a Handle image loading errors in `d:\speckit-workshop\photo-organizer\src\components\PhotoGrid.jsx` with fallback UI for corrupted/missing images
- [X] T029b Implement performance optimization strategy in `d:\speckit-workshop\photo-organizer\src\services\albumService.js` and `d:\speckit-workshop\photo-organizer\src\services\photoService.js` for large datasets (100+ albums, 500+ photos per album) - consider pagination or virtual scrolling
- [X] T029c Add performance test to `d:\speckit-workshop\photo-organizer\tests\integration\performance.test.js` verifying SC-002 (100 albums × 500 photos) and SC-004 (page load <2s)
- [X] T030 [X] Produce final tasks summary `d:\speckit-workshop\specs\001-photo-album-organizer\tasks.md` (this document) and verify all paths exist; mark completed tasks as implemented

---

## Dependencies (story completion order)

- Phase 1 tasks T001-T004 must complete before Foundational T005-T009.
- Foundational T005-T009 must complete before User Story tasks T010-T026.
- User Story T010-T016 (US1) recommended as the MVP slice; US2 and US3 depend only on Foundational tasks but not on each other.

## Parallel Execution Examples

- Parallel group A (can run simultaneously): `T001`, `T002`, `T003` (dependencies: package install for T001 may be required before running `db.js` local dev but code scaffolding is parallelizable)
- Parallel group B (UI tasks): `T011`, `T013`, `T015` (different files under `components/`)
- Parallel group C (services): `T006`, `T007`, `T008`

## Independent Test Criteria (per user story)

- US1 (View Photo Albums): `d:\speckit-workshop\specs\001-photo-album-organizer\tests\US1_manual.md` — Verify albums display grouped by month, most recent first; empty-state message shown when no albums exist.
- US2 (View Photos): `d:\speckit-workshop\specs\001-photo-album-organizer\tests\US2_manual.md` — Verify navigation from album tile to photo grid, photos displayed responsively in tiles, and back navigation works.
- US3 (Re-organize Albums): `d:\speckit-workshop\specs\001-photo-album-organizer\tests\US3_manual.md` — Verify drag-and-drop re-ordering of albums and persistence across page reloads.

## Implementation Strategy

- MVP: Implement **User Story 1 (US1)** first: database adapter, album service, Albums page and AlbumGrid. This yields a usable product for browsing albums.
- Incremental delivery: After US1, implement US2 (view photos) then US3 (drag-and-drop). Deliver small, testable increments and iterate.

---

## Format validation

- All tasks use the required checklist format: `- [ ] T### [P?] [US?] Description with file path`.


---

*Generated from spec and plan on 2025-11-17.*
