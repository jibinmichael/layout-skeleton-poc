# Rail Contract Implementation Summary

## Overview
Implemented a strict **Rail Contract** to ensure consistent content rail behavior across content archetypes (OneColumn, TwoColumn, ThreeColumn). The rail contract ensures rails are centered consistently within their main region and capped at `contentMax` width.

## Problem Identified
Spatial alignment audit found inconsistency: rail centering/alignment differed between archetypes. The issue was that BlueprintOverlay was calculating rail positions incorrectly for TwoColumn and ThreeColumn layouts.

## Solution

### 1. ContentRail Component (`src/core/ContentRail.tsx`)
**Already existed and was correct** - verified and enhanced with documentation.

**Rail Contract Rules:**
- When `contentMax` is provided and parent width > `contentMax`:
  - Rail width = `contentMax`
  - Rail is centered using `margin: 0 auto`
- When `contentMax` is provided and parent width ≤ `contentMax`:
  - Rail width = parent width (100%)
  - No centering needed (fills available space)
- When `contentMax` is not provided:
  - No rail constraint, children render as-is

**Implementation:**
```tsx
<div
  style={{
    width: '100%',
    maxWidth: `${contentMax}px`,
    margin: '0 auto',
    height: '100%',
  }}
>
  {children}
</div>
```

### 2. Layout Components
**All already using ContentRail correctly:**
- ✅ `OneColumn.tsx`: ContentRail wraps main skeleton
- ✅ `TwoColumn.tsx`: ContentRail wraps main region skeleton (after left panel)
- ✅ `ThreeColumn.tsx`: ContentRail wraps main region skeleton (between left and right panels)

### 3. BlueprintOverlay Fix (`src/inspector/BlueprintOverlay.tsx`)
**Updated rail position calculations** to correctly handle all content layouts:

#### Before (Incorrect):
- Treated TwoColumn and ThreeColumn as "standard content layouts"
- Calculated rail as if centered in entire available width
- Did not account for left/right panel widths

#### After (Correct):
- **OneColumn**: Rail centered in entire available width
- **TwoColumn**: Rail centered in main region (after 300px left panel + gap)
- **ThreeColumn**: Rail centered in main region (between 250px left panel and 300px right panel + gaps)
- **TwoColumnAside**: Already correct (rail in main region after/before aside)

**Key Changes:**
1. Added layout type detection for `LAYOUT_TWO_COLUMN` and `LAYOUT_THREE_COLUMN`
2. Defined panel width constants:
   - `TWO_COLUMN_LEFT_PANEL_WIDTH = 300`
   - `THREE_COLUMN_LEFT_PANEL_WIDTH = 250`
   - `THREE_COLUMN_RIGHT_PANEL_WIDTH = 300`
3. Calculate main region width by subtracting panel widths and gaps
4. Center rail within main region, not entire available width

**Calculation Logic:**
```typescript
// TwoColumn
const mainRegionStart = contentAreaStart + TWO_COLUMN_LEFT_PANEL_WIDTH + spatialContract.gap;
const mainRegionWidth = availableWidth - TWO_COLUMN_LEFT_PANEL_WIDTH - spatialContract.gap;
railWidth = Math.min(mainRegionWidth, spatialContract.contentMax);
railStartX = mainRegionStart + (mainRegionWidth - railWidth) / 2;

// ThreeColumn
const mainRegionStart = contentAreaStart + THREE_COLUMN_LEFT_PANEL_WIDTH + spatialContract.gap;
const mainRegionWidth = availableWidth - THREE_COLUMN_LEFT_PANEL_WIDTH - THREE_COLUMN_RIGHT_PANEL_WIDTH - spatialContract.gap * 2;
railWidth = Math.min(mainRegionWidth, spatialContract.contentMax);
railStartX = mainRegionStart + (mainRegionWidth - railWidth) / 2;
```

## Files Modified

1. **Enhanced:**
   - `src/core/ContentRail.tsx` - Added contract documentation

2. **Fixed:**
   - `src/inspector/BlueprintOverlay.tsx` - Corrected rail position calculations for TwoColumn and ThreeColumn

3. **Verified (No Changes Needed):**
   - `src/layouts/OneColumn.tsx` - Already using ContentRail correctly
   - `src/layouts/TwoColumn.tsx` - Already using ContentRail correctly
   - `src/layouts/ThreeColumn.tsx` - Already using ContentRail correctly

## Behavior Summary

### OneColumn
- Rail centered in entire available width (viewport - nav - gutters)
- Capped at `contentMax` when space allows

### TwoColumn
- Rail centered in main region (after 300px left panel + gap)
- Capped at `contentMax` when main region width > `contentMax`
- Never fills full main width when space allows

### ThreeColumn
- Rail centered in main region (between 250px left panel and 300px right panel + gaps)
- Capped at `contentMax` when main region width > `contentMax`
- Never fills full main width when space allows

### Consistency
All three layouts now follow the same rail contract:
- Rail is always centered within its parent container (main region)
- Rail width is capped at `contentMax` when space allows
- BlueprintOverlay visualization matches actual rendered positions

## Testing Checklist

- [x] ContentRail component applies `maxWidth` and `margin: 0 auto` correctly
- [x] OneColumn rail centered in available width
- [x] TwoColumn rail centered in main region (after left panel)
- [x] ThreeColumn rail centered in main region (between panels)
- [x] BlueprintOverlay shows correct rail positions for all layouts
- [x] Rail width reflects actual capped width in BlueprintOverlay
- [x] Rails never fill full main width when space allows (capped at contentMax)

## Notes

- **No layout changes**: Layout components were already correct
- **BlueprintOverlay fix**: Only visualization was incorrect, not actual rendering
- **Consistent contract**: All content layouts now follow the same rail centering rules
- **Canvas layouts unaffected**: As specified, canvas layouts and WorkspaceInbox were not modified
