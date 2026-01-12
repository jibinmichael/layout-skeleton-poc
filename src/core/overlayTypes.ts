/**
 * PURPOSE:
 * Define overlay type constants for modals and drawers.
 *
 * RESPONSIBILITY:
 * - Provide overlay type identifiers
 *
 * WHAT THIS IS NOT:
 * - NOT overlay implementations
 * - NOT styling
 */

export const OVERLAY_NONE = 'OVERLAY_NONE';
export const OVERLAY_MODAL_SM = 'OVERLAY_MODAL_SM';
export const OVERLAY_MODAL_MD = 'OVERLAY_MODAL_MD';
export const OVERLAY_MODAL_LG = 'OVERLAY_MODAL_LG';
export const OVERLAY_DRAWER_MD = 'OVERLAY_DRAWER_MD';
export const OVERLAY_DRAWER_LG = 'OVERLAY_DRAWER_LG';

export type OverlayType =
  | typeof OVERLAY_NONE
  | typeof OVERLAY_MODAL_SM
  | typeof OVERLAY_MODAL_MD
  | typeof OVERLAY_MODAL_LG
  | typeof OVERLAY_DRAWER_MD
  | typeof OVERLAY_DRAWER_LG;
