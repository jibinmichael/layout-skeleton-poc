/**
 * PURPOSE:
 * Three-region layout - left panel + main content + right panel.
 *
 * RESPONSIBILITY:
 * - Render three column regions
 *
 * WHAT THIS IS NOT:
 * - NOT a real layout implementation
 * - NOT production code
 */

import React from 'react';
import '../styles/skeleton.css';
import { ContentRail } from '../core/ContentRail';

interface ThreeColumnProps {
  gap?: number;
  contentMax?: number;
}

export const ThreeColumn: React.FC<ThreeColumnProps> = ({ gap = 0, contentMax }) => {
  return (
    <div style={{ display: 'flex', width: '100%', height: '100%', minHeight: '100vh', gap: `${gap}px` }}>
      <div className="skeleton" style={{ width: '250px', flexShrink: 0, height: '100%', minHeight: '100vh' }} />
      <div style={{ flex: 1, height: '100%', minHeight: '100vh' }}>
        <ContentRail contentMax={contentMax}>
          <div
            className="skeleton"
            style={{
              width: '100%',
              height: '100%',
              minHeight: '100vh',
            }}
          />
        </ContentRail>
      </div>
      <div className="skeleton" style={{ width: '300px', flexShrink: 0, height: '100%', minHeight: '100vh' }} />
    </div>
  );
};
