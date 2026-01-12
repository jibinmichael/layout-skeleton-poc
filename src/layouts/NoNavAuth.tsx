/**
 * PURPOSE:
 * Auth/chromeless layout - no navigation, centered content only.
 *
 * RESPONSIBILITY:
 * - Render centered content skeleton box
 * - No nav shell, no chrome
 *
 * WHAT THIS IS NOT:
 * - NOT a real login/signup form
 * - NOT production code
 * - NOT styled beyond skeleton borders
 */

import React from 'react';
import '../styles/skeleton.css';

export const NoNavAuth: React.FC = () => {
  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        className="skeleton"
        style={{
          width: '400px',
          height: '500px',
        }}
      />
    </div>
  );
};
