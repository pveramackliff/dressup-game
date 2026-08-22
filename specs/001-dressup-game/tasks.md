# Tasks: Dress-Up Game Application

**Input**: Design documents from `/specs/001-dressup-game/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Exact file paths included in every task description

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and core configuration

- [x] T001 Initialize React project with Vite in `package.json` and `vite.config.js`
- [x] T002 Configure HTML entry point with FontAwesome 6 Free CDN and Google Fonts (Playfair Display, Plus Jakarta Sans, Be Vietnam Pro) in `index.html`
- [x] T003 [P] Create main application entry point in `src/main.jsx`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core CSS design system, asset catalog registry, and state storage adapter

**⚠️ CRITICAL**: Must complete before implementing user stories

- [x] T004 Create CSS custom properties for Kawaii Dream design tokens (pastel pinks, cocoa browns, border radii, fonts) in `src/styles/theme.css`
- [x] T005 [P] Create global resets and font styles in `src/index.css`
- [x] T006 [P] Implement dynamic WebP asset registry mapping categories (`cuerpo`, `pelos`, `shoes`, `vestidos`) to `img/webp angelic prueba/` in `src/services/assetCatalog.js`
- [x] T007 [P] Implement storage adapter service for equipped outfit state persistence in `src/services/outfitStorage.js`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Game Navigation & Welcome Screen (Priority: P1) 🎯 MVP

**Goal**: Deliver a sweet, feminine welcome screen with a primary start button to launch into the game.

**Independent Test**: Load the root app URL, verify theme styling and zero emojis, and click the start button to transition to the studio view.

- [x] T008 [P] [US1] Create Welcome / Main Menu component in `src/components/menu/MainMenu.jsx`
- [x] T009 [US1] Implement screen state controller (`MENU` vs `GAME`) and welcome screen rendering in `src/App.jsx`

**Checkpoint**: User Story 1 functional and independently testable

---

## Phase 4: User Story 2 - Category Selection & Item Gallery Display (Priority: P1)

**Goal**: Enable switching between Vestidos, Pelo, Piel, and Zapatos categories to display corresponding WebP items in the right-side gallery.

**Independent Test**: Select each category in the left menu and verify that the gallery updates instantly with items from `img/webp angelic prueba/`.

- [x] T010 [P] [US2] Create Left Category Sidebar component with FontAwesome icons in `src/components/studio/CategorySidebar.jsx`
- [x] T011 [P] [US2] Create Right Item Gallery component with WebP thumbnails in `src/components/studio/ItemGallery.jsx`
- [x] T012 [US2] Implement Studio layout and gallery styling in `src/styles/studio.css`

**Checkpoint**: User Stories 1 and 2 work independently

---

## Phase 5: User Story 3 - Interactive Doll Dressing (Priority: P1)

**Goal**: Enable dragging items from the right gallery onto the center doll canvas (or clicking to equip), with correct z-index overlay stacking.

**Independent Test**: Drag or click hair, dresses, body, and shoes onto the canvas; verify that hair stays above dresses and dresses stay above body.

- [x] T013 [P] [US3] Create CSS overlay and Z-Index stacking rules (`cuerpo: 10`, `shoes: 20`, `vestidos: 30`, `pelos: 40`) in `src/styles/canvas.css`
- [x] T014 [US3] Implement Center Doll Canvas component with HTML5 drop target and absolute image stacking in `src/components/studio/DollCanvas.jsx`
- [x] T015 [US3] Assemble 3-column studio view with drag-and-drop & click-to-equip event handlers in `src/components/studio/GameStudio.jsx`

**Checkpoint**: Core interactive dressing game fully functional

---

## Phase 6: User Story 4 - Reset & Replay Experience (Priority: P2)

**Goal**: Provide action controls to reset the outfit back to default or return to the main menu.

**Independent Test**: Equip several items, click reset, and verify outfit clears back to base doll; click home icon and verify return to Screen 1.

- [x] T016 [P] [US4] Create top navigation header component with FontAwesome action buttons in `src/components/common/HeaderNav.jsx`
- [x] T017 [US4] Integrate reset outfit and return-to-menu actions in `src/components/studio/GameStudio.jsx` and `src/App.jsx`

**Checkpoint**: All user stories functional

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Responsive layout verification, accessibility, and quality checks

- [x] T018 Audit entire codebase to ensure 100% FontAwesome usage and zero text emojis
- [x] T019 Ensure mobile responsive adaptations for 3-column studio layout in `src/styles/studio.css`
- [x] T020 Run all scenario checks in `specs/001-dressup-game/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Can start immediately
- **Foundational (Phase 2)**: Depends on Setup (Phase 1)
- **User Story 1 (Phase 3)**: Depends on Foundational (Phase 2)
- **User Story 2 (Phase 4)**: Depends on Foundational (Phase 2)
- **User Story 3 (Phase 5)**: Depends on US1 (Phase 3) and US2 (Phase 4)
- **User Story 4 (Phase 6)**: Depends on US3 (Phase 5)
- **Polish (Phase 7)**: Depends on all user stories completed

### Parallel Opportunities

- T003, T005, T006, T007 can be built in parallel once Setup completes.
- T010 (CategorySidebar) and T011 (ItemGallery) can be built in parallel.
- T013 (canvas.css) and T014 (DollCanvas) can be prepared in parallel.

---

## Implementation Strategy

### MVP First (User Story 1)
1. Complete Phase 1: Setup & Phase 2: Foundational
2. Complete Phase 3: User Story 1 (Welcome Screen)
3. Validate welcome screen rendering & button interaction

### Full Incremental Delivery
1. Add User Story 2 (Category selection & gallery display)
2. Add User Story 3 (Interactive doll dressing canvas)
3. Add User Story 4 (Reset & navigation header)
4. Perform final polish & quickstart verification
