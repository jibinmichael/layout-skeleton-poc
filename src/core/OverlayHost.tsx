/**
 * PURPOSE:
 * Overlay host - renders modals and drawers above layouts.
 *
 * RESPONSIBILITY:
 * - Wrap rendered layout output
 * - Render overlays ABOVE the layout (position: fixed)
 * - Transparent backdrop with solid white overlay boxes
 * - pointer-events: none for overlay boxes (no UI)
 *
 * WHAT THIS IS NOT:
 * - NOT a layout component
 * - NOT production code
 * - NOT interactive (skeleton only)
 */

import React from 'react';
import type { OverlayType } from './overlayTypes';

interface OverlayHostProps {
  children: React.ReactNode;
  overlayType: OverlayType;
  onClose: () => void;
}

const MODAL_SM = { width: 520, height: 360 };
const MODAL_MD = { width: 720, height: 520 };
const MODAL_LG = { width: 960, height: 650 };
const DRAWER_MD = { width: 420 };
const DRAWER_LG = { width: 560 };

export const OverlayHost: React.FC<OverlayHostProps> = ({ children, overlayType, onClose }) => {
  const renderOverlay = () => {
    if (overlayType === 'OVERLAY_NONE') {
      return null;
    }

    // Modal overlays
    if (overlayType.startsWith('OVERLAY_MODAL_')) {
      let modalSize = MODAL_MD;
      if (overlayType === 'OVERLAY_MODAL_SM') modalSize = MODAL_SM;
      if (overlayType === 'OVERLAY_MODAL_LG') modalSize = MODAL_LG;

      return (
        <>
          {/* Backdrop - clickable to close */}
          <div
            onClick={onClose}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              backgroundColor: 'rgba(0, 0, 0, 0.3)',
              zIndex: 9998,
              cursor: 'pointer',
            }}
          />
          {/* Modal box - solid white background */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'fixed',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: `${modalSize.width}px`,
              height: `${modalSize.height}px`,
              maxWidth: 'calc(100vw - 48px)',
              maxHeight: 'calc(100vh - 48px)',
              backgroundColor: '#ffffff',
              zIndex: 9999,
              pointerEvents: 'auto',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
            }}
          >
            {/* Close button */}
            <div
              onClick={onClose}
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                width: '24px',
                height: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                fontSize: '18px',
                color: '#666',
                fontFamily: 'monospace',
                lineHeight: '1',
                userSelect: 'none',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#000';
                e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#666';
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              ×
            </div>
          </div>
        </>
      );
    }

    // Drawer overlays
    if (overlayType.startsWith('OVERLAY_DRAWER_')) {
      const drawerWidth = overlayType === 'OVERLAY_DRAWER_MD' ? DRAWER_MD.width : DRAWER_LG.width;

      return (
        <>
          {/* Backdrop - clickable to close */}
          <div
            onClick={onClose}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              backgroundColor: 'rgba(0, 0, 0, 0.3)',
              zIndex: 9998,
              cursor: 'pointer',
            }}
          />
          {/* Drawer box - solid white background */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              width: `${drawerWidth}px`,
              height: '100vh',
              backgroundColor: '#ffffff',
              zIndex: 9999,
              pointerEvents: 'auto',
              boxShadow: '-2px 0 8px rgba(0, 0, 0, 0.15)',
            }}
          >
            {/* Close button */}
            <div
              onClick={onClose}
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                width: '24px',
                height: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                fontSize: '18px',
                color: '#666',
                fontFamily: 'monospace',
                lineHeight: '1',
                userSelect: 'none',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#000';
                e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#666';
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              ×
            </div>
          </div>
        </>
      );
    }

    return null;
  };

  return (
    <>
      {children}
      {renderOverlay()}
    </>
  );
};
