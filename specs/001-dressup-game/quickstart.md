# Quickstart & Verification Guide: Dress-Up Game Application

**Feature**: 001-dressup-game
**Date**: 2026-08-06

This guide documents how to launch, test, and verify the client application locally.

## Prerequisites
- Node.js (v18+)
- npm / npx

## Local Setup & Run

1. **Install Dependencies & Start Dev Server**:
   ```bash
   npm install
   npm run dev
   ```

2. **Open Application**:
   Navigate to `http://localhost:5173/` in Google Chrome or Safari.

---

## Verification Scenarios

### Scenario 1: Welcome Screen & Aesthetics Verification
1. Load `http://localhost:5173/`.
2. **Verify**:
   - Background uses pastel pink (#FDF2F4 / #F9F9F9) and cocoa brown text (#79564C).
   - Headline uses Playfair Display font styling.
   - Zero text emojis are visible; FontAwesome icons render correctly.
   - Main start button ("¡Jugar!") is displayed with Strawberry Cream gradient and cocoa border.

### Scenario 2: Screen Transition & 3-Column Layout
1. Click the primary "¡Jugar!" start button on the main menu.
2. **Verify**:
   - Screen transitions to Game Studio without full page reload.
   - 3 columns are present: Left Menu (Categories), Center (Doll Canvas), Right (Item Gallery).
   - Left menu highlights 4 categories: *Vestidos*, *Pelo*, *Piel*, *Zapatos* with FontAwesome icons.

### Scenario 3: Category Switching & Dynamic Asset Mapping
1. Click on "Pelo" in the left menu.
2. **Verify**: Gallery on right updates to display hair items (`pelo_A1.webp`, `pelo_A2.webp`, etc.).
3. Click on "Zapatos".
4. **Verify**: Gallery updates to display shoe items (`shoes_A1.webp`, `shoes_A2.webp`).

### Scenario 4: Drag & Drop Equipping & Layer Stacking
1. Drag a hairstyle item from the Right Gallery and drop it onto the Center Doll Canvas.
2. Drag a dress item from the Right Gallery and drop it onto the Center Doll Canvas.
3. **Verify**:
   - Hair overlays on top of the dress (`z-index: 40` vs `30`).
   - Dress overlays on top of the base body (`z-index: 30` vs `10`).
   - Dragging a second dress replaces the first dress.

### Scenario 5: Touch / Click-to-Equip Fallback & Reset
1. Click directly on a shoe thumbnail in the Right Gallery.
2. **Verify**: Shoes instantly equip onto the doll canvas.
3. Click the Reset button (FontAwesome refresh icon).
4. **Verify**: Outfit resets to default base doll (`cuerpo 1.webp`).
