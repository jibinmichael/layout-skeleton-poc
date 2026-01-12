# Layout Skeleton POC - Summary Document

**Date:** January 2024  
**Project:** Standalone Minimal Layout Skeleton Proof-of-Concept  
**Location:** `/Users/jibinmichael/Desktop/layout-skeleton-poc/`

---

## 🎯 Objective

Create a **standalone, ultra-minimal React skeleton app** that proves **only the core layout primitives** needed for Wati's future **vertical navigation architecture**.

This is a **structure-only experiment** - no UI, no design, no tokens, no content.

---

## 📦 What Was Built

### 1. Standalone React Project

- **Technology:** Vite + React + TypeScript
- **Location:** Desktop (outside Wati repo)
- **Dependencies:** React only, no UI libraries, no routing

### 2. Core Systems

#### Viewport Classification (`src/core/viewport.ts`)
- **MIN_SUPPORTED_WIDTH:** 1024px (single source of truth)
- **VIEWPORT_COMPACT:** 1024-1279px
- **VIEWPORT_STANDARD:** 1280-1599px  
- **VIEWPORT_WIDE:** 1600+px
- Calculates viewport class from `window.innerWidth`
- Logs to browser console (no visual UI)

#### Viewport Guard (`src/core/ViewportGuard.tsx`)
- **Purpose:** Guardrail that warns when viewport is below minimum supported width
- **Behavior:**
  - Monitors window width on mount and resize
  - Shows non-intrusive warning overlay when width < 1024px
  - Logs console warning once when entering unsupported range
  - Warning disappears automatically when width ≥ 1024px
- **Implementation:**
  - Fixed-position overlay (does not affect layout)
  - Non-blocking (does not prevent rendering)
  - Simple neutral styling (dark background, white text)

#### Layout Type Constants (`src/core/layoutTypes.ts`)
- Defines 5 layout type constants
- TypeScript type safety

### 3. Vertical Navigation Shell (`src/shell/VerticalNavShell.tsx`)

**Features:**
- Fixed-width left nav box (structural only)
- Collapsible: **240px expanded ↔ 60px collapsed**
- Click left nav box to toggle
- Main content area reflows when nav collapses
- **No navigation items, no text, no content** - empty box only

**Behavior:**
- Click left box → collapses/expands
- Content area width adjusts automatically
- No visual feedback (just structural change)

### 4. Five Layout Primitives

#### OneColumn (`src/layouts/OneColumn.tsx`)
- **Structure:** Single full-width content region
- **Use Case:** Simple content pages
- **Regions:** 1 (main content)

#### TwoColumn (`src/layouts/TwoColumn.tsx`)
- **Structure:** Left panel (300px) + main content (flexible)
- **Use Case:** Pages with sidebar navigation or filters
- **Regions:** 2 (left panel, main content)

#### ThreeColumn (`src/layouts/ThreeColumn.tsx`)
- **Structure:** Left panel (250px) + main content (flexible) + right panel (300px)
- **Use Case:** Workspace-style pages (e.g., TeamInbox)
- **Regions:** 3 (left panel, main content, right panel)

#### OneColumnCanvas (`src/layouts/OneColumnCanvas.tsx`)
- **Structure:** Single full-width canvas region
- **Use Case:** Full-screen editors, canvases
- **Regions:** 1 (canvas)

#### TwoColumnCanvas (`src/layouts/TwoColumnCanvas.tsx`)
- **Structure:** Left column (250px) + central canvas (flexible)
- **Full Structure:** [Nav] [Left Column] [Canvas] (nav provided by shell)
- **Use Case:** Flow builders, editors with toolbars
- **Regions:** 2 (left column, canvas) - renders inside nav shell

### 5. Layout Switcher (`src/playground/LayoutSwitcher.tsx`)

- Simple HTML `<select>` dropdown
- Positioned top-right (fixed)
- Switches between 5 layout types
- No styling (browser default)

### 6. Styling (`src/styles/skeleton.css`)

**Only CSS rules:**
```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  padding: 0;
  margin: 0;
  overflow: hidden;
}

.skeleton {
  border: 2px dotted red;
  box-sizing: border-box;
}
```

**That's it.** No other styling.

---

## 🏗️ Architecture

### Folder Structure

```
layout-skeleton-poc/
  src/
    core/
      viewport.ts              - Viewport class calculation + MIN_SUPPORTED_WIDTH
      ViewportGuard.tsx        - Viewport constraint guardrail
      layoutTypes.ts           - Layout type constants
    shell/
      VerticalNavShell.tsx     - Collapsible nav shell
    layouts/
      OneColumn.tsx            - Single content region
      TwoColumn.tsx            - Left panel + main
      ThreeColumn.tsx          - Left + main + right
      OneColumnCanvas.tsx      - Single canvas
      TwoColumnCanvas.tsx       - Left block + canvas
    playground/
      LayoutSwitcher.tsx       - Layout switcher control
    styles/
      skeleton.css             - Red dotted borders only
    App.tsx                    - Main app component
    main.tsx                   - Entry point
  README.md
  SUMMARY.md
```

### Component Hierarchy

```
App
  ├── ViewportGuard (fixed top-center, conditional)
  └── VerticalNavShell
        ├── LayoutSwitcher (fixed top-right)
        └── [Selected Layout]
              └── [Layout-specific regions]
```

---

## 🎨 Visual Conventions

- **Red dotted borders** (`border: 2px dotted red`) = All layout regions
- **Empty boxes** = No content, no labels, no text
- **Click left nav** = Toggle collapse/expand
- **No colors** = Only red borders
- **No spacing** = Body padding: 0, margin: 0

---

## 🧪 How It Works

### 1. Vertical Nav Shell
- Left nav box is always present
- Click to toggle: 240px ↔ 60px
- Main content area adjusts width automatically
- No visual feedback (structural only)

### 2. Layout Switching
- Dropdown (top-right) selects layout type
- Layout renders inside main content area
- Each layout shows different structural regions
- All regions have red dotted borders

### 3. Viewport Class
- Calculated from `window.innerWidth`
- Logged to browser console on resize
- No visual representation
- Used for future responsive behavior

### 4. Viewport Guard
- Monitors viewport width continuously
- Shows warning overlay when width < 1024px
- Console warning logged once when entering unsupported range
- Warning automatically hides when width ≥ 1024px
- Does not affect layout or block rendering

---

## ✅ What This Proves

1. **Layout Primitives Exist**
   - Five distinct structural patterns
   - Each has clear region definitions
   - Visual distinction via red borders

2. **Nav Collapse Behavior**
   - Left nav collapses to 60px
   - Content reflows correctly
   - No layout breaking

3. **Region Relationships**
   - Which regions exist in each layout
   - How regions relate (flex, fixed width)
   - Primary vs secondary regions

4. **Viewport Classification**
   - Viewport class calculation works
   - Logged to console for verification
   - Ready for future responsive behavior

5. **Viewport Constraint Guardrail**
   - Minimum width constraint enforced (1024px)
   - Non-intrusive warning when below minimum
   - Does not block rendering or affect layouts
   - Clear feedback for unsupported viewport sizes

---

## 🚫 What This Is NOT

- ❌ NOT production code
- ❌ NOT UI design
- ❌ NOT a design system
- ❌ NOT responsive (desktop + tablet landscape only, min 1024px)
- ❌ NOT mobile-ready
- ❌ NOT integrated with Wati codebase
- ❌ NOT styled (red borders only)

---

## 📊 Layout Comparison

| Layout | Regions | Left Panel | Main Content | Right Panel | Use Case |
|--------|---------|------------|--------------|-------------|----------|
| **OneColumn** | 1 | ❌ | ✅ (full-width) | ❌ | Simple content pages |
| **TwoColumn** | 2 | ✅ (300px) | ✅ (flexible) | ❌ | Pages with sidebar |
| **ThreeColumn** | 3 | ✅ (250px) | ✅ (flexible) | ✅ (300px) | Workspace pages |
| **OneColumnCanvas** | 1 | ❌ | ✅ (canvas) | ❌ | Full-screen editors |
| **TwoColumnCanvas** | 2 | ✅ (250px) | ✅ (canvas) | ❌ | Editors with tools (after nav) |

---

## 🎯 Key Architectural Decisions

1. **Single Scroll Container**
   - Main content area scrolls
   - Individual regions do not scroll
   - Clear scroll ownership

2. **Fixed Nav Widths**
   - Expanded: 240px
   - Collapsed: 60px
   - No intermediate states

3. **Layout-Specific Region Widths**
   - OneColumn: Full-width
   - TwoColumn: Left 300px, main flexible
   - ThreeColumn: Left 250px, main flexible, right 300px
   - OneColumnCanvas: Full-width
   - TwoColumnCanvas: Left 250px, canvas flexible (renders after nav in shell)

4. **Viewport Classes (Non-Visual)**
   - Calculated but not displayed
   - Logged to console
   - Ready for future responsive behavior

5. **Viewport Constraint Guardrail**
   - MIN_SUPPORTED_WIDTH = 1024px (single source of truth)
   - ViewportGuard component monitors and warns
   - Non-blocking overlay (fixed position, does not affect layout)
   - Console warning logged once per unsupported session

---

## 🚀 How to Run

```bash
cd /Users/jibinmichael/Desktop/layout-skeleton-poc
npm install
npm run dev
```

Open http://localhost:5173 in Chrome.

### Usage

1. **Click left nav box** → Toggle collapse/expand
2. **Use dropdown (top-right)** → Switch between 5 layouts
3. **Check browser console** → View viewport class logging
4. **Resize window** → See viewport class change in console
5. **Resize below 1024px** → Viewport guard warning appears (top-center overlay)

---

## 📝 Files Created

### Core
- `src/core/viewport.ts` - Viewport class calculation + MIN_SUPPORTED_WIDTH constant
- `src/core/ViewportGuard.tsx` - Viewport constraint guardrail component
- `src/core/layoutTypes.ts` - Layout type constants

### Shell
- `src/shell/VerticalNavShell.tsx` - Collapsible nav shell

### Layouts
- `src/layouts/OneColumn.tsx` - Single content region
- `src/layouts/TwoColumn.tsx` - Left panel + main
- `src/layouts/ThreeColumn.tsx` - Left + main + right
- `src/layouts/OneColumnCanvas.tsx` - Single canvas
- `src/layouts/TwoColumnCanvas.tsx` - Left block + canvas

### Playground
- `src/playground/LayoutSwitcher.tsx` - Layout switcher

### Styles
- `src/styles/skeleton.css` - Red dotted borders only

### App
- `src/App.tsx` - Main app component
- `src/main.tsx` - Entry point

### Documentation
- `README.md` - Usage instructions
- `SUMMARY.md` - This document

---

## 🎓 Lessons Learned / Observations

1. **Structure is Clear**
   - Red dotted borders make regions undeniable
   - No ambiguity about which region is which
   - Layout differences are visually obvious

2. **Nav Collapse Works**
   - Content reflows correctly
   - No layout breaking
   - Smooth width adjustment

3. **Layout Primitives Are Distinct**
   - Each layout has clear structural identity
   - Region relationships are obvious
   - Easy to understand differences

4. **Viewport Classes Ready**
   - Calculation logic works
   - Ready for future responsive behavior
   - Non-visual (console logging only)

5. **Viewport Guard Works**
   - Constraint enforcement is clear
   - Warning is non-intrusive
   - Does not interfere with layout testing
   - Provides clear feedback for unsupported sizes

---

## 🔮 Future Considerations

1. **Responsive Behavior**
   - Viewport classes can drive layout changes
   - Collapse priorities can be viewport-dependent
   - Region visibility can change by viewport

2. **Production Integration**
   - These primitives can inform Wati layout system
   - Structure decisions are proven
   - Ready for design system integration

3. **Additional Layouts**
   - Can add more primitives if needed
   - Structure is extensible
   - Clear pattern established

---

## ✅ Completion Status

- ✅ Standalone project created
- ✅ Five layout primitives implemented
- ✅ Vertical nav shell with collapse/expand
- ✅ Layout switcher working
- ✅ Viewport class calculation
- ✅ Viewport constraint guardrail (MIN_SUPPORTED_WIDTH = 1024px)
- ✅ Red dotted borders only
- ✅ Body padding: 0
- ✅ No styling beyond borders
- ✅ Empty boxes (no content)
- ✅ Desktop + tablet landscape only

**The POC is complete and demonstrates only structural layout primitives.**

---

## 📍 Project Location

**Full Path:** `/Users/jibinmichael/Desktop/layout-skeleton-poc/`

**Dev Server:** http://localhost:5173

**Status:** ✅ Running and functional
