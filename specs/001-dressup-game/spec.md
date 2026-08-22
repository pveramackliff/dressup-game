# Feature Specification: Dress-Up Game Application

**Feature Branch**: `001-dressup-game`

**Created**: 2026-08-06

**Status**: Draft

**Input**: User description: "/speckit-specify una aplicación web interactiva tipo mini juego de vestir con estética dulce y femenina basada en tonos rosas pasteles y marrones, tomando como referencia estricta las imágenes de la carpeta img/visuals. Queda estrictamente prohibido el uso de emojis y todos los iconos deben ser de FontAwesome. La aplicación constará de dos pantallas. La primera pantalla tendrá un menú sencillo con un botón principal para iniciar el juego. La segunda pantalla se dividirá en tres secciones: a la izquierda un menú de selección con cuatro categorías que son vestidos, pelo, piel y zapatos; en el centro el lienzo con la muñeca base donde se arrastra la ropa; y a la derecha una galería con los ítems de la categoría seleccionada que se pueden arrastrar hacia la muñeca. Todas las ilustraciones ya existen en la carpeta img/webp angelic prueba organizadas en subcarpetas según su tipo que son cuerpo, pelos, shoes y vestidos."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Game Navigation & Welcome Screen (Priority: P1)

As a user, I want to land on an attractive welcome screen with a single primary start button so that I can easily launch into the dress-up game experience.

**Why this priority**: Establishes the entry point of the app and sets the aesthetic theme before entering gameplay.

**Independent Test**: Can be tested independently by loading the app, verifying the pastel pink and brown aesthetic, ensuring no emojis are used, and clicking the main start button to navigate to the game screen.

**Acceptance Scenarios**:

1. **Given** a user opens the application, **When** the page loads, **Then** a welcome screen is displayed featuring soft pastel pink and brown aesthetics, zero emojis, FontAwesome icons, and a clear primary start button.
2. **Given** the user is on the welcome screen, **When** they click the primary start button, **Then** the app transitions smoothly to the main dress-up game screen.

---

### User Story 2 - Category Selection & Item Gallery Display (Priority: P1)

As a user on the game screen, I want to switch between categories (Vestidos, Pelo, Piel, Zapatos) on the left menu so that I can see the available items for each category in the right-side gallery.

**Why this priority**: Core navigation mechanism required to browse available clothing, hairstyles, skin tones, and shoes.

**Independent Test**: Can be tested independently by clicking each category tab on the left menu and confirming that the right-side gallery updates instantly with the corresponding WebP illustrations.

**Acceptance Scenarios**:

1. **Given** the user is on the game screen, **When** they view the left menu, **Then** four distinct categories are presented: Vestidos, Pelo, Piel, and Zapatos, styled with FontAwesome icons and pastel pink/brown tones.
2. **Given** a user selects a category (e.g., "Pelo"), **When** they click on it, **Then** the right gallery immediately updates to show items from that category (e.g., hairstyles from `img/webp angelic prueba/pelos`).

---

### User Story 3 - Interactive Doll Dressing (Priority: P1)

As a user, I want to drag items from the right-side gallery onto the central doll canvas (or click to equip them) so that I can customize the doll's skin, hair, outfit, and footwear in real-time.

**Why this priority**: Represents the primary gameplay interaction of dressing up the doll.

**Independent Test**: Can be tested independently by dragging/selecting an item from the right gallery onto the center doll canvas and verifying that it accurately snaps or overlays onto the base doll in correct layer order.

**Acceptance Scenarios**:

1. **Given** the user views the center canvas, **When** the game screen opens, **Then** the base doll model (skin/body) is centered and ready to be dressed.
2. **Given** an item in the right gallery, **When** the user drags or selects it onto the doll canvas, **Then** the item is equipped onto the doll in its correct visual layer (e.g., skin base at bottom, shoes/dress over body, hair on top).
3. **Given** an equipped item of a category (e.g., dress A), **When** another item of the same category (e.g., dress B) is applied, **Then** the new item replaces the previous item of that category seamlessly.

---

### User Story 4 - Reset & Replay Experience (Priority: P2)

As a user dressing up the doll, I want an easy way to reset the outfit or return to the main menu so that I can start fresh or restart the game.

**Why this priority**: Enhances usability and allows endless replayability without reloading the page.

**Independent Test**: Can be tested independently by equipping items, clicking a reset/menu action, and verifying that the doll returns to its default state or the user returns to screen 1.

**Acceptance Scenarios**:

1. **Given** a dressed doll, **When** the user clicks a clear/reset button, **Then** all equipped clothing items are removed, leaving the base doll.
2. **Given** the game screen, **When** the user clicks a home/menu button, **Then** the app transitions back to the main welcome screen.

---

### Edge Cases

- What happens if the screen size or mobile viewport is small? The 3-column layout adapts responsively to maintain doll canvas visibility without obscuring items.
- How does the system handle rapid dragging or selection of multiple items? Items snap into position cleanly without stacking multiple conflicting items of the same category.
- What happens if an image asset fails to load? A subtle placeholder indicator formatted with FontAwesome is shown.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST present a 2-screen application structure comprising Screen 1 (Main Menu / Start) and Screen 2 (Interactive Game).
- **FR-002**: Screen 1 MUST display a simple menu centered around a prominent primary button to start the game.
- **FR-003**: Screen 2 MUST feature a 3-section layout: Left Menu (Category Selection), Center Canvas (Doll Base & Overlay Stack), and Right Gallery (Category Items).
- **FR-004**: System MUST strictly adhere to a sweet, feminine aesthetic palette dominated by soft pastel pinks (#FDF2F4, #F9D5E5) and warm browns (#6E473B, #8D5B4C, #D7A99C), visually matching `img/visuals`.
- **FR-005**: System MUST NOT use raw text emojis anywhere in the interface; all UI icons MUST be rendered using FontAwesome icon classes.
- **FR-006**: System MUST provide 4 selection categories in the left menu: "Vestidos", "Pelo", "Piel", and "Zapatos".
- **FR-007**: System MUST dynamically display in the right gallery the assets corresponding to the active category from `img/webp angelic prueba/` (`cuerpo`, `pelos`, `shoes`, `vestidos`).
- **FR-008**: System MUST support drag-and-drop interaction from the right gallery onto the center doll canvas, with a touch/click fallback for seamless interaction across all device types.
- **FR-009**: System MUST manage visual stacking order on the doll canvas so that layers stack correctly (Piel/Cuerpo -> Zapatos -> Vestidos -> Pelo).
- **FR-010**: System MUST replace existing items of the same category when a new item from that category is applied.
- **FR-011**: System MUST provide navigation controls (e.g., Return to Main Menu, Reset Outfit) using FontAwesome icons.

### Key Entities

- **Doll Base**: The core character canvas entity representing the base body model (`img/webp angelic prueba/cuerpo`).
- **Item Category**: A classification entity for dress-up items (`Vestidos`, `Pelo`, `Piel`, `Zapatos`).
- **Dress-Up Item**: An individual wearable item asset with properties including image source, category type, z-index layering order, and thumbnail representation.
- **Equipped Outfit State**: The current active combination of items applied onto the Doll Base.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of UI icons utilize FontAwesome, with zero raw emoji characters across all screens and components.
- **SC-002**: Screen transition from Main Menu to Game Screen occurs in under 300 milliseconds.
- **SC-003**: Item equipping (drag-and-drop or click selection) updates the central doll canvas instantly (< 100ms response time).
- **SC-004**: 95% of users can successfully equip items from all 4 categories and complete a custom outfit on their first attempt without instructions.
- **SC-005**: The 3-column game layout remains functional and visually balanced across desktop, tablet, and mobile device viewports.

## Assumptions

- Assets in `img/webp angelic prueba` are pre-aligned to standard canvas dimensions so overlaying layers (hair over body, dress over body) align naturally without manual offset tweaking.
- FontAwesome icon library (v6 free or standard web fonts) will be loaded via standard web font linkage.
- Primary interaction method is drag-and-drop, with direct click-to-equip enabled as an accessible fallback for touch screens and mobile users.
- Desktop and web browser environment will be the primary target platform.
