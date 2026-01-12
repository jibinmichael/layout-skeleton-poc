/**
 * PURPOSE:
 * Two-column layout with aside on the left.
 *
 * RESPONSIBILITY:
 * - Wrapper for TwoColumnAside with asidePosition='left'
 *
 * WHAT THIS IS NOT:
 * - NOT a real layout implementation
 * - NOT production code
 */

import React from 'react';
import { TwoColumnAside } from './TwoColumnAside';

import type { CollapseStateValue } from '../core/collapseContract';

interface TwoColumnAsideLeftProps {
  gap?: number;
  contentMax?: number;
  asideState?: CollapseStateValue;
}

export const TwoColumnAsideLeft: React.FC<TwoColumnAsideLeftProps> = ({
  gap,
  contentMax,
  asideState,
}) => {
  return <TwoColumnAside asidePosition="left" gap={gap} contentMax={contentMax} asideState={asideState} />;
};
