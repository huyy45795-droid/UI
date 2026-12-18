# Clifford Studio

A local-first, responsive interface design workspace built with React, TypeScript, Vite and Zustand.

## Current implementation

- Responsive editor shell for laptop and mobile browsers
- Starter design canvas
- Add text, rectangles, ellipses and buttons
- Select and drag canvas elements
- Edit element position, size, text, color, radius and opacity
- Layer list and selection
- Zoom controls
- Autosave to browser localStorage
- Export document JSON

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. For phone testing, connect the phone and computer to the same Wi-Fi and open the network URL printed by Vite (if available).

## Production build

```bash
npm run build
npm run preview
```

## Architecture

```text
src/
  components/
    Canvas.tsx          Canvas rendering and pointer interactions
    Inspector.tsx       Selected element properties
  store/
    editorStore.ts      Zustand document and editor state
  types.ts              Typed document and element model
  App.tsx               Application shell, toolbar, panels
  main.tsx              React entry point
  styles.css            Responsive workspace styling
```

## Engineering notes

This is the first functional foundation, not yet a Figma replacement. The next engineering milestones should include:

1. Pointer-coordinate correctness across zoom and responsive scaling
2. Undo/redo command history
3. Canvas pan and zoom-to-pointer
4. Resize handles and snapping guides
5. IndexedDB persistence with schema migrations
6. Multi-page documents and reusable components
7. Vector editing and image asset management
8. Prototype connections and preview runtime
9. Export pipeline (SVG/PNG/PDF and code export)
10. Automated tests and accessibility review

Local storage is browser/device-specific. Cloud synchronization is intentionally not included in this release.
