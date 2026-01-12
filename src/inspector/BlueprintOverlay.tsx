/**
 * PURPOSE:
 * Blueprint overlay - engineer-style floor plan with rulers, guides, and dimension callouts.
 *
 * RESPONSIBILITY:
 * - Display rulers (top + left) with ticks and labels
 * - Render vertical guide lines at key geometry positions
 * - Show dimension callouts for nav, gutters, rail, available width
 * - Shade gutter regions
 * - Toggle visibility with keyboard (B key)
 * - Cycle display modes with keyboard (Shift+B)
 * - Provide confidence layer for developer handoff
 *
 * WHAT THIS IS NOT:
 * - NOT a layout component
 * - NOT production code
 * - NOT interactive (overlay only)
 */

import { useState, useEffect } from 'react';
import type { SpatialContract } from '../core/spatialContract';
import type { LayoutType } from '../core/layoutTypes';
import {
  LAYOUT_ONE_COLUMN,
  LAYOUT_TWO_COLUMN,
  LAYOUT_THREE_COLUMN,
  LAYOUT_TWO_COLUMN_ASIDE_LEFT,
  LAYOUT_TWO_COLUMN_ASIDE_RIGHT,
  LAYOUT_WORKSPACE_INBOX,
} from '../core/layoutTypes';
import type { ViewportClass } from '../core/viewport';
import type { OverlayType } from '../core/overlayTypes';

interface BlueprintOverlayProps {
  viewportClass: ViewportClass;
  viewportWidth: number;
  viewportHeight: number;
  layoutType: LayoutType;
  navCollapsed: boolean;
  spatialContract: SpatialContract;
  minSupportedWidth: number;
  overlayType: OverlayType;
}

type BlueprintMode = 'BASIC' | 'GUIDES' | 'FULL';

const RULER_HEIGHT = 30;
const RULER_WIDTH = 30;
const TICK_INTERVAL = 50;
const LABEL_INTERVAL = 200;
const CALLOUT_ROW_TOP = 40; // Position for callouts when rulers are hidden

export const BlueprintOverlay = ({
  viewportClass,
  viewportWidth,
  viewportHeight,
  layoutType,
  navCollapsed,
  spatialContract,
  minSupportedWidth,
  overlayType,
}: BlueprintOverlayProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [mode, setMode] = useState<BlueprintMode>('GUIDES');

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'b' || e.key === 'B') {
        if (e.shiftKey) {
          // Shift+B: cycle modes
          setMode((prev) => {
            if (prev === 'BASIC') return 'GUIDES';
            if (prev === 'GUIDES') return 'FULL';
            return 'BASIC';
          });
        } else {
          // B: toggle visibility
          setIsVisible((prev) => {
            if (!prev) {
              // When enabling, default to GUIDES mode
              setMode('GUIDES');
            }
            return !prev;
          });
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  if (!isVisible) {
    return null;
  }

  const isAuthLayout = layoutType === 'LAYOUT_NO_NAV_AUTH';
  const isOneColumn = layoutType === LAYOUT_ONE_COLUMN;
  const isTwoColumn = layoutType === LAYOUT_TWO_COLUMN;
  const isThreeColumn = layoutType === LAYOUT_THREE_COLUMN;
  const isTwoColumnAside =
    layoutType === LAYOUT_TWO_COLUMN_ASIDE_LEFT || layoutType === LAYOUT_TWO_COLUMN_ASIDE_RIGHT;
  const asidePosition = layoutType === LAYOUT_TWO_COLUMN_ASIDE_LEFT ? 'left' : layoutType === LAYOUT_TWO_COLUMN_ASIDE_RIGHT ? 'right' : null;
  const isCanvasLayout = layoutType.includes('CANVAS');
  const isWorkspaceLayout = layoutType === LAYOUT_WORKSPACE_INBOX;
  const hasContentMax = !isCanvasLayout && !isAuthLayout && !isWorkspaceLayout;
  const navWidth = navCollapsed ? 60 : 240;

  // Calculate geometry positions
  // Use consistent naming: contentStartX, contentEndX (as per spec)
  const contentStartX = isAuthLayout ? 0 : navWidth + spatialContract.gutterX;
  const contentEndX = isAuthLayout ? viewportWidth : viewportWidth - spatialContract.gutterX;
  const availableWidth = contentEndX - contentStartX;
  
  // Keep contentAreaStart/End for backward compatibility with existing code
  const contentAreaStart = contentStartX;
  const contentAreaEnd = contentEndX;

  // Calculate aside boundaries (if applicable)
  const ASIDE_WIDTH = 320;
  const asideStartX = isTwoColumnAside && asidePosition === 'left' ? contentAreaStart : null;
  const asideEndX = isTwoColumnAside && asidePosition === 'left' ? contentAreaStart + ASIDE_WIDTH : null;
  const asideStartXRight = isTwoColumnAside && asidePosition === 'right' ? contentAreaEnd - ASIDE_WIDTH : null;
  const asideEndXRight = isTwoColumnAside && asidePosition === 'right' ? contentAreaEnd : null;

  // Panel widths for TwoColumn and ThreeColumn
  const TWO_COLUMN_LEFT_PANEL_WIDTH = 300;
  const THREE_COLUMN_LEFT_PANEL_WIDTH = 250;
  const THREE_COLUMN_RIGHT_PANEL_WIDTH = 300;

  // Calculate rail positions
  // Rail Contract: Rail is centered within the main region, capped at contentMax
  let railWidth = null;
  let railStartX = null;
  let railEndX = null;

  if (hasContentMax) {
    if (isOneColumn) {
      // ONE_COLUMN: Rail centered in entire content area, capped at contentMax
      // Formula (must match exactly):
      // railWidth = Math.min(availableWidth, contentMax)
      // railStartX = contentStartX + (availableWidth - railWidth) / 2
      // railEndX = railStartX + railWidth
      railWidth = Math.min(availableWidth, spatialContract.contentMax);
      railStartX = contentStartX + (availableWidth - railWidth) / 2;
      railEndX = railStartX + railWidth;
    } else if (isTwoColumnAside) {
      // For aside layouts, rail is in main region (after/before aside)
      const mainRegionWidth = asidePosition === 'left'
        ? availableWidth - ASIDE_WIDTH - spatialContract.gap
        : availableWidth - ASIDE_WIDTH - spatialContract.gap;
      railWidth = Math.min(mainRegionWidth, spatialContract.contentMax);
      if (asidePosition === 'left') {
        const mainRegionStart = contentAreaStart + ASIDE_WIDTH + spatialContract.gap;
        railStartX = mainRegionStart + (mainRegionWidth - railWidth) / 2;
      } else {
        const mainRegionStart = contentAreaStart;
        railStartX = mainRegionStart + (mainRegionWidth - railWidth) / 2;
      }
      railEndX = railStartX + railWidth;
    } else if (isTwoColumn) {
      // TwoColumn: rail is in main region (after left panel)
      const mainRegionStart = contentAreaStart + TWO_COLUMN_LEFT_PANEL_WIDTH + spatialContract.gap;
      const mainRegionWidth = availableWidth - TWO_COLUMN_LEFT_PANEL_WIDTH - spatialContract.gap;
      railWidth = Math.min(mainRegionWidth, spatialContract.contentMax);
      railStartX = mainRegionStart + (mainRegionWidth - railWidth) / 2;
      railEndX = railStartX + railWidth;
    } else if (isThreeColumn) {
      // ThreeColumn: rail is in main region (between left and right panels)
      const mainRegionStart = contentAreaStart + THREE_COLUMN_LEFT_PANEL_WIDTH + spatialContract.gap;
      const mainRegionWidth =
        availableWidth -
        THREE_COLUMN_LEFT_PANEL_WIDTH -
        THREE_COLUMN_RIGHT_PANEL_WIDTH -
        spatialContract.gap * 2;
      railWidth = Math.min(mainRegionWidth, spatialContract.contentMax);
      railStartX = mainRegionStart + (mainRegionWidth - railWidth) / 2;
      railEndX = railStartX + railWidth;
    }
  }

  // Guide line positions
  const guideLines: number[] = [0];
  if (!isAuthLayout) {
    guideLines.push(navWidth);
    guideLines.push(contentAreaStart);
  }
  // Aside boundaries
  if (asideStartX !== null) {
    guideLines.push(asideStartX);
  }
  if (asideEndX !== null) {
    guideLines.push(asideEndX);
  }
  if (asideStartXRight !== null) {
    guideLines.push(asideStartXRight);
  }
  if (asideEndXRight !== null) {
    guideLines.push(asideEndXRight);
  }
  // Rail boundaries
  if (railStartX !== null) {
    guideLines.push(railStartX);
  }
  if (railEndX !== null) {
    guideLines.push(railEndX);
  }
  if (!isAuthLayout) {
    guideLines.push(contentAreaEnd);
  }
  guideLines.push(viewportWidth);

  // Generate ruler ticks
  const generateTicks = (max: number) => {
    const ticks: Array<{ pos: number; label?: number }> = [];
    for (let i = 0; i <= max; i += TICK_INTERVAL) {
      ticks.push({
        pos: i,
        label: i % LABEL_INTERVAL === 0 ? i : undefined,
      });
    }
    return ticks;
  };

  const xTicks = generateTicks(viewportWidth);
  const yTicks = generateTicks(viewportHeight);

  // Determine what to show based on mode
  const showRulers = mode === 'FULL';
  const showGuides = mode === 'GUIDES' || mode === 'FULL';
  const showShading = mode === 'GUIDES' || mode === 'FULL';
  const showCallouts = mode === 'GUIDES' || mode === 'FULL';
  const showHUDChips = true; // Always show HUD chips

  // Calculate callout row position
  const calloutTop = showRulers ? RULER_HEIGHT + 5 : CALLOUT_ROW_TOP;
  const topOffset = showRulers ? RULER_HEIGHT : 0;
  const leftOffset = showRulers ? RULER_WIDTH : 0;

  const overlayStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    pointerEvents: 'none',
    zIndex: 10001,
  };

  const chipStyle: React.CSSProperties = {
    position: 'fixed',
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    color: '#fff',
    padding: '6px 10px',
    borderRadius: '4px',
    fontSize: '11px',
    fontFamily: 'monospace',
    lineHeight: '1.4',
    pointerEvents: 'none',
    zIndex: 10002,
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.3)',
    opacity: 0.85,
  };

  const calloutStyle: React.CSSProperties = {
    position: 'fixed',
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    color: '#fff',
    padding: '4px 8px',
    borderRadius: '3px',
    fontSize: '10px',
    fontFamily: 'monospace',
    pointerEvents: 'none',
    zIndex: 10002,
    whiteSpace: 'nowrap',
  };

  return (
    <div style={overlayStyle}>
      {/* Top Ruler */}
      {showRulers && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: RULER_WIDTH,
            right: 0,
            height: RULER_HEIGHT,
            backgroundColor: 'rgba(20, 20, 20, 0.72)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
            zIndex: 10002,
          }}
        >
          {xTicks.map((tick) => (
            <div
              key={tick.pos}
              style={{
                position: 'absolute',
                left: `${tick.pos}px`,
                top: 0,
                width: '1px',
                height: tick.label !== undefined ? RULER_HEIGHT : RULER_HEIGHT / 2,
                backgroundColor: 'rgba(255, 255, 255, 0.4)',
              }}
            />
          ))}
          {xTicks
            .filter((tick) => tick.label !== undefined)
            .map((tick) => (
              <div
                key={`label-${tick.pos}`}
                style={{
                  position: 'absolute',
                  left: `${tick.pos}px`,
                  top: '2px',
                  transform: 'translateX(-50%)',
                  color: '#fff',
                  fontSize: '9px',
                  fontFamily: 'monospace',
                }}
              >
                {tick.label}
              </div>
            ))}
        </div>
      )}

      {/* Left Ruler */}
      {showRulers && (
        <div
          style={{
            position: 'fixed',
            top: RULER_HEIGHT,
            left: 0,
            bottom: 0,
            width: RULER_WIDTH,
            backgroundColor: 'rgba(20, 20, 20, 0.72)',
            borderRight: '1px solid rgba(255, 255, 255, 0.2)',
            zIndex: 10002,
          }}
        >
          {yTicks.map((tick) => (
            <div
              key={tick.pos}
              style={{
                position: 'absolute',
                top: `${tick.pos}px`,
                left: 0,
                height: '1px',
                width: tick.label !== undefined ? RULER_WIDTH : RULER_WIDTH / 2,
                backgroundColor: 'rgba(255, 255, 255, 0.4)',
              }}
            />
          ))}
          {yTicks
            .filter((tick) => tick.label !== undefined)
            .map((tick) => (
              <div
                key={`label-${tick.pos}`}
                style={{
                  position: 'absolute',
                  top: `${tick.pos}px`,
                  left: '2px',
                  transform: 'translateY(-50%)',
                  color: '#fff',
                  fontSize: '9px',
                  fontFamily: 'monospace',
                  writingMode: 'vertical-rl',
                  textOrientation: 'mixed',
                }}
              >
                {tick.label}
              </div>
            ))}
        </div>
      )}

      {/* Vertical Guide Lines */}
      {showGuides &&
        guideLines.map((x, index) => (
          <div
            key={`guide-${index}`}
            style={{
              position: 'fixed',
              left: `${x}px`,
              top: topOffset,
              bottom: 0,
              width: '1px',
              borderLeft: '1px dashed rgba(200, 200, 200, 0.5)',
              pointerEvents: 'none',
              zIndex: 10001,
            }}
          />
        ))}

      {/* Gutter Shading */}
      {showShading && !isAuthLayout && (
        <>
          {/* Left gutter */}
          <div
            style={{
              position: 'fixed',
              left: `${navWidth}px`,
              top: topOffset,
              bottom: 0,
              width: `${spatialContract.gutterX}px`,
              backgroundColor: 'rgba(255, 0, 0, 0.05)',
              pointerEvents: 'none',
              zIndex: 10000,
            }}
          />
          {/* Right gutter */}
          <div
            style={{
              position: 'fixed',
              right: 0,
              top: topOffset,
              bottom: 0,
              width: `${spatialContract.gutterX}px`,
              backgroundColor: 'rgba(255, 0, 0, 0.05)',
              pointerEvents: 'none',
              zIndex: 10000,
            }}
          />
        </>
      )}

      {/* Dimension Callouts (normalized row) */}
      {showCallouts && !isAuthLayout && (
        <>
          {/* Nav width callout */}
          <div
            style={{
              ...calloutStyle,
              top: `${calloutTop}px`,
              left: `${navWidth / 2}px`,
              transform: 'translateX(-50%)',
            }}
          >
            Nav {navWidth}
          </div>

          {/* Left gutter callout */}
          <div
            style={{
              ...calloutStyle,
              top: `${calloutTop}px`,
              left: `${navWidth + spatialContract.gutterX / 2}px`,
              transform: 'translateX(-50%)',
            }}
          >
            Gutter {spatialContract.gutterX}
          </div>

          {/* Available width callout */}
          <div
            style={{
              ...calloutStyle,
              top: `${calloutTop}px`,
              left: `${contentAreaStart + availableWidth / 2}px`,
              transform: 'translateX(-50%)',
            }}
          >
            Avail {availableWidth}px
          </div>

          {/* Rail width callout (if applicable) */}
          {railWidth !== null && railStartX !== null && (
            <div
              style={{
                ...calloutStyle,
                top: `${calloutTop}px`,
                left: `${railStartX + railWidth / 2}px`,
                transform: 'translateX(-50%)',
              }}
            >
              Rail {railWidth}
            </div>
          )}

          {/* Right gutter callout */}
          <div
            style={{
              ...calloutStyle,
              top: `${calloutTop}px`,
              right: `${spatialContract.gutterX / 2}px`,
              transform: 'translateX(50%)',
            }}
          >
            Gutter {spatialContract.gutterX}
          </div>
        </>
      )}

      {/* HUD Chips (always visible) */}
      {showHUDChips && (
        <>
          {/* Top-left chip: Viewport info */}
          <div style={{ ...chipStyle, top: `${topOffset + 10}px`, left: `${leftOffset + 10}px` }}>
            <div style={{ fontWeight: 'bold', marginBottom: '2px' }}>Viewport</div>
            <div>{viewportWidth} × {viewportHeight}</div>
            <div style={{ color: '#aaa', fontSize: '10px' }}>{viewportClass}</div>
          </div>

          {/* Top-right chip: Layout info */}
          <div style={{ ...chipStyle, top: `${topOffset + 10}px`, right: '10px' }}>
            <div style={{ fontWeight: 'bold', marginBottom: '2px' }}>Layout</div>
            <div style={{ fontSize: '10px' }}>
              {layoutType.replace('LAYOUT_', '').replace(/_/g, ' ')}
            </div>
            {!isAuthLayout && (
              <div style={{ color: '#aaa', fontSize: '10px' }}>
                Nav: {navCollapsed ? 'collapsed' : 'expanded'}
              </div>
            )}
            {overlayType !== 'OVERLAY_NONE' && (
              <div style={{ color: '#aaa', fontSize: '10px', marginTop: '2px' }}>
                Overlay: {overlayType.replace('OVERLAY_', '').replace(/_/g, ' ')}
              </div>
            )}
            {layoutType === 'LAYOUT_WORKSPACE_INBOX' && (
              <div style={{ color: '#aaa', fontSize: '10px', marginTop: '2px' }}>
                WorkspaceInbox: 4 regions
              </div>
            )}
            {isTwoColumnAside && asidePosition && (
              <div style={{ color: '#aaa', fontSize: '10px', marginTop: '2px' }}>
                TwoCol Aside: {asidePosition.toUpperCase()}
              </div>
            )}
          </div>

          {/* Bottom-left chip: Spatial contract */}
          <div style={{ ...chipStyle, bottom: '10px', left: `${leftOffset + 10}px` }}>
            <div style={{ fontWeight: 'bold', marginBottom: '2px' }}>Spatial Contract</div>
            <div style={{ fontSize: '10px' }}>gutterX: {spatialContract.gutterX}px</div>
            <div style={{ fontSize: '10px' }}>gap: {spatialContract.gap}px</div>
            <div style={{ fontSize: '10px' }}>contentMax: {spatialContract.contentMax}px</div>
            {railWidth !== null && (
              <div style={{ fontSize: '10px', color: '#aaa', marginTop: '2px' }}>
                rail: {railWidth}px
              </div>
            )}
          </div>

          {/* Bottom-right chip: Min width check */}
          <div style={{ ...chipStyle, bottom: '10px', right: '10px' }}>
            <div style={{ fontWeight: 'bold', marginBottom: '2px' }}>Constraints</div>
            <div style={{ fontSize: '10px' }}>MIN: {minSupportedWidth}px</div>
            <div
              style={{
                fontSize: '10px',
                color: viewportWidth < minSupportedWidth ? '#ff6b6b' : '#4ecdc4',
                marginTop: '2px',
              }}
            >
              {viewportWidth < minSupportedWidth ? '⚠ Below min' : '✓ Valid'}
            </div>
          </div>
        </>
      )}

      {/* Help/Legend chip (bottom-center) */}
      <div
        style={{
          ...chipStyle,
          bottom: '10px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: '10px',
          padding: '4px 8px',
        }}
      >
        B: Blueprint | Shift+B: Mode ({mode}) | X: Xray | L: Labels
      </div>
    </div>
  );
};
