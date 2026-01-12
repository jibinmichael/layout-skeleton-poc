/**
 * PURPOSE:
 * Content rail wrapper - ensures consistent rail centering and width capping.
 *
 * RESPONSIBILITY:
 * - Apply contentMax constraint when space allows
 * - Center rail when availableWidth > contentMax
 * - Ensure rail width is capped at contentMax
 * - Consistent behavior across OneColumn, TwoColumn, ThreeColumn
 *
 * WHAT THIS IS NOT:
 * - NOT a layout component
 * - NOT production code
 * - NOT responsive (desktop + tablet landscape only)
 */

import React from 'react';
import '../styles/skeleton.css';

interface ContentRailProps {
  children: React.ReactNode;
  contentMax?: number;
}

/**
 * ContentRail Contract:
 * - When contentMax is provided and parent width > contentMax:
 *   - Rail width = contentMax
 *   - Rail is centered (margin: 0 auto)
 * - When contentMax is provided and parent width <= contentMax:
 *   - Rail width = parent width (100%)
 *   - No centering needed (fills available space)
 * - When contentMax is not provided:
 *   - No rail constraint, children render as-is
 */
export const ContentRail: React.FC<ContentRailProps> = ({ children, contentMax }) => {
  if (!contentMax) {
    // No rail constraint - render children as-is
    return <>{children}</>;
  }

  return (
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
  );
};
