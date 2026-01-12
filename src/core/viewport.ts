/**
 * PURPOSE:
 * Define viewport class constants and calculation logic.
 *
 * RESPONSIBILITY:
 * - Provide viewport width ranges
 * - Calculate current viewport class from window width
 * - Define minimum supported width constant
 *
 * WHAT THIS IS NOT:
 * - NOT visual styling
 * - NOT responsive breakpoints
 * - NOT mobile support
 */

/**
 * Minimum supported viewport width for desktop + tablet landscape.
 * This is a hard constraint - layouts are not optimized below this width.
 */
export const MIN_SUPPORTED_WIDTH = 1024;

export const VIEWPORT_COMPACT = 'VIEWPORT_COMPACT';
export const VIEWPORT_STANDARD = 'VIEWPORT_STANDARD';
export const VIEWPORT_WIDE = 'VIEWPORT_WIDE';

export const VIEWPORT_RANGES = {
  COMPACT: { min: 1024, max: 1279 },
  STANDARD: { min: 1280, max: 1599 },
  WIDE: { min: 1600, max: Infinity },
} as const;

export type ViewportClass =
  | typeof VIEWPORT_COMPACT
  | typeof VIEWPORT_STANDARD
  | typeof VIEWPORT_WIDE;

export const getViewportClass = (width: number): ViewportClass => {
  if (width < VIEWPORT_RANGES.COMPACT.min) {
    return VIEWPORT_STANDARD; // Fallback
  }
  if (width >= VIEWPORT_RANGES.WIDE.min) {
    return VIEWPORT_WIDE;
  }
  if (width >= VIEWPORT_RANGES.STANDARD.min) {
    return VIEWPORT_STANDARD;
  }
  return VIEWPORT_COMPACT;
};
