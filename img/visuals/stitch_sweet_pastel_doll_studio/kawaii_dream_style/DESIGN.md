---
name: Kawaii Dream Style
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f4'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#504348'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f0f1f1'
  outline: '#837378'
  outline-variant: '#d4c2c7'
  surface-tint: '#854d67'
  primary: '#854d67'
  on-primary: '#ffffff'
  primary-container: '#ffb7d5'
  on-primary-container: '#7c445e'
  inverse-primary: '#fab2d0'
  secondary: '#79564c'
  on-secondary: '#ffffff'
  secondary-container: '#fed0c3'
  on-secondary-container: '#79574d'
  tertiary: '#625f4e'
  on-tertiary: '#ffffff'
  tertiary-container: '#d1ccb7'
  on-tertiary-container: '#595646'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffd8e6'
  primary-fixed-dim: '#fab2d0'
  on-primary-fixed: '#360a22'
  on-primary-fixed-variant: '#6a364f'
  secondary-fixed: '#ffdbd1'
  secondary-fixed-dim: '#e9bcb0'
  on-secondary-fixed: '#2d150e'
  on-secondary-fixed-variant: '#5f3f36'
  tertiary-fixed: '#e8e3cd'
  tertiary-fixed-dim: '#ccc7b2'
  on-tertiary-fixed: '#1e1c0f'
  on-tertiary-fixed-variant: '#4a4737'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 42px
    fontWeight: '700'
    lineHeight: 52px
    letterSpacing: 1px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '500'
    lineHeight: 26px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
  label-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 16px
  margin-mobile: 20px
  margin-desktop: 40px
  container-padding: 24px
---

## Brand & Style

This design system embraces a **Maximalist / Tactile** aesthetic inspired by classic "Girls Mode" and mid-2000s dress-up games. The brand personality is unapologetically sweet, decorative, and expressive, evoking a sense of nostalgic playfulness and high-fashion fantasy.

The design relies on "loaded" layouts—meaning white space is often filled with patterns (polka dots, stripes, or lace textures) rather than being left empty. The visual language is defined by soft, cushioned surfaces, scalloped edges, and decorative accents such as bows and hearts that serve as functional UI anchors. The goal is to make every interaction feel like opening a beautifully wrapped gift.

## Colors

The palette is anchored in **Pastel Pinks**, supported by "Chocolate" browns for high-contrast legibility and a "Cream" secondary tone to soften the overall vibrance.

- **Primary (Strawberry Cream):** Used for main surfaces, headers, and active states.
- **Secondary (Cocoa):** Primarily used for typography, borders, and delicate line work to maintain a soft but readable contrast.
- **Tertiary (Vanilla):** Used for background containers and input fields to provide a break from the pink saturation.
- **Accent (Rose):** A deeper pink (#E87DA1) for critical calls to action and heart-shaped decorative elements.

## Typography

The typography system mixes high-contrast editorial serifs with friendly, rounded sans-serifs.

- **Headlines:** Use **Playfair Display** to capture a "fashion magazine" and "sweet cursive" feel. It should be used for titles and major category headers.
- **Body:** **Plus Jakarta Sans** provides excellent readability with a soft, welcoming geometric construction that complements the rounded UI.
- **Labels:** **Be Vietnam Pro** is used for buttons and navigation items, providing a contemporary and clean contrast to the more decorative headlines.

## Layout & Spacing

This design system uses a **Fluid Grid** with intentional "containment" logic. Content should feel like it is placed inside a physical scrapbook or vanity case.

- **Grid Model:** A 12-column system for desktop and a 2-column system for mobile.
- **Margins:** Wider than standard to allow for decorative "scalloped" borders and lace patterns that frame the edges of the screen.
- **Density:** High density. Elements should be grouped closely together to reinforce the "maximalist" aesthetic. Use padding to create internal "cushioning" within components rather than external white space between them.

## Elevation & Depth

Depth is achieved through **Tactile Layering** rather than traditional shadows. 

1. **Stitched Surfaces:** Use dashed or dotted borders (1px width) inside container edges to simulate a sewn-on appearance.
2. **Soft Inner Glows:** Instead of drop shadows, use subtle inner glows or "pillowing" gradients to give buttons a squishy, 3D appearance.
3. **Stacked Borders:** Components often use double borders—a thin dark line (Cocoa) followed by a thicker white or light-pink border—to create a "sticker" or "patch" effect.
4. **Scalloped Clipping:** Large containers should feature scalloped or "lace" edges along the top or bottom boundaries.

## Shapes

The shape language is dominated by **Rounded** and **Compound Shapes**.

- **Standard Radius:** 0.5rem (8px) for cards and input fields.
- **Button Radius:** Should vary between `rounded-lg` (16px) for a soft rectangular look and full "Pill" shapes for action-oriented buttons.
- **Decorative Masks:** Key UI anchors (like profile pictures or currency displays) should use heart or flower-shaped clipping masks.
- **Dividers:** Use "ribbon" style dividers or lines of small dots/stars instead of solid grey lines.

## Components

- **Buttons:** Styled as "cushioned" rectangles with a 2px Cocoa border. Primary buttons use a Strawberry Pink gradient; secondary buttons use a white background with a pink dashed inner border.
- **Chips & Tags:** Small, pill-shaped elements with a tiny "bow" graphic at the start of the text.
- **Input Fields:** Soft vanilla backgrounds with a "hand-drawn" style thin border. Focus states should trigger a soft pink outer glow.
- **Cards:** Defined by a "scalloped" header and a subtle polka-dot or striped background pattern on the body.
- **Checkboxes:** Replaced with heart icons; "Unchecked" is an outline, "Checked" is a solid Rose fill.
- **Progress Bars:** Designed to look like a filling ribbon or a string of pearls.
- **Lists:** Items are separated by lace-like horizontal dividers, with hover states that slightly scale the item up to feel "interactive and bouncy."