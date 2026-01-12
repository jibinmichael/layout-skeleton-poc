/**
 * PURPOSE:
 * X-ray overlay to visualize spacing contracts (gutters, gaps, content rails).
 *
 * RESPONSIBILITY:
 * - Render translucent overlay boxes showing spatial measurements
 * - Toggle visibility with keyboard (X key)
 * - Toggle labels with keyboard (L key)
 * - Must not affect layout (fixed position, pointer-events: none)
 *
 * WHAT THIS IS NOT:
 * - NOT a layout component
 * - NOT production code
 * - NOT interactive (overlay only)
 */

import { useState, useEffect } from 'react';
import type { SpatialContract } from './spatialContract';
import {
  LAYOUT_TWO_COLUMN,
  LAYOUT_THREE_COLUMN,
  LAYOUT_ONE_COLUMN_CANVAS,
  LAYOUT_TWO_COLUMN_CANVAS,
  LAYOUT_NO_NAV_AUTH,
  type LayoutType,
} from './layoutTypes';

const NAV_WIDTH_EXPANDED = 240;
const NAV_WIDTH_COLLAPSED = 60;

interface XrayOverlayProps {
  viewportClass: string;
  layoutType: LayoutType;
  spatialContract: SpatialContract;
  navCollapsed: boolean;
}

export const XrayOverlay = ({
  layoutType,
  spatialContract,
  navCollapsed,
}: XrayOverlayProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showLabels, setShowLabels] = useState(false);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'x' || e.key === 'X') {
        setIsVisible((prev) => !prev);
      }
      if (e.key === 'l' || e.key === 'L') {
        setShowLabels((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  if (!isVisible) {
    return null;
  }

  const navWidth = navCollapsed ? NAV_WIDTH_COLLAPSED : NAV_WIDTH_EXPANDED;
  const isAuthLayout = layoutType === LAYOUT_NO_NAV_AUTH;
  const isCanvasLayout =
    layoutType === LAYOUT_ONE_COLUMN_CANVAS || layoutType === LAYOUT_TWO_COLUMN_CANVAS;
  const hasContentMax = !isCanvasLayout && !isAuthLayout;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    >
      {/* Nav width indicator */}
      {!isAuthLayout && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: `${navWidth}px`,
            height: '100%',
            backgroundColor: 'rgba(255, 0, 0, 0.1)',
            borderRight: '2px dashed rgba(255, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {showLabels && (
            <span style={{ color: 'rgba(255, 0, 0, 0.8)', fontSize: '12px', fontWeight: 'bold' }}>
              Nav: {navWidth}px
            </span>
          )}
        </div>
      )}

      {/* Gutter indicators */}
      {!isAuthLayout && (
        <>
          {/* Left gutter */}
          <div
            style={{
              position: 'absolute',
              left: `${navWidth}px`,
              top: 0,
              width: `${spatialContract.gutterX}px`,
              height: '100%',
              backgroundColor: 'rgba(255, 165, 0, 0.1)',
              borderRight: '1px dashed rgba(255, 165, 0, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {showLabels && (
              <span
                style={{ color: 'rgba(255, 165, 0, 0.8)', fontSize: '10px', writingMode: 'vertical-rl' }}
              >
                Gutter: {spatialContract.gutterX}px
              </span>
            )}
          </div>

          {/* Right gutter */}
          <div
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              width: `${spatialContract.gutterX}px`,
              height: '100%',
              backgroundColor: 'rgba(255, 165, 0, 0.1)',
              borderLeft: '1px dashed rgba(255, 165, 0, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {showLabels && (
              <span
                style={{ color: 'rgba(255, 165, 0, 0.8)', fontSize: '10px', writingMode: 'vertical-rl' }}
              >
                Gutter: {spatialContract.gutterX}px
              </span>
            )}
          </div>
        </>
      )}

      {/* Content max rail indicator (only for content layouts) */}
      {hasContentMax && (
        <div
          style={{
            position: 'absolute',
            left: `${navWidth + spatialContract.gutterX}px`,
            top: 0,
            width: `${spatialContract.contentMax}px`,
            height: '100%',
            borderLeft: '2px dashed rgba(0, 255, 0, 0.5)',
            borderRight: '2px dashed rgba(0, 255, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          {showLabels && (
            <div
              style={{
                position: 'absolute',
                top: '20px',
                left: '50%',
                transform: 'translateX(-50%)',
                color: 'rgba(0, 255, 0, 0.8)',
                fontSize: '12px',
                fontWeight: 'bold',
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                padding: '4px 8px',
                borderRadius: '4px',
              }}
            >
              Content Max: {spatialContract.contentMax}px
            </div>
          )}
        </div>
      )}

      {/* Gap indicators for multi-column layouts */}
      {!isAuthLayout && (
        <>
          {/* TwoColumn gap (after 300px left panel) */}
          {layoutType === LAYOUT_TWO_COLUMN && (
            <div
              style={{
                position: 'absolute',
                left: `${navWidth + spatialContract.gutterX + 300}px`,
                top: 0,
                width: `${spatialContract.gap}px`,
                height: '100%',
                backgroundColor: 'rgba(0, 0, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {showLabels && (
                <span
                  style={{ color: 'rgba(0, 0, 255, 0.8)', fontSize: '10px', writingMode: 'vertical-rl' }}
                >
                  Gap: {spatialContract.gap}px
                </span>
              )}
            </div>
          )}

          {/* ThreeColumn gaps (after 250px left, before 300px right) */}
          {layoutType === LAYOUT_THREE_COLUMN && (
            <>
              <div
                style={{
                  position: 'absolute',
                  left: `${navWidth + spatialContract.gutterX + 250}px`,
                  top: 0,
                  width: `${spatialContract.gap}px`,
                  height: '100%',
                  backgroundColor: 'rgba(0, 0, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {showLabels && (
                  <span
                    style={{ color: 'rgba(0, 0, 255, 0.8)', fontSize: '10px', writingMode: 'vertical-rl' }}
                  >
                    Gap: {spatialContract.gap}px
                  </span>
                )}
              </div>
              <div
                style={{
                  position: 'absolute',
                  right: `${spatialContract.gutterX + 300}px`,
                  top: 0,
                  width: `${spatialContract.gap}px`,
                  height: '100%',
                  backgroundColor: 'rgba(0, 0, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {showLabels && (
                  <span
                    style={{ color: 'rgba(0, 0, 255, 0.8)', fontSize: '10px', writingMode: 'vertical-rl' }}
                  >
                    Gap: {spatialContract.gap}px
                  </span>
                )}
              </div>
            </>
          )}

          {/* TwoColumnCanvas gap (after 250px left column) */}
          {layoutType === LAYOUT_TWO_COLUMN_CANVAS && (
            <div
              style={{
                position: 'absolute',
                left: `${navWidth + spatialContract.gutterX + 250}px`,
                top: 0,
                width: `${spatialContract.gap}px`,
                height: '100%',
                backgroundColor: 'rgba(0, 0, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {showLabels && (
                <span
                  style={{ color: 'rgba(0, 0, 255, 0.8)', fontSize: '10px', writingMode: 'vertical-rl' }}
                >
                  Gap: {spatialContract.gap}px
                </span>
              )}
            </div>
          )}
        </>
      )}

      {/* Help text */}
      <div
        style={{
          position: 'absolute',
          bottom: '20px',
          right: '20px',
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          color: '#fff',
          padding: '8px 12px',
          borderRadius: '4px',
          fontSize: '11px',
          fontFamily: 'monospace',
        }}
      >
        X-ray: {isVisible ? 'ON' : 'OFF'} (Press X) | Labels: {showLabels ? 'ON' : 'OFF'} (Press L)
      </div>
    </div>
  );
};
