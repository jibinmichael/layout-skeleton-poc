# Collapse Contract Implementation Summary

## Overview
Implemented a centralized **Collapse Contract** system for the Layout Skeleton POC. This contract controls visibility states (VISIBLE, COLLAPSED, HIDDEN) for specific layout regions based on viewport class and layout type.

## What Was Implemented

### 1. Core Collapse Contract (`src/core/collapseContract.ts`)
- **Purpose**: Single source of truth for collapse/visibility rules
- **Key Exports**:
  - `getCollapseState(viewportClass, layoutType)`: Returns collapse state object
  - `CollapseState` interface: Defines state structure
  - `COLLAPSED_WIDTH = 72`: Constant for collapsed region width
- **State Types**:
  - `CollapseStateValue`: `'VISIBLE' | 'COLLAPSED' | 'HIDDEN'`
  - `WorkspaceCollapseState`: Object with `leftRail`, `rightInspector`, `rightNotes`

### 2. Deterministic Collapse Rules

#### A) TwoColumnAsideLeft
- **COMPACT**: `aside = COLLAPSED` (72px width)
- **STANDARD/WIDE**: `aside = VISIBLE` (320px width)

#### B) TwoColumnAsideRight
- **COMPACT**: `aside = HIDDEN` (not rendered)
- **STANDARD/WIDE**: `aside = VISIBLE` (320px width)

#### C) Canvas Layouts (OneColumnCanvas, TwoColumnCanvas)
- **COMPACT**: `canvasLeftBlock = COLLAPSED` (72px width)
- **STANDARD/WIDE**: `canvasLeftBlock = VISIBLE` (250px width)

#### D) WorkspaceInbox (4 regions)
- **COMPACT**:
  - `leftRail = COLLAPSED` (72px)
  - `rightInspector = HIDDEN` (not rendered)
  - `rightNotes = HIDDEN` (not rendered)
- **STANDARD**:
  - `leftRail = VISIBLE` (300px)
  - `rightInspector = VISIBLE` (340px)
  - `rightNotes = HIDDEN` (not rendered)
- **WIDE**:
  - `leftRail = VISIBLE` (300px)
  - `rightInspector = VISIBLE` (340px)
  - `rightNotes = VISIBLE` (360px)

#### E) Other Layouts
- No collapse behavior applied (OneColumn, TwoColumn, ThreeColumn, NoNavAuth)

### 3. Layout Component Updates

#### `TwoColumnAside.tsx`
- Added `asideState?: CollapseStateValue` prop
- **HIDDEN**: Region not rendered, only main region shown
- **COLLAPSED**: Region rendered at 72px width
- **VISIBLE**: Region rendered at 320px width (default)

#### `TwoColumnCanvas.tsx`
- Added `canvasLeftBlockState?: CollapseStateValue` prop
- **COLLAPSED**: Left block at 72px width
- **VISIBLE**: Left block at 250px width (default)

#### `WorkspaceInbox.tsx`
- Added `workspaceState?: WorkspaceCollapseState` prop
- Each region (leftRail, rightInspector, rightNotes) respects its state:
  - **HIDDEN**: Region not rendered
  - **COLLAPSED**: Region at 72px width
  - **VISIBLE**: Region at full width (300px, 340px, 360px)

#### Wrapper Components
- `TwoColumnAsideLeft.tsx`: Passes through `asideState` prop
- `TwoColumnAsideRight.tsx`: Passes through `asideState` prop

### 4. UI Controls

#### `LayoutSwitcher.tsx`
- Added **"Auto Collapse"** checkbox toggle
- Positioned below layout/overlay dropdowns
- Styled with monospace font, consistent with existing UI
- When **OFF**: Baseline rendering (no collapse applied)
- When **ON**: Collapse rules applied based on viewport class

### 5. App Integration (`App.tsx`)
- Added `autoCollapse` state (default: `false`)
- Calls `getCollapseState(viewportClass, currentLayout)` when auto collapse is enabled
- Passes collapse states to affected layouts:
  - `TwoColumnAsideLeft/Right`: `asideState={collapseState.aside}`
  - `TwoColumnCanvas`: `canvasLeftBlockState={collapseState.canvasLeftBlock}`
  - `WorkspaceInbox`: `workspaceState={collapseState.workspace}`
- Both `LayoutSwitcher` instances (auth and nav layouts) receive auto collapse props

## Files Modified

1. **New Files**:
   - `src/core/collapseContract.ts`

2. **Modified Files**:
   - `src/layouts/TwoColumnAside.tsx`
   - `src/layouts/TwoColumnAsideLeft.tsx`
   - `src/layouts/TwoColumnAsideRight.tsx`
   - `src/layouts/TwoColumnCanvas.tsx`
   - `src/layouts/WorkspaceInbox.tsx`
   - `src/playground/LayoutSwitcher.tsx`
   - `src/App.tsx`

## Behavior Summary

### When Auto Collapse is OFF
- All layouts render at baseline (full widths)
- No collapse behavior applied
- All regions visible at their default widths

### When Auto Collapse is ON
- Collapse rules apply based on current viewport class
- Resize window to see behavior change:
  - **< 1280px (COMPACT)**: Collapse rules for COMPACT apply
  - **1280-1599px (STANDARD)**: Collapse rules for STANDARD apply
  - **≥ 1600px (WIDE)**: Collapse rules for WIDE apply

### Visual Indicators
- **COLLAPSED**: Region renders at 72px width (red dotted border)
- **HIDDEN**: Region not rendered (completely removed from DOM)
- **VISIBLE**: Region at full width (red dotted border)

## Testing Checklist

- [x] Auto Collapse toggle appears in UI
- [x] TwoColumnAsideLeft collapses aside in COMPACT viewport
- [x] TwoColumnAsideRight hides aside in COMPACT viewport
- [x] TwoColumnCanvas collapses left block in COMPACT viewport
- [x] WorkspaceInbox respects all region states per viewport class
- [x] Other layouts unaffected by collapse rules
- [x] Resize window updates collapse states dynamically
- [x] Toggle OFF returns to baseline rendering

## Notes

- **No resizing logic**: This is visibility-only contract. No drag-resize or interactive collapse.
- **No drawers/modals**: Overlay system remains separate.
- **Deterministic**: Rules are viewport-class based, not pixel-perfect breakpoints.
- **Isolated**: Only affects specified layouts (TwoColumnAside, Canvas, WorkspaceInbox).

## Next Steps (Future)

- Step 3: Add interactive collapse/expand controls
- Step 4: Add drawer/modal collapse behaviors
- Step 5: Add animation/transitions for state changes
