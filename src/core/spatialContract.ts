/**
 * PURPOSE:
 * Spatial contract definitions - gutters, gaps, and content max-width by viewport class.
 *
 * RESPONSIBILITY:
 * - Provide spacing constants (gutterX, gap) for layout structure
 * - Provide content max-width constraints for readable measure
 * - Return contract values based on viewport class
 *
 * WHAT THIS IS NOT:
 * - NOT responsive breakpoints
 * - NOT design tokens
 * - NOT production spacing system
 */

import { VIEWPORT_COMPACT, VIEWPORT_STANDARD, VIEWPORT_WIDE, type ViewportClass } from './viewport';

export interface SpatialContract {
  gutterX: number; // Horizontal padding/gutter on content wrapper
  gap: number; // Gap between regions/panels
  contentMax: number; // Max-width for content rail (readable measure)
}

const SPATIAL_CONTRACT_COMPACT: SpatialContract = {
  gutterX: 16,
  gap: 12,
  contentMax: 960,
};

const SPATIAL_CONTRACT_STANDARD: SpatialContract = {
  gutterX: 24,
  gap: 16,
  contentMax: 1120,
};

const SPATIAL_CONTRACT_WIDE: SpatialContract = {
  gutterX: 40,
  gap: 20,
  contentMax: 1200,
};

/**
 * Get spatial contract values for a given viewport class.
 */
export const getSpatialContract = (viewportClass: ViewportClass): SpatialContract => {
  switch (viewportClass) {
    case VIEWPORT_COMPACT:
      return SPATIAL_CONTRACT_COMPACT;
    case VIEWPORT_STANDARD:
      return SPATIAL_CONTRACT_STANDARD;
    case VIEWPORT_WIDE:
      return SPATIAL_CONTRACT_WIDE;
    default:
      return SPATIAL_CONTRACT_STANDARD;
  }
};
