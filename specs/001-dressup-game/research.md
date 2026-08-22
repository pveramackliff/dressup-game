# Research: Dress-Up Game Technical Architecture

**Feature**: 001-dressup-game
**Date**: 2026-08-06

## Architectural Decisions

### 1. Framework & Application Core
- **Decision**: Vite + React 18 + Vanilla CSS (CSS Variables for Kawaii Dream Theme).
- **Rationale**: Vite provides instant HMR and lightweight bundle sizes for client-only web apps. React 18 allows clean declarative state management for equipped items. Vanilla CSS with CSS custom properties ensures maximum flexibility for theme tokens (as specified in `img/visuals/stitch_sweet_pastel_doll_studio/kawaii_dream_style/DESIGN.md`) without external utility overhead.
- **Alternatives Considered**: Next.js (overkill for pure client-side SPA with local state; backend API can be added independently later), TailwindCSS (explicitly requested vanilla CSS with curated design tokens).

### 2. Drag and Drop Interaction & Equipping Logic
- **Decision**: Native HTML5 Drag and Drop API (`draggable="true"`, `onDragStart`, `onDragOver`, `onDrop`) paired with a unified **Click-to-Equip / Touch Fallback**.
- **Rationale**: HTML5 Drag and Drop is zero-dependency and native in modern desktop browsers. Adding click-to-equip ensures 100% mobile touch screen accessibility and instantaneous interaction.
- **Data Transfer**: Use `event.dataTransfer.setData('text/plain', JSON.stringify({ itemCategory, itemId }))` for drag payload.

### 3. Layer Stacking & Canvas Positioning
- **Decision**: Absolute canvas positioning (`position: absolute; top: 0; left: 0; width: 100%; height: 100%`) with explicit Z-Index stacking hierarchy.
- **Layer Z-Index Hierarchy**:
  - `Base Doll / Skin (Cuerpo)`: `z-index: 10`
  - `Footwear (Zapatos / Shoes)`: `z-index: 20`
  - `Clothing (Vestidos)`: `z-index: 30`
  - `Hairstyle (Pelos)`: `z-index: 40`
- **Rationale**: Standard pixel-perfect overlay mechanism for 2D dress-up games. Ensures hair lays over dresses, and dresses lay over body/shoes.

### 4. Dynamic Asset Loading & WebP Asset Catalog
- **Decision**: Asset registry module (`src/services/assetCatalog.js`) mapping categories to `img/webp angelic prueba/`.
- **Asset Mapping Structure**:
  - `cuerpo`: [`cuerpo 1.webp`, `cuerpo 2.webp`]
  - `pelos`: [`pelo_A1.webp`, `pelo_A2.webp`, `pelo_A3.webp`, `pelo_B1.webp`, `pelo_B2.webp`, `pelo_B3.webp`]
  - `shoes`: [`shoes_A1.webp`, `shoes_A2.webp`]
  - `vestidos`: [`vestido_A.webp`, `vestido_B.webp`, `vestido_C.webp`]
- **Rationale**: Keeps asset paths centralized and decoupled from UI components, allowing easy backend dynamic fetching in future iterations.

### 5. Future Backend Extensibility Architecture
- **Decision**: Introduce a `StateRepository` / `OutfitStorageAdapter` interface pattern in `src/services/outfitService.js`.
- **Rationale**: Currently uses `LocalStorageAdapter` for client state persistence. When a backend API is added in the future, it can be swapped with `RemoteApiAdapter` without refactoring React components.

### 6. Iconography & Aesthetics
- **Decision**: FontAwesome 6 Free Web Font integration via CDN link in `index.html`. Zero raw text emojis in UI.
- **Design Tokens**: Fully mapped from `DESIGN.md`:
  - Primary: `#854d67` (Strawberry Cream)
  - Secondary / Borders: `#79564c` (Cocoa Brown)
  - Background: `#f9f9f9`
  - Primary Container: `#ffb7d5`
  - Fonts: `Playfair Display` (Headlines), `Plus Jakarta Sans` (Body), `Be Vietnam Pro` (Labels).
