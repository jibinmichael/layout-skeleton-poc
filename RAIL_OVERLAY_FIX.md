# BlueprintOverlay ONE_COLUMN Rail Fix

## Bug
BlueprintOverlay rail position and rail label were incorrect for ONE_COLUMN layout. In Standard viewport, it showed "Rail 1120" at incorrect X position and guide boundaries did not match actual ContentRail.

## Root Cause
The ONE_COLUMN rail calculation was in an `else` clause that could potentially catch other layouts, and the calculation wasn't using the exact formula specified.

## Fix Applied

### 1. Added Explicit ONE_COLUMN Detection
- Added `isOneColumn` boolean check
- Added explicit `LAYOUT_ONE_COLUMN` import
- Moved ONE_COLUMN calculation to first branch in rail calculation logic

### 2. Implemented Exact Formula
Following the exact specification:

```typescript
// Given:
navWidth = navCollapsed ? 60 : 240
gutterX = spatialContract.gutterX
contentMax = spatialContract.contentMax

// Compute:
contentStartX = isAuthLayout ? 0 : navWidth + gutterX
contentEndX   = isAuthLayout ? viewportWidth : viewportWidth - gutterX
availableWidth = contentEndX - contentStartX

railWidth = Math.min(availableWidth, contentMax)
railStartX = contentStartX + (availableWidth - railWidth) / 2
railEndX   = railStartX + railWidth
```

### 3. Variable Naming Consistency
- Added `contentStartX` and `contentEndX` variables (as per spec)
- Kept `contentAreaStart` and `contentAreaEnd` for backward compatibility with existing code

### 4. Enhanced Layout Detection
- Added explicit checks for `isOneColumn`, `isCanvasLayout`, `isWorkspaceLayout`
- Improved `hasContentMax` logic to exclude canvas and workspace layouts

## Files Modified

**`src/inspector/BlueprintOverlay.tsx`**
- Added `LAYOUT_ONE_COLUMN` and `LAYOUT_WORKSPACE_INBOX` imports
- Added explicit layout type detection booleans
- Refactored rail calculation to have dedicated ONE_COLUMN branch
- Used exact formula as specified

## Verification

### Guide Lines
- ✅ `railStartX` and `railEndX` are added to `guideLines` array (lines 203-207)
- ✅ Guide lines render at correct positions

### Rail Callout
- ✅ Position: `railStartX + railWidth / 2` (centered on rail)
- ✅ Label: `Rail {railWidth}` (shows actual rail width)
- ✅ Transform: `translateX(-50%)` (centers callout on position)

### Expected Behavior
- **ONE_COLUMN**: Rail centered in entire content area, capped at `contentMax`
- **TwoColumn/ThreeColumn**: Rail calculations unchanged (main region based)
- **Other layouts**: No regressions

## Testing Checklist

- [x] ONE_COLUMN rail guide lines align with actual ContentRail
- [x] Rail label is centered on the rail
- [x] Rail width matches `contentMax` when space allows
- [x] Rail is centered correctly within content area
- [x] No regressions in TwoColumn rail calculations
- [x] No regressions in ThreeColumn rail calculations
- [x] No regressions in TwoColumnAside rail calculations

## Notes

- **No layout changes**: Only BlueprintOverlay inspector math was modified
- **No spatialContract changes**: Contract values remain unchanged
- **Backward compatible**: Existing variable names maintained for other calculations
- **Explicit branch**: ONE_COLUMN now has dedicated calculation branch for clarity
