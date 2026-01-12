/**
 * PURPOSE:
 * Workspace inbox layout - TeamInbox-style multi-region workspace.
 *
 * RESPONSIBILITY:
 * - Render 4 fixed regions: left rail, main pane, right inspector, right notes
 * - Use spatialContract gap for spacing
 *
 * WHAT THIS IS NOT:
 * - NOT a real inbox implementation
 * - NOT production code
 * - NOT drag-resizable
 * - NOT responsive (fixed widths)
 */

import React from 'react';
import '../styles/skeleton.css';
import type { WorkspaceCollapseState } from '../core/collapseContract';
import { COLLAPSED_WIDTH } from '../core/collapseContract';

interface WorkspaceInboxProps {
  gap?: number;
  workspaceState?: WorkspaceCollapseState;
}

const LEFT_RAIL_WIDTH = 300;
const RIGHT_INSPECTOR_WIDTH = 340;
const RIGHT_NOTES_WIDTH = 360;

export const WorkspaceInbox: React.FC<WorkspaceInboxProps> = ({
  gap = 0,
  workspaceState = {
    leftRail: 'VISIBLE',
    rightInspector: 'VISIBLE',
    rightNotes: 'VISIBLE',
  },
}) => {
  const leftRailWidth = workspaceState.leftRail === 'COLLAPSED' ? COLLAPSED_WIDTH : LEFT_RAIL_WIDTH;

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
      {/* Left Rail (conversation list / filters) */}
      {workspaceState.leftRail !== 'HIDDEN' && (
        <div
          className="skeleton"
          style={{
            width: `${leftRailWidth}px`,
            flexShrink: 0,
            height: '100%',
            minHeight: '100vh',
          }}
        />
      )}

      {/* Main Pane (conversation thread) */}
      <div
        className="skeleton"
        style={{
          flex: 1,
          height: '100%',
          minHeight: '100vh',
        }}
      />

      {/* Right Inspector (customer/context panel) */}
      {workspaceState.rightInspector !== 'HIDDEN' && (
        <div
          className="skeleton"
          style={{
            width: `${RIGHT_INSPECTOR_WIDTH}px`,
            flexShrink: 0,
            height: '100%',
            minHeight: '100vh',
          }}
        />
      )}

      {/* Right Notes (notes/secondary tools) */}
      {workspaceState.rightNotes !== 'HIDDEN' && (
        <div
          className="skeleton"
          style={{
            width: `${RIGHT_NOTES_WIDTH}px`,
            flexShrink: 0,
            height: '100%',
            minHeight: '100vh',
          }}
        />
      )}
    </div>
  );
};
