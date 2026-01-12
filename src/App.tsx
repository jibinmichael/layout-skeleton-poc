/**
 * PURPOSE:
 * Main app component - layout playground.
 *
 * RESPONSIBILITY:
 * - Render vertical nav shell
 * - Switch between layout types
 * - Log viewport class
 *
 * WHAT THIS IS NOT:
 * - NOT production code
 * - NOT styled
 */

import { useState, useEffect } from 'react';
import { VerticalNavShell } from './shell/VerticalNavShell';
import { LayoutSwitcher } from './playground/LayoutSwitcher';
import { OneColumn } from './layouts/OneColumn';
import { TwoColumn } from './layouts/TwoColumn';
import { TwoColumnAsideLeft } from './layouts/TwoColumnAsideLeft';
import { TwoColumnAsideRight } from './layouts/TwoColumnAsideRight';
import { ThreeColumn } from './layouts/ThreeColumn';
import { OneColumnCanvas } from './layouts/OneColumnCanvas';
import { TwoColumnCanvas } from './layouts/TwoColumnCanvas';
import { NoNavAuth } from './layouts/NoNavAuth';
import { WorkspaceInbox } from './layouts/WorkspaceInbox';
import {
  LAYOUT_ONE_COLUMN,
  LAYOUT_TWO_COLUMN,
  LAYOUT_TWO_COLUMN_ASIDE_LEFT,
  LAYOUT_TWO_COLUMN_ASIDE_RIGHT,
  LAYOUT_THREE_COLUMN,
  LAYOUT_ONE_COLUMN_CANVAS,
  LAYOUT_TWO_COLUMN_CANVAS,
  LAYOUT_NO_NAV_AUTH,
  LAYOUT_WORKSPACE_INBOX,
  type LayoutType,
} from './core/layoutTypes';
import { OVERLAY_NONE, type OverlayType } from './core/overlayTypes';
import { getViewportClass, VIEWPORT_STANDARD, MIN_SUPPORTED_WIDTH, type ViewportClass } from './core/viewport';
import { ViewportGuard } from './core/ViewportGuard';
import { getSpatialContract } from './core/spatialContract';
import { XrayOverlay } from './core/XrayOverlay';
import { BlueprintOverlay } from './inspector/BlueprintOverlay';
import { OverlayHost } from './core/OverlayHost';
import { getCollapseState } from './core/collapseContract';

function App() {
  const [currentLayout, setCurrentLayout] = useState<LayoutType>(LAYOUT_ONE_COLUMN);
  const [currentOverlay, setCurrentOverlay] = useState<OverlayType>(OVERLAY_NONE);
  const [viewportClass, setViewportClass] = useState<ViewportClass>(VIEWPORT_STANDARD);
  const [navCollapsed, setNavCollapsed] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(window.innerWidth);
  const [viewportHeight, setViewportHeight] = useState(window.innerHeight);
  const [autoCollapse, setAutoCollapse] = useState(false);

  useEffect(() => {
    const updateViewport = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const vp = getViewportClass(width);
      setViewportClass(vp);
      setViewportWidth(width);
      setViewportHeight(height);
      console.log('Viewport class:', vp, 'Width:', width);
    };

    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  const spatialContract = getSpatialContract(viewportClass);
  const isCanvasLayout =
    currentLayout === LAYOUT_ONE_COLUMN_CANVAS || currentLayout === LAYOUT_TWO_COLUMN_CANVAS;
  const isAuthLayout = currentLayout === LAYOUT_NO_NAV_AUTH;
  const hasContentMax = !isCanvasLayout && !isAuthLayout;

  // Get collapse state if auto collapse is enabled
  const collapseState = autoCollapse ? getCollapseState(viewportClass, currentLayout) : {};

  const renderLayout = () => {
    switch (currentLayout) {
      case LAYOUT_ONE_COLUMN:
        return <OneColumn contentMax={hasContentMax ? spatialContract.contentMax : undefined} />;
      case LAYOUT_TWO_COLUMN:
        return (
          <TwoColumn
            gap={spatialContract.gap}
            contentMax={hasContentMax ? spatialContract.contentMax : undefined}
          />
        );
      case LAYOUT_TWO_COLUMN_ASIDE_LEFT:
        return (
          <TwoColumnAsideLeft
            gap={spatialContract.gap}
            contentMax={hasContentMax ? spatialContract.contentMax : undefined}
            asideState={collapseState.aside}
          />
        );
      case LAYOUT_TWO_COLUMN_ASIDE_RIGHT:
        return (
          <TwoColumnAsideRight
            gap={spatialContract.gap}
            contentMax={hasContentMax ? spatialContract.contentMax : undefined}
            asideState={collapseState.aside}
          />
        );
      case LAYOUT_THREE_COLUMN:
        return (
          <ThreeColumn
            gap={spatialContract.gap}
            contentMax={hasContentMax ? spatialContract.contentMax : undefined}
          />
        );
      case LAYOUT_ONE_COLUMN_CANVAS:
        return <OneColumnCanvas />;
      case LAYOUT_TWO_COLUMN_CANVAS:
        return (
          <TwoColumnCanvas
            gap={spatialContract.gap}
            canvasLeftBlockState={collapseState.canvasLeftBlock}
          />
        );
      case LAYOUT_WORKSPACE_INBOX:
        return (
          <WorkspaceInbox gap={spatialContract.gap} workspaceState={collapseState.workspace} />
        );
      case LAYOUT_NO_NAV_AUTH:
        return <NoNavAuth />;
      default:
        return <OneColumn contentMax={hasContentMax ? spatialContract.contentMax : undefined} />;
    }
  };

  return (
    <>
      <ViewportGuard />
      <XrayOverlay
        viewportClass={viewportClass}
        layoutType={currentLayout}
        spatialContract={spatialContract}
        navCollapsed={navCollapsed}
      />
      <BlueprintOverlay
        viewportClass={viewportClass}
        viewportWidth={viewportWidth}
        viewportHeight={viewportHeight}
        layoutType={currentLayout}
        navCollapsed={navCollapsed}
        spatialContract={spatialContract}
        minSupportedWidth={MIN_SUPPORTED_WIDTH}
        overlayType={currentOverlay}
      />
      {isAuthLayout ? (
        <>
          <LayoutSwitcher
            currentLayout={currentLayout}
            onLayoutChange={setCurrentLayout}
            currentOverlay={currentOverlay}
            onOverlayChange={setCurrentOverlay}
            autoCollapse={autoCollapse}
            onAutoCollapseChange={setAutoCollapse}
          />
          <OverlayHost overlayType={currentOverlay} onClose={() => setCurrentOverlay(OVERLAY_NONE)}>
            {renderLayout()}
          </OverlayHost>
        </>
      ) : (
        <VerticalNavShell
          gutterX={spatialContract.gutterX}
          onNavCollapseChange={setNavCollapsed}
        >
          <LayoutSwitcher
            currentLayout={currentLayout}
            onLayoutChange={setCurrentLayout}
            currentOverlay={currentOverlay}
            onOverlayChange={setCurrentOverlay}
            autoCollapse={autoCollapse}
            onAutoCollapseChange={setAutoCollapse}
          />
          <OverlayHost overlayType={currentOverlay} onClose={() => setCurrentOverlay(OVERLAY_NONE)}>
            {renderLayout()}
          </OverlayHost>
        </VerticalNavShell>
      )}
    </>
  );
}

export default App;
