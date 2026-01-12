/**
 * PURPOSE:
 * One-column canvas layout - single full-width canvas region.
 *
 * RESPONSIBILITY:
 * - Render single canvas area
 *
 * WHAT THIS IS NOT:
 * - NOT a real layout implementation
 * - NOT production code
 */

import React from 'react';
import '../styles/skeleton.css';

export const OneColumnCanvas: React.FC = () => {
  return (
    <div className="skeleton" style={{ width: '100%', height: '100%', minHeight: '100vh' }} />
  );
};
