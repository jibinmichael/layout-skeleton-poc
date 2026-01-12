# Overlay Layer Contract - Usage Guidelines

## Overview

The overlay system allows you to simulate modals and drawers above any layout archetype. This is skeleton-only visualization - no UI, no interactions.

## How to Use

### 1. Layout & Overlay Selection

**Location:** Center of screen (two dropdowns side-by-side)

- **Left Dropdown:** Select layout archetype (One Column, Two Column, etc.)
- **Right Dropdown:** Select overlay type (No Overlay, Modal Small, Modal Medium, etc.)

### 2. Available Overlays

#### Modals (Centered)
- **Modal Small:** 520px × 360px
- **Modal Medium:** 720px × 520px
- **Modal Large:** 960px × 650px

**Behavior:**
- Centered on viewport (not on content rail)
- Safe margins: max 48px from viewport edges
- Subtle dark backdrop (10% opacity)

#### Drawers (Right Side)
- **Drawer Medium:** 420px width, full height
- **Drawer Large:** 560px width, full height

**Behavior:**
- Anchored to right edge of viewport
- Full viewport height (100vh)
- Subtle dark backdrop (10% opacity)

### 3. Overlay Visualization

- **Red dotted borders:** Standard skeleton styling
- **Backdrop:** Light dark overlay (rgba(0, 0, 0, 0.1))
- **Pointer events:** None (overlays don't block interaction)
- **Z-index:** 9998 (backdrop), 9999 (overlay box)

### 4. Blueprint Integration

When BlueprintOverlay is enabled (press **B**):
- Top-right chip shows current overlay type
- Overlay dimensions visible in layout inspection

### 5. Testing Across Archetypes

Overlays work with **all** layout archetypes:
- ✅ One Column
- ✅ Two Column
- ✅ Three Column
- ✅ One Column Canvas
- ✅ Two Column Canvas
- ✅ No Nav Auth

### 6. Keyboard Shortcuts

- **B:** Toggle BlueprintOverlay (shows overlay info)
- **Shift+B:** Cycle Blueprint modes
- **X:** Toggle XrayOverlay
- **L:** Toggle Xray labels

## Architecture Notes

- **OverlayHost** wraps layout output (doesn't modify layouts)
- Overlays render above layouts using `position: fixed`
- No layout archetype code was modified
- Overlays are isolated and removable

## File Structure

```
src/core/
  ├── overlayTypes.ts      # Overlay type definitions
  └── OverlayHost.tsx      # Overlay rendering wrapper
```

---

**Note:** This is skeleton-only visualization. No production UI or interactions.
