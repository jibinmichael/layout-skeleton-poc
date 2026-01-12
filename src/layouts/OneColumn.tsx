/**
 * PURPOSE:
 * Single content layout - one full-width region.
 *
 * RESPONSIBILITY:
 * - Render single content area with contentMax rail
 *
 * WHAT THIS IS NOT:
 * - NOT a real layout implementation
 * - NOT production code
 */

import React from 'react';
import '../styles/skeleton.css';
import { ContentRail } from '../core/ContentRail';

interface OneColumnProps {
  contentMax?: number;
}

export const OneColumn: React.FC<OneColumnProps> = ({ contentMax }) => {
  return (
    <div style={{ width: '100%', height: '100%', minHeight: '100vh' }}>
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
  );
};
