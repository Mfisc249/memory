# Memory

A responsive two-player memory game created from the Developer Akademie Figma design.

## Features

- Four visual themes with original Figma card artwork
- Blue and orange players with alternating turns
- 4×4, 4×6 and 6×6 boards
- Animated card flips and matching logic
- Live scores, winner and draw screens
- Responsive layout and keyboard focus states
- Reduced-motion support

## Development

```bash
npm install
npm run dev
```

Create an optimized production build:

```bash
npm run build
npm run preview
```

## Project structure

```text
public/assets/themes/  Exported Figma card artwork
src/config.ts          Game options and constants
src/game.ts            Deck and matching logic
src/main.ts            Application controller
src/templates.ts       Semantic view templates
src/styles/            SCSS design system
src/types.ts           TypeScript models
```
