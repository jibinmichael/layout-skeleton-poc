# Layout Skeleton POC - Baseline Snapshot Report

**Generated:** Read-only snapshot of current POC state  
**Purpose:** Document existing implementation without proposing changes  
**Status:** Baseline reference for future development

---

## 1. Folder Structure

```
/src
├── App.tsx                    # Main application component
├── main.tsx                    # Entry point
├── assets/
│   └── react.svg
├── core/
│   ├── layoutTypes.ts         # Layout type constants
│   ├── spatialContract.ts    # Spatial contract definitions
│   ├── viewport.ts            # Viewport class logic
│   ├── ViewportGuard.tsx      # Viewport constraint guardrail
│   └── XrayOverlay.tsx        # X-ray spacing visualization
├── inspector/
│   └── BlueprintOverlay.tsx   # Blueprint floor plan overlay
├── layouts/
│   ├── NoNavAuth.tsx          # Auth/chromeless layout
│   ├── OneColumn.tsx          # Single column content
│   ├── OneColumnCanvas.tsx    # Single column canvas
│   ├── ThreeColumn.tsx        # Three column content
│   ├── TwoColumn.tsx          # Two column content
│   └── TwoColumnCanvas.tsx    # Two column canvas
├── playground/
│   └── LayoutSwitcher.tsx     # Layout type selector
├── shell/
│   └── VerticalNavShell.tsx   # Vertical navigation shell
└── styles/
    └── skeleton.css           # Minimal skeleton styling
```

---

## 2. Layout Archetypes

### 2.1 Available Layout Types

Six layout archetypes are implemented:

1. **LAYOUT_ONE_COLUMN** (`OneColumn.tsx`)
   - Single full-width content region
   - Applies `contentMax` rail constraint
   - Wrapped in `VerticalNavShell`

2. **LAYOUT_TWO_COLUMN** (`TwoColumn.tsx`)
   - Left panel (300px fixed width) + main content
   - Uses `gap` for spacing between panels
   - Main content applies `contentMax` rail constraint
   - Wrapped in `VerticalNavShell`

3. **LAYOUT_THREE_COLUMN** (`ThreeColumn.tsx`)
   - Left panel (250px) + main content + right panel (300px)
   - Uses `gap` for spacing between panels
   - Main content applies `contentMax` rail constraint
   - Wrapped in `VerticalNavShell`

4. **LAYOUT_ONE_COLUMN_CANVAS** (`OneColumnCanvas.tsx`)
   - Single full-width canvas region
   - **Does NOT** apply `contentMax` (canvas stays fluid)
   - Wrapped in `VerticalNavShell`

5. **LAYOUT_TWO_COLUMN_CANVAS** (`TwoColumnCanvas.tsx`)
   - Left column (250px) + central canvas
   - Uses `gap` for spacing
   - **Does NOT** apply `contentMax` (canvas stays fluid)
   - Wrapped in `VerticalNavShell`

6. **LAYOUT_NO_NAV_AUTH** (`NoNavAuth.tsx`)
   - Centered content box (400px × 500px)
   - **NOT** wrapped in `VerticalNavShell`
   - No navigation, no chrome

### 2.2 Layout Switching

**Component:** `LayoutSwitcher.tsx`  
**Location:** Fixed position, center of screen (`top: 50%`, `left: 50%`, `transform: translate(-50%, -50%)`)  
**Control:** Dropdown select with monospace font styling  
**Implementation:** `App.tsx` manages `currentLayout` state and passes to `LayoutSwitcher`

**Code Reference:**
```tsx
// App.tsx lines 40, 68-95
const [currentLayout, setCurrentLayout] = useState<LayoutType>(LAYOUT_ONE_COLUMN);

const renderLayout = () => {
  switch (currentLayout) {
    case LAYOUT_ONE_COLUMN:
      return <OneColumn contentMax={hasContentMax ? spatialContract.contentMax : undefined} />;
    // ... other cases
  }
};
```

---

## 3. Viewport Constraints

### 3.1 Minimum Supported Width

**Constant:** `MIN_SUPPORTED_WIDTH = 1024`  
**Location:** `src/core/viewport.ts:20`  
**Purpose:** Hard constraint - layouts are not optimized below this width

**Code Reference:**
```typescript
// viewport.ts:20
export const MIN_SUPPORTED_WIDTH = 1024;
```

### 3.2 Viewport Classes

Three viewport classes are defined:

| Class | Range | Threshold |
|-------|-------|-----------|
| `VIEWPORT_COMPACT` | 1024px - 1279px | `min: 1024, max: 1279` |
| `VIEWPORT_STANDARD` | 1280px - 1599px | `min: 1280, max: 1599` |
| `VIEWPORT_WIDE` | 1600px+ | `min: 1600, max: Infinity` |

**Calculation Logic:** `getViewportClass(width: number)` in `src/core/viewport.ts:37-48`

**Code Reference:**
```typescript
// viewport.ts:26-30
export const VIEWPORT_RANGES = {
  COMPACT: { min: 1024, max: 1279 },
  STANDARD: { min: 1280, max: 1599 },
  WIDE: { min: 1600, max: Infinity },
} as const;
```

**Fallback Behavior:** If width < 1024px, function returns `VIEWPORT_STANDARD` (fallback, not optimized)

### 3.3 Viewport Guard

**Component:** `ViewportGuard.tsx`  
**Behavior:**
- Monitors `window.innerWidth` on mount and resize
- Shows non-intrusive warning overlay when `width < MIN_SUPPORTED_WIDTH`
- Warning text: "Viewport below supported desktop range. This layout skeleton is optimized for ≥1024px."
- Logs console warning **once** when entering unsupported range
- Does NOT block rendering or modify layouts
- Position: Fixed, top-center (`top: 10px`, `left: 50%`, `transform: translateX(-50%)`)

**Code Reference:**
```tsx
// ViewportGuard.tsx:32-48
const checkViewport = () => {
  const width = window.innerWidth;
  const isBelowMinimum = width < MIN_SUPPORTED_WIDTH;

  if (isBelowMinimum && !hasWarnedRef.current) {
    console.warn(
      `Viewport width ${width}px is below minimum supported width (${MIN_SUPPORTED_WIDTH}px)...`
    );
    hasWarnedRef.current = true;
  }
  // ...
};
```

---

## 4. Spatial Contract

### 4.1 Contract Values by Viewport Class

**Location:** `src/core/spatialContract.ts`

| Viewport Class | `gutterX` | `gap` | `contentMax` |
|----------------|------------|-------|--------------|
| COMPACT | 16px | 12px | 960px |
| STANDARD | 24px | 16px | 1120px |
| WIDE | 40px | 20px | 1200px |

**Code Reference:**
```typescript
// spatialContract.ts:24-40
const SPATIAL_CONTRACT_COMPACT: SpatialContract = {
  gutterX: 16,
  gap: 12,
  contentMax: 960,
};

const SPATIAL_CONTRACT_STANDARD: SpatialContract = {
  gutterX: 24,
  gap: 16,
  contentMax: 1120,
};

const SPATIAL_CONTRACT_WIDE: SpatialContract = {
  gutterX: 40,
  gap: 20,
  contentMax: 1200,
};
```

### 4.2 Application Rules

**A. `gutterX` Application:**
- Applied globally in `VerticalNavShell` content wrapper
- Horizontal padding: `paddingLeft: ${gutterX}px`, `paddingRight: ${gutterX}px`
- **Code:** `VerticalNavShell.tsx:60-61`

**B. `gap` Application:**
- Applied between panels in multi-column layouts
- Used in: `TwoColumn`, `ThreeColumn`, `TwoColumnCanvas`
- CSS: `gap: ${gap}px` on flex container
- **Code:** `TwoColumn.tsx:23`, `ThreeColumn.tsx:23`, `TwoColumnCanvas.tsx:23`

**C. `contentMax` Application:**
- **ONLY** applied to content layouts (not canvas, not auth)
- Applied as inner "content rail" wrapper with `maxWidth: ${contentMax}px`, `margin: 0 auto`
- Applied in: `OneColumn`, `TwoColumn`, `ThreeColumn`
- **NOT** applied in: `OneColumnCanvas`, `TwoColumnCanvas`, `NoNavAuth`
- **Code:** `App.tsx:66` - `hasContentMax = !isCanvasLayout && !isAuthLayout`

**Code Reference:**
```tsx
// App.tsx:62-66
const spatialContract = getSpatialContract(viewportClass);
const isCanvasLayout = currentLayout === LAYOUT_ONE_COLUMN_CANVAS || currentLayout === LAYOUT_TWO_COLUMN_CANVAS;
const isAuthLayout = currentLayout === LAYOUT_NO_NAV_AUTH;
const hasContentMax = !isCanvasLayout && !isAuthLayout;
```

---

## 5. Overlay Tooling

### 5.1 BlueprintOverlay

**Location:** `src/inspector/BlueprintOverlay.tsx`  
**Purpose:** Engineer-style floor plan with rulers, guides, dimension callouts, and gutter shading

#### Keyboard Controls:
- **B**: Toggle BlueprintOverlay on/off
- **Shift + B**: Cycle display modes (BASIC → GUIDES → FULL → BASIC)

#### Display Modes:
1. **BASIC**: Only HUD chips (viewport, layout, spatial contract, constraints)
2. **GUIDES**: BASIC + gutter shading + guide lines + dimension callouts
3. **FULL**: GUIDES + rulers/ticks

**Default Mode:** When enabling (B key), defaults to GUIDES mode

#### Visual Elements:

**Rulers (FULL mode only):**
- Top ruler (x-axis): ticks every 50px, labels every 200px
- Left ruler (y-axis): ticks every 50px, labels every 200px
- Background: `rgba(20, 20, 20, 0.72)`
- **Code:** `BlueprintOverlay.tsx:186-250`

**Guide Lines (GUIDES/FULL modes):**
- Vertical dashed lines at key geometry positions:
  - `0` (viewport start)
  - `navWidth` (nav end)
  - `navWidth + gutterX` (content area start)
  - `railStartX` (if rail applies)
  - `railEndX` (if rail applies)
  - `viewportWidth - gutterX` (content area end)
  - `viewportWidth` (viewport end)
- **Code:** `BlueprintOverlay.tsx:102-116, 300-315`

**Dimension Callouts (GUIDES/FULL modes):**
- Nav width: "Nav 240" or "Nav 60"
- Gutter values: "Gutter {gutterX}"
- Available width: "Avail {availableWidth}px"
- Rail width: "Rail {railWidth}" (only if applies)
- Position: Row below top ruler (or top area if rulers hidden)
- **Code:** `BlueprintOverlay.tsx:320-396`

**Gutter Shading (GUIDES/FULL modes):**
- Light red tint overlay on left/right gutter regions
- Background: `rgba(255, 0, 0, 0.05)`
- **Code:** `BlueprintOverlay.tsx:317-340`

**HUD Chips (all modes):**
- Top-left: Viewport info (width × height, viewport class)
- Top-right: Layout info (layout type, nav state)
- Bottom-left: Spatial contract (gutterX, gap, contentMax, rail)
- Bottom-right: Constraints (MIN width, validity status)
- Bottom-center: Help/Legend ("B: Blueprint | Shift+B: Mode | X: Xray | L: Labels")
- **Code:** `BlueprintOverlay.tsx:400-465`

**Z-Index:** 10001 (overlay), 10002 (chips/rulers)

### 5.2 XrayOverlay

**Location:** `src/core/XrayOverlay.tsx`  
**Purpose:** Visualize spacing contracts (gutters, gaps, content rails) with translucent overlay boxes

#### Keyboard Controls:
- **X**: Toggle XrayOverlay visibility on/off
- **L**: Toggle labels on/off (when overlay is visible)

#### Visual Elements:

**Nav Width Indicator:**
- Translucent box showing nav width (240px expanded, 60px collapsed)
- Background: `rgba(255, 0, 0, 0.1)`, border: `2px dashed rgba(255, 0, 0, 0.5)`
- **Code:** `XrayOverlay.tsx:80-100`

**Gutter Indicators:**
- Left gutter: box at `navWidth` to `navWidth + gutterX`
- Right gutter: box at `viewportWidth - gutterX` to `viewportWidth`
- Background: `rgba(255, 165, 0, 0.1)`, border: `1px dashed rgba(255, 165, 0, 0.5)`
- **Code:** `XrayOverlay.tsx:102-150`

**Content Max Rail Indicator:**
- Only for content layouts (not canvas, not auth)
- Translucent box showing contentMax rail boundary
- Border: `2px dashed rgba(0, 255, 0, 0.5)`
- **Code:** `XrayOverlay.tsx:152-180`

**Gap Indicators:**
- For multi-column layouts (TwoColumn, ThreeColumn, TwoColumnCanvas)
- Translucent boxes showing gap regions between panels
- Background: `rgba(0, 255, 0, 0.1)`
- **Code:** `XrayOverlay.tsx:182-250`

**Help Text:**
- Bottom-right: "X-ray: ON/OFF (Press X) | Labels: ON/OFF (Press L)"
- **Code:** `XrayOverlay.tsx:252-270`

**Z-Index:** 9999

---

## 6. Nav Shell

### 6.1 Width Constants

**Location:** `src/shell/VerticalNavShell.tsx:19-20`

| State | Width | Constant |
|-------|-------|----------|
| Expanded | 240px | `NAV_WIDTH_EXPANDED = 240` |
| Collapsed | 60px | `NAV_WIDTH_COLLAPSED = 60` |

**Code Reference:**
```tsx
// VerticalNavShell.tsx:19-20
const NAV_WIDTH_EXPANDED = 240;
const NAV_WIDTH_COLLAPSED = 60;
```

### 6.2 Collapse Behavior

**Toggle Mechanism:**
- Click on nav box toggles collapse state
- State managed internally with `useState(false)`
- Callback `onNavCollapseChange` notifies parent (used by overlays)
- **Code:** `VerticalNavShell.tsx:33, 37-41`

**Content Width Adaptation:**
- Content wrapper uses `flex: 1` (takes remaining space)
- Nav width change automatically adjusts content area (flexbox handles it)
- Content wrapper has horizontal padding (`gutterX`) applied
- **Code:** `VerticalNavShell.tsx:55-65`

**Code Reference:**
```tsx
// VerticalNavShell.tsx:44-66
<div style={{ display: 'flex', width: '100vw', height: '100vh', overflow: 'hidden' }}>
  <div
    className="skeleton"
    style={{
      width: `${navWidth}px`,  // 240px or 60px
      flexShrink: 0,
      height: '100%',
      cursor: 'pointer',
    }}
    onClick={handleToggle}
  />
  <div
    style={{
      flex: 1,  // Takes remaining space
      height: '100%',
      overflow: 'auto',
      paddingLeft: `${gutterX}px`,
      paddingRight: `${gutterX}px`,
    }}
  >
    {children}
  </div>
</div>
```

### 6.3 Scroll Ownership

**Scroll Container:**
- Content wrapper has `overflow: 'auto'` (line 59)
- This is the **primary scroll container** for all layouts wrapped in `VerticalNavShell`
- Nav box itself does not scroll (fixed width, full height)

**Code Reference:**
```tsx
// VerticalNavShell.tsx:55-65
<div
  style={{
    flex: 1,
    height: '100%',
    overflow: 'auto',  // Primary scroll container
    paddingLeft: `${gutterX}px`,
    paddingRight: `${gutterX}px`,
  }}
>
  {children}
</div>
```

---

## 7. Key File References

### 7.1 Core Files

**`src/core/viewport.ts`**
- Lines 20: `MIN_SUPPORTED_WIDTH = 1024`
- Lines 22-24: Viewport class constants
- Lines 26-30: `VIEWPORT_RANGES` definitions
- Lines 37-48: `getViewportClass()` calculation logic

**`src/core/spatialContract.ts`**
- Lines 18-22: `SpatialContract` interface
- Lines 24-40: Contract constants per viewport class
- Lines 45-56: `getSpatialContract()` function

**`src/core/layoutTypes.ts`**
- Lines 13-18: Layout type constants
- Lines 20-26: `LayoutType` union type

### 7.2 Shell & Layouts

**`src/shell/VerticalNavShell.tsx`**
- Lines 19-20: Nav width constants
- Lines 33-41: Collapse state management
- Lines 44-66: Shell structure and scroll container

**`src/layouts/OneColumn.tsx`**
- Lines 20-34: Single column with contentMax rail

**`src/layouts/TwoColumn.tsx`**
- Lines 21-38: Two column with gap and contentMax rail

**`src/layouts/NoNavAuth.tsx`**
- Lines 18-38: Chromeless auth layout (no nav shell)

### 7.3 Overlays

**`src/inspector/BlueprintOverlay.tsx`**
- Lines 36: `BlueprintMode` type definition
- Lines 56-81: Keyboard event handlers (B, Shift+B)
- Lines 87-99: Geometry calculations
- Lines 102-116: Guide line positions
- Lines 133-138: Mode-based visibility logic
- Lines 400-465: HUD chips rendering

**`src/core/XrayOverlay.tsx`**
- Lines 46-58: Keyboard event handlers (X, L)
- Lines 64-68: Layout type detection
- Lines 80-270: Overlay box rendering

**`src/core/ViewportGuard.tsx`**
- Lines 32-54: Viewport monitoring and warning logic
- Lines 60-83: Warning overlay rendering

### 7.4 App Integration

**`src/App.tsx`**
- Lines 40-44: State management (layout, viewport, nav)
- Lines 46-60: Viewport class calculation on resize
- Lines 62-66: Spatial contract and layout type detection
- Lines 68-95: Layout rendering switch statement
- Lines 97-130: Component tree (guards, overlays, shell, layouts)

**`src/playground/LayoutSwitcher.tsx`**
- Lines 33-81: Dropdown selector with monospace styling
- Position: Center of screen (`top: 50%`, `left: 50%`, `transform: translate(-50%, -50%)`)

---

## 8. Styling

### 8.1 Skeleton CSS

**Location:** `src/styles/skeleton.css`

**Key Rules:**
- Global reset: `margin: 0`, `padding: 0`, `box-sizing: border-box`
- Body: `overflow: hidden`, `font-family: monospace`
- Skeleton class: `border: 2px dotted red` (red dotted borders only)

**Code Reference:**
```css
/* skeleton.css */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  padding: 0;
  margin: 0;
  overflow: hidden;
  font-family: monospace;
}

.skeleton {
  border: 2px dotted red;
  box-sizing: border-box;
}
```

### 8.2 Inline Styles

All layout components use inline styles (no external CSS classes beyond `.skeleton`). This maintains the "skeleton-only" discipline.

---

## 9. Summary

### 9.1 Architecture Principles

1. **Skeleton-Only Discipline:** Red dotted borders, no UI elements, no Wati styling
2. **Viewport Classes:** Three classes (COMPACT, STANDARD, WIDE) with strict thresholds
3. **Spatial Contract:** Centralized spacing system (gutterX, gap, contentMax) applied conditionally
4. **Content vs Canvas:** Content layouts use `contentMax` rail; canvas layouts stay fluid
5. **Overlay Tooling:** Non-intrusive inspection tools (Blueprint, X-ray) for developer handoff
6. **Scroll Ownership:** Single explicit scroll container in `VerticalNavShell` content wrapper

### 9.2 Key Constraints

- **Minimum Width:** 1024px (hard constraint, warning only)
- **Desktop + Tablet Landscape Only:** No mobile logic, no breakpoints below 1024px
- **No Production Code:** All files marked as POC, not production-ready
- **No Wati Dependencies:** Standalone project, no imports from main Wati codebase

### 9.3 Current State

- ✅ 6 layout archetypes implemented
- ✅ Viewport class system with 3 classes
- ✅ Spatial contract with viewport-based values
- ✅ Nav shell with collapse/expand
- ✅ BlueprintOverlay with 3 modes
- ✅ XrayOverlay with toggleable labels
- ✅ ViewportGuard with warning overlay
- ✅ Layout switcher (centered dropdown)

---

**End of Baseline Snapshot**
