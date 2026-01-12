/**
 * PURPOSE:
 * Two-column canvas layout - left column + central canvas.
 * Renders inside VerticalNavShell, so structure is: [Nav] [Left Column] [Canvas]
 *
 * RESPONSIBILITY:
 * - Render left column and central canvas
 *
 * WHAT THIS IS NOT:
 * - NOT a real layout implementation
 * - NOT production code
 */

import React from 'react';
import '../styles/skeleton.css';
import type { CollapseStateValue } from '../core/collapseContract';
import { COLLAPSED_WIDTH } from '../core/collapseContract';

interface TwoColumnCanvasProps {
  gap?: number;
  canvasLeftBlockState?: CollapseStateValue;
}

const LEFT_BLOCK_WIDTH = 250;

export const TwoColumnCanvas: React.FC<TwoColumnCanvasProps> = ({
  gap = 0,
  canvasLeftBlockState = 'VISIBLE',
}) => {
  const leftBlockWidth = canvasLeftBlockState === 'COLLAPSED' ? COLLAPSED_WIDTH : LEFT_BLOCK_WIDTH;

  return (
    <div style={{ display: 'flex', width: '100%', height: '100%', minHeight: '100vh', gap: `${gap}px` }}>
      <div
        className="skeleton"
        style={{
          width: `${leftBlockWidth}px`,
          flexShrink: 0,
          height: '100%',
          minHeight: '100vh',
        }}
      />
      <div className="skeleton" style={{ flex: 1, height: '100%', minHeight: '100vh' }} />
    </div>
  );
};
