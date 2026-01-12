# Spatial Alignment Consistency Audit

**Generated:** Read-only audit of endpoint alignment across layout archetypes  
**Purpose:** Determine if endpoint differences are intentional (contract-driven) or inconsistent implementation  
**Status:** Facts only, no recommendations

---

## Reference Viewport Widths

- **COMPACT:** 1024px
- **STANDARD:** 1440px
- **WIDE:** 1920px

## Constants

**Nav Shell:**
- Expanded: 240px
- Collapsed: 60px
- (Audit assumes expanded state for consistency)

**Spatial Contract Values:**

| Viewport | gutterX | gap | contentMax |
|----------|---------|-----|------------|
| COMPACT | 16px | 12px | 960px |
| STANDARD | 24px | 16px | 1120px |
| WIDE | 40px | 20px | 1200px |

**Layout-Specific Widths:**
- TwoColumn leftPanel: 300px
- ThreeColumn leftPanel: 250px, rightPanel: 300px
- TwoColumnCanvas leftColumn: 250px
- WorkspaceInbox (DEFAULT): leftRail=300px, inspector=340px, notes=360px

---

## Endpoint Definitions

For each archetype, endpoints are:
- `viewportStartX`: 0
- `navEndX`: 240px (if nav layout)
- `contentStartX`: navEndX + gutterX (if nav layout)
- `contentEndX`: viewportWidth - gutterX (if nav layout)
- `railStartX`: contentStartX + (availableWidth - railWidth) / 2 (if content rail applies)
- `railEndX`: railStartX + railWidth (if content rail applies)
- Panel boundaries: leftPanelEndX, rightPanelStartX, etc.

---

## COMPACT Viewport (1024px)

### Spatial Contract
- gutterX: 16px
- gap: 12px
- contentMax: 960px

### Endpoint Calculations

#### OneColumn
- viewportStartX: 0
- navEndX: 240
- contentStartX: 240 + 16 = 256
- contentEndX: 1024 - 16 = 1008
- availableWidth: 1008 - 256 = 752
- railWidth: min(752, 960) = 752
- railStartX: 256 + (752 - 752) / 2 = 256
- railEndX: 256 + 752 = 1008

#### TwoColumn
- viewportStartX: 0
- navEndX: 240
- contentStartX: 240 + 16 = 256
- contentEndX: 1024 - 16 = 1008
- availableWidth: 1008 - 256 = 752
- leftPanelEndX: 256 + 300 = 556
- gapAfterLeftPanel: 556 + 12 = 568
- mainContentStartX: 568
- mainContentEndX: 1008
- mainAvailableWidth: 1008 - 568 = 440
- railWidth: min(440, 960) = 440
- railStartX: 568 + (440 - 440) / 2 = 568
- railEndX: 568 + 440 = 1008

#### ThreeColumn
- viewportStartX: 0
- navEndX: 240
- contentStartX: 240 + 16 = 256
- contentEndX: 1024 - 16 = 1008
- availableWidth: 1008 - 256 = 752
- leftPanelEndX: 256 + 250 = 506
- gapAfterLeftPanel: 506 + 12 = 518
- mainContentStartX: 518
- rightPanelStartX: 1008 - 300 = 708
- gapBeforeRightPanel: 708 - 12 = 696
- mainContentEndX: 696
- mainAvailableWidth: 696 - 518 = 178
- railWidth: min(178, 960) = 178
- railStartX: 518 + (178 - 178) / 2 = 518
- railEndX: 518 + 178 = 696

#### OneColumnCanvas
- viewportStartX: 0
- navEndX: 240
- contentStartX: 240 + 16 = 256
- contentEndX: 1024 - 16 = 1008
- availableWidth: 1008 - 256 = 752
- **No rail** (canvas is fluid)

#### TwoColumnCanvas
- viewportStartX: 0
- navEndX: 240
- contentStartX: 240 + 16 = 256
- contentEndX: 1024 - 16 = 1008
- availableWidth: 1008 - 256 = 752
- leftColumnEndX: 256 + 250 = 506
- gapAfterLeftColumn: 506 + 12 = 518
- canvasStartX: 518
- canvasEndX: 1008
- **No rail** (canvas is fluid)

#### WorkspaceInbox (DEFAULT, no notes)
- viewportStartX: 0
- navEndX: 240
- contentStartX: 240 + 16 = 256
- contentEndX: 1024 - 16 = 1008
- availableWidth: 1008 - 256 = 752
- leftRailEndX: 256 + 300 = 556
- gapAfterLeftRail: 556 + 12 = 568
- mainPaneStartX: 568
- inspectorStartX: 1008 - 340 = 668
- gapBeforeInspector: 668 - 12 = 656
- mainPaneEndX: 656
- mainPaneWidth: 656 - 568 = 88
- **No rail** (workspace uses fixed regions)

### COMPACT Endpoint Comparison Table

| Endpoint | OneColumn | TwoColumn | ThreeColumn | OneColumnCanvas | TwoColumnCanvas | WorkspaceInbox |
|----------|-----------|-----------|-------------|-----------------|-----------------|----------------|
| viewportStartX | 0 | 0 | 0 | 0 | 0 | 0 |
| navEndX | 240 | 240 | 240 | 240 | 240 | 240 |
| contentStartX | 256 | 256 | 256 | 256 | 256 | 256 |
| contentEndX | 1008 | 1008 | 1008 | 1008 | 1008 | 1008 |
| railStartX | 256 | 568 | 518 | N/A | N/A | N/A |
| railEndX | 1008 | 1008 | 696 | N/A | N/A | N/A |

**Observations:**
- ✅ `contentStartX` and `contentEndX` are **ALIGNED** across all nav layouts (256, 1008)
- ✅ `navEndX` is **ALIGNED** (240)
- ⚠️ `railStartX` differs: OneColumn (256), TwoColumn (568), ThreeColumn (518) - **EXPECTED** (different panel structures)
- ⚠️ `railEndX` differs: OneColumn (1008), TwoColumn (1008), ThreeColumn (696) - **EXPECTED** (ThreeColumn constrained by right panel)

---

## STANDARD Viewport (1440px)

### Spatial Contract
- gutterX: 24px
- gap: 16px
- contentMax: 1120px

### Endpoint Calculations

#### OneColumn
- viewportStartX: 0
- navEndX: 240
- contentStartX: 240 + 24 = 264
- contentEndX: 1440 - 24 = 1416
- availableWidth: 1416 - 264 = 1152
- railWidth: min(1152, 1120) = 1120
- railStartX: 264 + (1152 - 1120) / 2 = 264 + 16 = 280
- railEndX: 280 + 1120 = 1400

#### TwoColumn
- viewportStartX: 0
- navEndX: 240
- contentStartX: 240 + 24 = 264
- contentEndX: 1440 - 24 = 1416
- availableWidth: 1416 - 264 = 1152
- leftPanelEndX: 264 + 300 = 564
- gapAfterLeftPanel: 564 + 16 = 580
- mainContentStartX: 580
- mainContentEndX: 1416
- mainAvailableWidth: 1416 - 580 = 836
- railWidth: min(836, 1120) = 836
- railStartX: 580 + (836 - 836) / 2 = 580
- railEndX: 580 + 836 = 1416

#### ThreeColumn
- viewportStartX: 0
- navEndX: 240
- contentStartX: 240 + 24 = 264
- contentEndX: 1440 - 24 = 1416
- availableWidth: 1416 - 264 = 1152
- leftPanelEndX: 264 + 250 = 514
- gapAfterLeftPanel: 514 + 16 = 530
- mainContentStartX: 530
- rightPanelStartX: 1416 - 300 = 1116
- gapBeforeRightPanel: 1116 - 16 = 1100
- mainContentEndX: 1100
- mainAvailableWidth: 1100 - 530 = 570
- railWidth: min(570, 1120) = 570
- railStartX: 530 + (570 - 570) / 2 = 530
- railEndX: 530 + 570 = 1100

#### OneColumnCanvas
- viewportStartX: 0
- navEndX: 240
- contentStartX: 240 + 24 = 264
- contentEndX: 1440 - 24 = 1416
- availableWidth: 1416 - 264 = 1152
- **No rail** (canvas is fluid)

#### TwoColumnCanvas
- viewportStartX: 0
- navEndX: 240
- contentStartX: 240 + 24 = 264
- contentEndX: 1440 - 24 = 1416
- availableWidth: 1416 - 264 = 1152
- leftColumnEndX: 264 + 250 = 514
- gapAfterLeftColumn: 514 + 16 = 530
- canvasStartX: 530
- canvasEndX: 1416
- **No rail** (canvas is fluid)

#### WorkspaceInbox (DEFAULT, no notes)
- viewportStartX: 0
- navEndX: 240
- contentStartX: 240 + 24 = 264
- contentEndX: 1440 - 24 = 1416
- availableWidth: 1416 - 264 = 1152
- leftRailEndX: 264 + 300 = 564
- gapAfterLeftRail: 564 + 16 = 580
- mainPaneStartX: 580
- inspectorStartX: 1416 - 340 = 1076
- gapBeforeInspector: 1076 - 16 = 1060
- mainPaneEndX: 1060
- mainPaneWidth: 1060 - 580 = 480
- **No rail** (workspace uses fixed regions)

### STANDARD Endpoint Comparison Table

| Endpoint | OneColumn | TwoColumn | ThreeColumn | OneColumnCanvas | TwoColumnCanvas | WorkspaceInbox |
|----------|-----------|-----------|-------------|-----------------|-----------------|----------------|
| viewportStartX | 0 | 0 | 0 | 0 | 0 | 0 |
| navEndX | 240 | 240 | 240 | 240 | 240 | 240 |
| contentStartX | 264 | 264 | 264 | 264 | 264 | 264 |
| contentEndX | 1416 | 1416 | 1416 | 1416 | 1416 | 1416 |
| railStartX | 280 | 580 | 530 | N/A | N/A | N/A |
| railEndX | 1400 | 1416 | 1100 | N/A | N/A | N/A |

**Observations:**
- ✅ `contentStartX` and `contentEndX` are **ALIGNED** across all nav layouts (264, 1416)
- ✅ `navEndX` is **ALIGNED** (240)
- ⚠️ `railStartX` differs: OneColumn (280), TwoColumn (580), ThreeColumn (530) - **EXPECTED** (different panel structures)
- ⚠️ `railEndX` differs: OneColumn (1400), TwoColumn (1416), ThreeColumn (1100) - **EXPECTED** (OneColumn centered, others constrained)

---

## WIDE Viewport (1920px)

### Spatial Contract
- gutterX: 40px
- gap: 20px
- contentMax: 1200px

### Endpoint Calculations

#### OneColumn
- viewportStartX: 0
- navEndX: 240
- contentStartX: 240 + 40 = 280
- contentEndX: 1920 - 40 = 1880
- availableWidth: 1880 - 280 = 1600
- railWidth: min(1600, 1200) = 1200
- railStartX: 280 + (1600 - 1200) / 2 = 280 + 200 = 480
- railEndX: 480 + 1200 = 1680

#### TwoColumn
- viewportStartX: 0
- navEndX: 240
- contentStartX: 240 + 40 = 280
- contentEndX: 1920 - 40 = 1880
- availableWidth: 1880 - 280 = 1600
- leftPanelEndX: 280 + 300 = 580
- gapAfterLeftPanel: 580 + 20 = 600
- mainContentStartX: 600
- mainContentEndX: 1880
- mainAvailableWidth: 1880 - 600 = 1280
- railWidth: min(1280, 1200) = 1200
- railStartX: 600 + (1280 - 1200) / 2 = 600 + 40 = 640
- railEndX: 640 + 1200 = 1840

#### ThreeColumn
- viewportStartX: 0
- navEndX: 240
- contentStartX: 240 + 40 = 280
- contentEndX: 1920 - 40 = 1880
- availableWidth: 1880 - 280 = 1600
- leftPanelEndX: 280 + 250 = 530
- gapAfterLeftPanel: 530 + 20 = 550
- mainContentStartX: 550
- rightPanelStartX: 1880 - 300 = 1580
- gapBeforeRightPanel: 1580 - 20 = 1560
- mainContentEndX: 1560
- mainAvailableWidth: 1560 - 550 = 1010
- railWidth: min(1010, 1200) = 1010
- railStartX: 550 + (1010 - 1010) / 2 = 550
- railEndX: 550 + 1010 = 1560

#### OneColumnCanvas
- viewportStartX: 0
- navEndX: 240
- contentStartX: 240 + 40 = 280
- contentEndX: 1920 - 40 = 1880
- availableWidth: 1880 - 280 = 1600
- **No rail** (canvas is fluid)

#### TwoColumnCanvas
- viewportStartX: 0
- navEndX: 240
- contentStartX: 240 + 40 = 280
- contentEndX: 1920 - 40 = 1880
- availableWidth: 1880 - 280 = 1600
- leftColumnEndX: 280 + 250 = 530
- gapAfterLeftColumn: 530 + 20 = 550
- canvasStartX: 550
- canvasEndX: 1880
- **No rail** (canvas is fluid)

#### WorkspaceInbox (DEFAULT, no notes)
- viewportStartX: 0
- navEndX: 240
- contentStartX: 240 + 40 = 280
- contentEndX: 1920 - 40 = 1880
- availableWidth: 1880 - 280 = 1600
- leftRailEndX: 280 + 300 = 580
- gapAfterLeftRail: 580 + 20 = 600
- mainPaneStartX: 600
- inspectorStartX: 1880 - 340 = 1540
- gapBeforeInspector: 1540 - 20 = 1520
- mainPaneEndX: 1520
- mainPaneWidth: 1520 - 600 = 920
- **No rail** (workspace uses fixed regions)

### WIDE Endpoint Comparison Table

| Endpoint | OneColumn | TwoColumn | ThreeColumn | OneColumnCanvas | TwoColumnCanvas | WorkspaceInbox |
|----------|-----------|-----------|-------------|-----------------|-----------------|----------------|
| viewportStartX | 0 | 0 | 0 | 0 | 0 | 0 |
| navEndX | 240 | 240 | 240 | 240 | 240 | 240 |
| contentStartX | 280 | 280 | 280 | 280 | 280 | 280 |
| contentEndX | 1880 | 1880 | 1880 | 1880 | 1880 | 1880 |
| railStartX | 480 | 640 | 550 | N/A | N/A | N/A |
| railEndX | 1680 | 1840 | 1560 | N/A | N/A | N/A |

**Observations:**
- ✅ `contentStartX` and `contentEndX` are **ALIGNED** across all nav layouts (280, 1880)
- ✅ `navEndX` is **ALIGNED** (240)
- ⚠️ `railStartX` differs: OneColumn (480), TwoColumn (640), ThreeColumn (550) - **EXPECTED** (different panel structures)
- ⚠️ `railEndX` differs: OneColumn (1680), TwoColumn (1840), ThreeColumn (1560) - **EXPECTED** (OneColumn centered, others constrained)

---

## Cross-Viewport Analysis

### contentStartX Consistency

| Viewport | Value | Status |
|----------|-------|--------|
| COMPACT | 256px | ✅ Consistent |
| STANDARD | 264px | ✅ Consistent |
| WIDE | 280px | ✅ Consistent |

**Finding:** `contentStartX` is **ALIGNED** across all archetypes within each viewport class. Formula: `navEndX (240) + gutterX` is applied consistently.

**Evidence:** `VerticalNavShell.tsx:60` applies `paddingLeft: ${gutterX}px` uniformly.

### contentEndX Consistency

| Viewport | Value | Status |
|----------|-------|--------|
| COMPACT | 1008px | ✅ Consistent |
| STANDARD | 1416px | ✅ Consistent |
| WIDE | 1880px | ✅ Consistent |

**Finding:** `contentEndX` is **ALIGNED** across all archetypes within each viewport class. Formula: `viewportWidth - gutterX` is applied consistently.

**Evidence:** `VerticalNavShell.tsx:61` applies `paddingRight: ${gutterX}px` uniformly.

### Rail Centering Behavior

**OneColumn:**
- COMPACT: railStartX = contentStartX (no centering, rail fills available width)
- STANDARD: railStartX = contentStartX + 16px (centered)
- WIDE: railStartX = contentStartX + 200px (centered)

**TwoColumn:**
- COMPACT: railStartX = mainContentStartX (no centering, rail fills main area)
- STANDARD: railStartX = mainContentStartX (no centering, rail fills main area)
- WIDE: railStartX = mainContentStartX + 40px (centered)

**ThreeColumn:**
- COMPACT: railStartX = mainContentStartX (no centering, rail fills main area)
- STANDARD: railStartX = mainContentStartX (no centering, rail fills main area)
- WIDE: railStartX = mainContentStartX (no centering, rail fills main area)

**Finding:** Rail centering is **INCONSISTENT**:
- OneColumn centers rail when availableWidth > contentMax
- TwoColumn centers rail only at WIDE viewport
- ThreeColumn never centers rail (always fills available main width)

**Evidence:** `OneColumn.tsx:29-30` uses `margin: 0 auto` which centers when contentMax < availableWidth. `TwoColumn.tsx:31-32` and `ThreeColumn.tsx:31-32` use same pattern but main area width varies.

**Categorization:** **UNEXPECTED** - Rail centering logic differs between archetypes without clear contract.

---

## Expected vs Unexpected Differences

### ✅ EXPECTED Differences

1. **Canvas layouts have no rail**
   - OneColumnCanvas, TwoColumnCanvas intentionally fluid
   - Evidence: `OneColumnCanvas.tsx:18`, `TwoColumnCanvas.tsx:25`

2. **WorkspaceInbox has no rail**
   - Uses fixed-width regions, not content rail
   - Evidence: `WorkspaceInbox.tsx:52-60` (mainPane is flex: 1, no contentMax)

3. **Multi-column layouts have different rail positions**
   - TwoColumn rail starts after left panel
   - ThreeColumn rail constrained by right panel
   - Evidence: Panel widths differ (TwoColumn: 300px, ThreeColumn: 250px left, 300px right)

4. **Rail width varies by available space**
   - Rail width = min(availableWidth, contentMax)
   - Different archetypes have different available widths due to panels

### ⚠️ UNEXPECTED Differences

1. **Rail centering inconsistency**
   - OneColumn: Centers rail when availableWidth > contentMax
   - TwoColumn: Centers rail only at WIDE viewport
   - ThreeColumn: Never centers rail
   - **Impact:** Rail alignment differs between archetypes at same viewport
   - **Evidence:** All use `margin: 0 auto` but main container widths differ

2. **Gap application consistency**
   - All multi-column layouts use `gap` from spatialContract
   - WorkspaceInbox uses `gap` consistently
   - **Status:** ✅ Consistent (no issue found)

3. **Panel width hard-coding**
   - TwoColumn leftPanel: 300px (hard-coded)
   - ThreeColumn leftPanel: 250px, rightPanel: 300px (hard-coded)
   - TwoColumnCanvas leftColumn: 250px (hard-coded)
   - WorkspaceInbox: Uses preset system (not hard-coded)
   - **Impact:** Panel widths don't respond to viewport class
   - **Evidence:** `TwoColumn.tsx:24`, `ThreeColumn.tsx:24,36`, `TwoColumnCanvas.tsx:24`

---

## Summary

### Alignment Status

| Endpoint | Status | Notes |
|----------|--------|-------|
| viewportStartX | ✅ Aligned | Always 0 |
| navEndX | ✅ Aligned | Always 240 (expanded) |
| contentStartX | ✅ Aligned | navEndX + gutterX (consistent) |
| contentEndX | ✅ Aligned | viewportWidth - gutterX (consistent) |
| railStartX | ⚠️ Varies | Expected (different structures) but centering logic inconsistent |
| railEndX | ⚠️ Varies | Expected (different constraints) |

### Key Findings

1. **Core boundaries are aligned:** `contentStartX` and `contentEndX` are consistent across all nav layouts at each viewport class.

2. **Rail centering is inconsistent:** OneColumn centers when space allows, TwoColumn only at WIDE, ThreeColumn never. This creates visual misalignment of content rails.

3. **Panel widths are static:** Multi-column layouts use fixed pixel widths that don't adapt to viewport class, unlike WorkspaceInbox which uses preset system.

4. **Spatial contract is applied consistently:** `gutterX` and `gap` values are applied uniformly across archetypes.

### Evidence References

- **Spatial Contract:** `src/core/spatialContract.ts:24-40`
- **Nav Shell:** `src/shell/VerticalNavShell.tsx:60-61`
- **OneColumn Rail:** `src/layouts/OneColumn.tsx:29-30`
- **TwoColumn Rail:** `src/layouts/TwoColumn.tsx:31-32`
- **ThreeColumn Rail:** `src/layouts/ThreeColumn.tsx:31-32`
- **Blueprint Calculation:** `src/inspector/BlueprintOverlay.tsx:99-106`

---

**End of Audit**
