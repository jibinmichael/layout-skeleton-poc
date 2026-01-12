/**
 * PURPOSE:
 * Collapse contract - centralized visibility/collapse state rules.
 *
 * RESPONSIBILITY:
 * - Determine collapse states based on viewport class and layout type
 * - Return visibility states (VISIBLE, COLLAPSED, HIDDEN) for regions
 *
 * WHAT THIS IS NOT:
 * - NOT responsive breakpoints
 * - NOT drag-resize logic
 * - NOT production code
 */

import type { ViewportClass } from './viewport';
import type { LayoutType } from './layoutTypes';
import {
  VIEWPORT_COMPACT,
  VIEWPORT_STANDARD,
} from './viewport';
import {
  LAYOUT_TWO_COLUMN_ASIDE_LEFT,
  LAYOUT_TWO_COLUMN_ASIDE_RIGHT,
  LAYOUT_ONE_COLUMN_CANVAS,
  LAYOUT_TWO_COLUMN_CANVAS,
  LAYOUT_WORKSPACE_INBOX,
} from './layoutTypes';

export type CollapseStateValue = 'VISIBLE' | 'COLLAPSED' | 'HIDDEN';

export interface WorkspaceCollapseState {
  leftRail: CollapseStateValue;
  rightInspector: CollapseStateValue;
  rightNotes: CollapseStateValue;
}

export interface CollapseState {
  aside?: CollapseStateValue;
  canvasLeftBlock?: CollapseStateValue;
  workspace?: WorkspaceCollapseState;
}

/**
 * Get collapse state for a given viewport class and layout type.
 */
export const getCollapseState = (
  viewportClass: ViewportClass,
  layoutType: LayoutType
): CollapseState => {
  const state: CollapseState = {};

  // TwoColumnAsideLeft
  if (layoutType === LAYOUT_TWO_COLUMN_ASIDE_LEFT) {
    if (viewportClass === VIEWPORT_COMPACT) {
      state.aside = 'COLLAPSED';
    } else {
      state.aside = 'VISIBLE';
    }
  }

  // TwoColumnAsideRight
  if (layoutType === LAYOUT_TWO_COLUMN_ASIDE_RIGHT) {
    if (viewportClass === VIEWPORT_COMPACT) {
      state.aside = 'HIDDEN';
    } else {
      state.aside = 'VISIBLE';
    }
  }

  // Canvas layouts
  if (layoutType === LAYOUT_ONE_COLUMN_CANVAS || layoutType === LAYOUT_TWO_COLUMN_CANVAS) {
    if (viewportClass === VIEWPORT_COMPACT) {
      state.canvasLeftBlock = 'COLLAPSED';
    } else {
      state.canvasLeftBlock = 'VISIBLE';
    }
  }

  // WorkspaceInbox
  if (layoutType === LAYOUT_WORKSPACE_INBOX) {
    if (viewportClass === VIEWPORT_COMPACT) {
      state.workspace = {
        leftRail: 'COLLAPSED',
        rightInspector: 'HIDDEN',
        rightNotes: 'HIDDEN',
      };
    } else if (viewportClass === VIEWPORT_STANDARD) {
      state.workspace = {
        leftRail: 'VISIBLE',
        rightInspector: 'VISIBLE',
        rightNotes: 'HIDDEN',
      };
    } else {
      // WIDE
      state.workspace = {
        leftRail: 'VISIBLE',
        rightInspector: 'VISIBLE',
        rightNotes: 'VISIBLE',
      };
    }
  }

  return state;
};

/**
 * Collapsed width constant for collapsed regions.
 */
export const COLLAPSED_WIDTH = 72;
