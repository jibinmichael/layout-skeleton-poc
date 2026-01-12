/**
 * PURPOSE:
 * Viewport constraint guardrail - shows warning when viewport is below minimum supported width.
 *
 * RESPONSIBILITY:
 * - Monitor window width on mount and resize
 * - Display non-intrusive warning overlay when width < MIN_SUPPORTED_WIDTH
 * - Log console warning once when entering unsupported range
 *
 * WHAT THIS IS NOT:
 * - NOT a layout change
 * - NOT responsive behavior
 * - NOT a mobile fix
 * - NOT production code
 *
 * ARCHITECTURAL NOTES:
 * This is a guardrail only. It does not block rendering or modify layouts.
 * The warning overlay is fixed-position and does not affect layout calculations.
 *
 * MIGRATION INTENT:
 * In production, this would be replaced with proper responsive handling or
 * a more sophisticated viewport management system.
 */

import React, { useState, useEffect, useRef } from 'react';
import { MIN_SUPPORTED_WIDTH } from './viewport';

export const ViewportGuard: React.FC = () => {
  const [showWarning, setShowWarning] = useState(false);
  const hasWarnedRef = useRef(false);

  useEffect(() => {
    const checkViewport = () => {
      const width = window.innerWidth;
      const isBelowMinimum = width < MIN_SUPPORTED_WIDTH;

      if (isBelowMinimum && !hasWarnedRef.current) {
        console.warn(
          `Viewport width ${width}px is below minimum supported width (${MIN_SUPPORTED_WIDTH}px). Layout skeleton is optimized for ≥${MIN_SUPPORTED_WIDTH}px.`
        );
        hasWarnedRef.current = true;
      }

      if (!isBelowMinimum) {
        hasWarnedRef.current = false;
      }

      setShowWarning(isBelowMinimum);
    };

    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  if (!showWarning) {
    return null;
  }

  return (
    <div
      style={{
        position: 'fixed',
        top: '10px',
        left: '50%',
        transform: 'translateX(-50%)',
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        color: '#fff',
        padding: '8px 16px',
        borderRadius: '4px',
        fontSize: '12px',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        zIndex: 10000,
        pointerEvents: 'none',
        textAlign: 'center',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
      }}
    >
      Viewport below supported desktop range.
      <br />
      This layout skeleton is optimized for ≥{MIN_SUPPORTED_WIDTH}px.
    </div>
  );
};
