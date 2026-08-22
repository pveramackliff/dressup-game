# Data Model: Dress-Up Game Application

**Feature**: 001-dressup-game
**Date**: 2026-08-06

## Core Entities

### 1. Item Category (`Category`)
Represents an selectable equipment slot category in the game.

| Attribute | Type | Description | Values / Examples |
|-----------|------|-------------|-------------------|
| `id` | `string` | Unique category identifier | `'vestidos'`, `'pelos'`, `'cuerpo'`, `'shoes'` |
| `name` | `string` | Display label (Spanish) | `'Vestidos'`, `'Pelo'`, `'Piel'`, `'Zapatos'` |
| `iconClass` | `string` | FontAwesome class name | `'fa-solid fa-shirt'`, `'fa-solid fa-scissors'`, `'fa-solid fa-child-female'`, `'fa-solid fa-shoe-prints'` |
| `folder` | `string` | Directory under `img/webp angelic prueba/` | `'vestidos'`, `'pelos'`, `'cuerpo'`, `'shoes'` |
| `zIndex` | `number` | Overlay depth position | `cuerpo: 10`, `shoes: 20`, `vestidos: 30`, `pelos: 40` |

---

### 2. Dress-Up Item (`DressUpItem`)
Represents a visual item asset that can be equipped onto the doll.

| Attribute | Type | Description | Examples |
|-----------|------|-------------|----------|
| `id` | `string` | Unique item identifier | `'vestido_A'`, `'pelo_A1'`, `'cuerpo_1'` |
| `categoryId` | `string` | Foreign reference to `Category.id` | `'vestidos'` |
| `name` | `string` | Human-readable item title | `'Vestido Romántico'`, `'Peinado Lolita'` |
| `imagePath` | `string` | Path relative to root | `'img/webp angelic prueba/vestidos/vestido_A.webp'` |
| `thumbnailPath` | `string` | Path relative to root | `'img/webp angelic prueba/vestidos/vestido_A.webp'` |

---

### 3. Equipped Outfit State (`OutfitState`)
Represents the current state of equipped items on the doll canvas.

| Attribute | Type | Description | Default |
|-----------|------|-------------|---------|
| `cuerpo` | `DressUpItem \| null` | Equipped body/skin item | `cuerpo 1.webp` |
| `pelos` | `DressUpItem \| null` | Equipped hair item | `null` |
| `shoes` | `DressUpItem \| null` | Equipped shoes item | `null` |
| `vestidos` | `DressUpItem \| null` | Equipped dress item | `null` |

---

### 4. Game Screen State (`ScreenState`)
Navigation state of the application.

| State Value | Screen Name | Description |
|-------------|-------------|-------------|
| `'MENU'` | Main Menu / Welcome Screen | Displays title, aesthetic intro, and primary start button. |
| `'GAME'` | Interactive Studio | Displays 3-column layout (Categories, Canvas, Gallery). |

---

## State Transition Rules

1. **Category Selection**: Selecting a new category updates `activeCategoryId`, causing the Right Gallery to re-render with items matching that category.
2. **Equip Item**: Dragging an item or clicking an item in the gallery assigns that `DressUpItem` to `OutfitState[categoryId]`. If an item already exists in that category slot, it is replaced.
3. **Unequip / Clear**: Resetting sets all optional slots (`pelos`, `shoes`, `vestidos`) to `null`, reverting `cuerpo` to default (`cuerpo 1.webp`).
