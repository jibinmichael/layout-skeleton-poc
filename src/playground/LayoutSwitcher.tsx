/**
 * PURPOSE:
 * Layout switcher control - styled select dropdown.
 *
 * RESPONSIBILITY:
 * - Allow switching between layout types
 * - Styled with monospace font, positioned at bottom-right
 *
 * WHAT THIS IS NOT:
 * - NOT production code
 */

import React from 'react';
import {
  LAYOUT_ONE_COLUMN,
  LAYOUT_TWO_COLUMN,
  LAYOUT_TWO_COLUMN_ASIDE_LEFT,
  LAYOUT_TWO_COLUMN_ASIDE_RIGHT,
  LAYOUT_THREE_COLUMN,
  LAYOUT_ONE_COLUMN_CANVAS,
  LAYOUT_TWO_COLUMN_CANVAS,
  LAYOUT_NO_NAV_AUTH,
  LAYOUT_WORKSPACE_INBOX,
  type LayoutType,
} from '../core/layoutTypes';
import {
  OVERLAY_NONE,
  OVERLAY_MODAL_SM,
  OVERLAY_MODAL_MD,
  OVERLAY_MODAL_LG,
  OVERLAY_DRAWER_MD,
  OVERLAY_DRAWER_LG,
  type OverlayType,
} from '../core/overlayTypes';

interface LayoutSwitcherProps {
  currentLayout: LayoutType;
  onLayoutChange: (layout: LayoutType) => void;
  currentOverlay: OverlayType;
  onOverlayChange: (overlay: OverlayType) => void;
  autoCollapse: boolean;
  onAutoCollapseChange: (enabled: boolean) => void;
}

const selectStyle: React.CSSProperties = {
  fontFamily: 'monospace',
  fontSize: '13px',
  padding: '8px 16px',
  paddingRight: '32px',
  backgroundColor: 'rgba(0, 0, 0, 0.85)',
  color: '#fff',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  borderRadius: '6px',
  cursor: 'pointer',
  outline: 'none',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
  appearance: 'none',
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23fff' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 12px center',
  backgroundSize: '12px',
  marginRight: '8px',
};

export const LayoutSwitcher: React.FC<LayoutSwitcherProps> = ({
  currentLayout,
  onLayoutChange,
  currentOverlay,
  onOverlayChange,
  autoCollapse,
  onAutoCollapseChange,
}) => {
  return (
    <div
      style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        alignItems: 'center',
      }}
    >
      <div style={{ display: 'flex', gap: '8px' }}>
      <select
        value={currentLayout}
        onChange={(e) => onLayoutChange(e.target.value as LayoutType)}
        style={selectStyle}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.85)';
          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
        }}
      >
        <option value={LAYOUT_ONE_COLUMN}>One Column</option>
        <option value={LAYOUT_TWO_COLUMN}>Two Column</option>
        <option value={LAYOUT_TWO_COLUMN_ASIDE_LEFT}>Two Column Aside Left</option>
        <option value={LAYOUT_TWO_COLUMN_ASIDE_RIGHT}>Two Column Aside Right</option>
        <option value={LAYOUT_THREE_COLUMN}>Three Column</option>
        <option value={LAYOUT_ONE_COLUMN_CANVAS}>One Column Canvas</option>
        <option value={LAYOUT_TWO_COLUMN_CANVAS}>Two Column Canvas</option>
        <option value={LAYOUT_WORKSPACE_INBOX}>Workspace Inbox</option>
        <option value={LAYOUT_NO_NAV_AUTH}>No Nav Auth</option>
      </select>
      <select
        value={currentOverlay}
        onChange={(e) => onOverlayChange(e.target.value as OverlayType)}
        style={{ ...selectStyle, marginRight: '0' }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.85)';
          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
        }}
      >
        <option value={OVERLAY_NONE}>No Overlay</option>
        <option value={OVERLAY_MODAL_SM}>Modal Small</option>
        <option value={OVERLAY_MODAL_MD}>Modal Medium</option>
        <option value={OVERLAY_MODAL_LG}>Modal Large</option>
        <option value={OVERLAY_DRAWER_MD}>Drawer Medium</option>
        <option value={OVERLAY_DRAWER_LG}>Drawer Large</option>
      </select>
      </div>
      <label
        style={{
          fontFamily: 'monospace',
          fontSize: '13px',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          cursor: 'pointer',
          backgroundColor: 'rgba(0, 0, 0, 0.85)',
          padding: '8px 12px',
          borderRadius: '6px',
        }}
      >
        <input
          type="checkbox"
          checked={autoCollapse}
          onChange={(e) => onAutoCollapseChange(e.target.checked)}
          style={{
            cursor: 'pointer',
            width: '16px',
            height: '16px',
          }}
        />
        Auto Collapse
      </label>
    </div>
  );
};
