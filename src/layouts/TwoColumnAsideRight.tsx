/**
 * PURPOSE:
 * Two-column layout with aside on the right.
 *
 * RESPONSIBILITY:
 * - Wrapper for TwoColumnAside with asidePosition='right'
 *
 * WHAT THIS IS NOT:
 * - NOT a real layout implementation
 * - NOT production code
 */

import React from 'react';
import { TwoColumnAside } from './TwoColumnAside';

import type { CollapseStateValue } from '../core/collapseContract';

interface TwoColumnAsideRightProps {
  gap?: number;
  contentMax?: number;
  asideState?: CollapseStateValue;
}

export const TwoColumnAsideRight: React.FC<TwoColumnAsideRightProps> = ({
  gap,
  contentMax,
  asideState,
}) => {
  return <TwoColumnAside asidePosition="right" gap={gap} contentMax={contentMax} asideState={asideState} />;
};
