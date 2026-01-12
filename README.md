# Layout Skeleton POC

Ultra-minimal React skeleton app proving core layout primitives for vertical navigation architecture.

## What This Is

- **Structure-only experiment** - Red dotted borders, empty boxes
- **Four layout primitives** - OneColumn, TwoColumn, ThreeColumn, CanvasWithLeftBlock
- **Vertical Nav shell** - Collapsible left nav box
- **Desktop + Tablet Landscape only** - Minimum width 1024px

## What This Is NOT

- NOT production code
- NOT UI design
- NOT responsive (desktop + tablet landscape only)
- NOT mobile-ready

## How to Run

```bash
cd layout-skeleton-poc
npm install
npm run dev
```

Open http://localhost:5173 in Chrome.

## Usage

1. **Click the left nav box** to collapse/expand (240px ↔ 60px)
2. **Use the dropdown** (top-right) to switch between layouts:
   - One Column - Single full-width region
   - Two Column - Left panel + main content
   - Three Column - Left panel + main + right panel
   - Canvas + Left Block - Left tool block + central canvas
3. **Check browser console** for viewport class logging

## Folder Structure

```
src/
  core/
    viewport.ts          - Viewport class calculation
    layoutTypes.ts       - Layout type constants
  shell/
    VerticalNavShell.tsx - Collapsible nav shell
  layouts/
    OneColumn.tsx
    TwoColumn.tsx
    ThreeColumn.tsx
    CanvasWithLeftBlock.tsx
  playground/
    LayoutSwitcher.tsx   - Layout switcher control
  styles/
    skeleton.css         - Red dotted borders only
  App.tsx
  main.tsx
```

## Visual Conventions

- **Red dotted borders** = Layout regions
- **Empty boxes** = No content, no labels
- **Click left nav** = Toggle collapse/expand
