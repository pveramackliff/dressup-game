# Implementation Plan: Dress-Up Game Application

**Branch**: `001-dressup-game` | **Date**: 2026-08-06 | **Spec**: [spec.md](file:///Users/paulavera/Desktop/dressup-game/specs/001-dressup-game/spec.md)

**Input**: Feature specification from `/specs/001-dressup-game/spec.md`

## Summary

Build a client-side interactive dress-up mini game using React.js and Vanilla CSS, structured using clean component boundaries and state services to enable seamless future backend integration. The application features a 2-screen flow (Main Menu -> Interactive Game Studio) with a 3-column layout (Left Category Menu, Center Doll Canvas, Right Item Gallery). Layer stacking relies on precise CSS Z-Index positioning (`cuerpo: 10`, `shoes: 20`, `vestidos: 30`, `pelos: 40`), and item equipping supports HTML5 Drag & Drop as well as Click-to-Equip touch fallback. Aesthetics strictly adhere to the "Kawaii Dream Style" design system (`img/visuals/stitch_sweet_pastel_doll_studio/kawaii_dream_style/DESIGN.md`) using pastel pinks and cocoa browns with FontAwesome 6 icons and zero emojis.

## Technical Context

**Language/Version**: JavaScript (ES6+), React 18, HTML5, CSS3  
**Primary Dependencies**: React, Vite, FontAwesome 6 Free (CDN)  
**Storage**: Client LocalStorage (for initial state persistence, structured with service adapter pattern for future backend REST API)  
**Testing**: Manual visual verification & quickstart scenarios  
**Target Platform**: Modern Web Browsers (Desktop & Mobile viewports)  
**Project Type**: Single Page Web Application (React.js Frontend)  
**Performance Goals**: Instant drag-and-drop response (< 100ms), 60 FPS UI transitions  
**Constraints**: Zero text emojis (FontAwesome icons only), strict visual alignment with `img/visuals` design tokens, WebP images from `img/webp angelic prueba/`  
**Scale/Scope**: 2 Screens, 4 Item Categories, 13 Visual Assets  

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] No emoji characters used anywhere in code or markup (FontAwesome icons exclusively)
- [x] Pastel Pink & Cocoa Brown design tokens mapped from `DESIGN.md`
- [x] HTML5 Drag & Drop + Click Fallback defined
- [x] 3-Column layout and 2-Screen state flow defined
- [x] Architecture decouples UI components from data adapters for future backend extension

## Project Structure

### Documentation (this feature)

```text
specs/001-dressup-game/
├── plan.md              # Implementation plan
├── research.md          # Technical research & decisions
├── data-model.md        # Entities, state transitions, layer z-indices
├── quickstart.md        # Local run & verification guide
└── contracts/           # API contracts for future backend extension
    └── outfit-api-contract.json
```

### Source Code Structure

```text
/
├── index.html                   # HTML entry point with FontAwesome & Google Fonts
├── package.json                 # Project dependencies & Vite scripts
├── vite.config.js               # Vite configuration
├── public/                      # Static assets if needed
├── img/                         # Asset directories
│   ├── visuals/                 # Visual design reference & DESIGN.md
│   └── webp angelic prueba/     # Game WebP assets (cuerpo, pelos, shoes, vestidos)
└── src/
    ├── main.jsx                 # React root mounting
    ├── index.css                # Global theme tokens, CSS custom properties, resets
    ├── App.jsx                  # Main app container managing ScreenState (MENU | GAME)
    ├── components/
    │   ├── menu/
    │   │   └── MainMenu.jsx     # Screen 1: Welcome / Start screen
    │   ├── studio/
    │   │   ├── GameStudio.jsx   # Screen 2: 3-Column main game container
    │   │   ├── CategorySidebar.jsx # Left column: Category tabs (Vestidos, Pelo, Piel, Zapatos)
    │   │   ├── DollCanvas.jsx   # Center column: Doll base + absolute overlaid items
    │   │   └── ItemGallery.jsx  # Right column: Items matching active category
    │   └── common/
    │       └── HeaderNav.jsx    # Top nav bar with reset/home buttons & title
    ├── services/
    │   ├── assetCatalog.js      # Dynamic registry & mapping for WebP files
    │   └── outfitStorage.js     # Storage adapter interface (localStorage -> future REST API)
    └── styles/
        ├── theme.css            # Kawaii Dream design tokens (colors, typography, radii)
        ├── canvas.css           # Doll canvas layer stacking & z-index rules
        └── studio.css           # 3-Column layout, gallery cards, buttons
```

**Structure Decision**: Web Application structure utilizing standard React functional component organization, CSS Modules / scoped CSS files, and a dedicated `services` layer to keep business state separate from rendering.

## Complexity Tracking

*No violations. Design strictly follows project guidelines.*
