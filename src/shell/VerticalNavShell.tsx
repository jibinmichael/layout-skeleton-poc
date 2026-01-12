/**
 * PURPOSE:
 * Vertical navigation shell - structural container only.
 *
 * RESPONSIBILITY:
 * - Provide fixed-width left nav box
 * - Handle collapse/expand state
 * - Provide main content area
 *
 * WHAT THIS IS NOT:
 * - NOT a navigation component
 * - NOT production code
 * - NOT responsive (desktop + tablet landscape only)
 */

import React, { useState } from 'react';
import '../styles/skeleton.css';

const NAV_WIDTH_EXPANDED = 240;
const NAV_WIDTH_COLLAPSED = 60;

interface VerticalNavShellProps {
  children: React.ReactNode;
  gutterX: number;
  onNavCollapseChange?: (collapsed: boolean) => void;
}

export const VerticalNavShell: React.FC<VerticalNavShellProps> = ({
  children,
  gutterX,
  onNavCollapseChange,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const navWidth = isCollapsed ? NAV_WIDTH_COLLAPSED : NAV_WIDTH_EXPANDED;

  const handleToggle = () => {
    const newState = !isCollapsed;
    setIsCollapsed(newState);
    onNavCollapseChange?.(newState);
  };

  return (
    <div style={{ display: 'flex', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <div
        className="skeleton"
        style={{
          width: `${navWidth}px`,
          flexShrink: 0,
          height: '100%',
          cursor: 'pointer',
        }}
        onClick={handleToggle}
      />
      <div
        style={{
          flex: 1,
          height: '100%',
          overflow: 'auto',
          paddingLeft: `${gutterX}px`,
          paddingRight: `${gutterX}px`,
        }}
      >
        {children}
      </div>
    </div>
  );
};
