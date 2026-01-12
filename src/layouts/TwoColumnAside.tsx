/**
 * PURPOSE:
 * Two-column layout with aside panel (left or right).
 *
 * RESPONSIBILITY:
 * - Render aside region and main content region
 * - Aside is fixed width, main is fluid with content rail
 *
 * WHAT THIS IS NOT:
 * - NOT a real layout implementation
 * - NOT production code
 * - NOT responsive (desktop + tablet landscape only)
 */

import React from 'react';
import '../styles/skeleton.css';
import { ContentRail } from '../core/ContentRail';
import type { CollapseStateValue } from '../core/collapseContract';
import { COLLAPSED_WIDTH } from '../core/collapseContract';

interface TwoColumnAsideProps {
  asidePosition: 'left' | 'right';
  gap?: number;
  contentMax?: number;
  asideState?: CollapseStateValue;
}

const ASIDE_WIDTH = 320;
const ASIDE_MIN_WIDTH = 280;
const ASIDE_MAX_WIDTH = 360;
const MAIN_MIN_WIDTH = 560;

export const TwoColumnAside: React.FC<TwoColumnAsideProps> = ({
  asidePosition,
  gap = 0,
  contentMax,
  asideState = 'VISIBLE',
}) => {
  // Don't render aside if HIDDEN
  if (asideState === 'HIDDEN') {
    return (
      <div
        style={{
          display: 'flex',
          width: '100%',
          height: '100%',
          minHeight: '100vh',
          gap: `${gap}px`,
        }}
      >
        <div
          style={{
            flex: 1,
            minWidth: `${MAIN_MIN_WIDTH}px`,
            height: '100%',
            minHeight: '100vh',
          }}
        >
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
      </div>
    );
  }

  const asideWidth = asideState === 'COLLAPSED' ? COLLAPSED_WIDTH : ASIDE_WIDTH;

  const asideRegion = (
    <div
      className="skeleton"
      style={{
        width: `${asideWidth}px`,
        minWidth: asideState === 'COLLAPSED' ? `${COLLAPSED_WIDTH}px` : `${ASIDE_MIN_WIDTH}px`,
        maxWidth: asideState === 'COLLAPSED' ? `${COLLAPSED_WIDTH}px` : `${ASIDE_MAX_WIDTH}px`,
        flexShrink: 0,
        height: '100%',
        minHeight: '100vh',
      }}
    />
  );

  const mainRegion = (
    <div
      style={{
        flex: 1,
        minWidth: `${MAIN_MIN_WIDTH}px`,
        height: '100%',
        minHeight: '100vh',
      }}
    >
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

  return (
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        minHeight: '100vh',
        gap: `${gap}px`,
      }}
    >
      {asidePosition === 'left' ? (
        <>
          {asideRegion}
          {mainRegion}
        </>
      ) : (
        <>
          {mainRegion}
          {asideRegion}
        </>
      )}
    </div>
  );
};
