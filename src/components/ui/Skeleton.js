'use client';

import React from 'react';

export function Skeleton({ className = '', style = {} }) {
  return <div className={`skeleton-shimmer ${className}`} style={style} />;
}

export function ServiceCardSkeleton() {
  return (
    <div className="card" style={{ padding: '12px' }}>
      <Skeleton style={{ width: '100%', height: '90px', borderRadius: '8px', marginBottom: '8px' }} />
      <Skeleton style={{ width: '70%', height: '16px', marginBottom: '6px' }} />
      <Skeleton style={{ width: '40%', height: '12px' }} />
    </div>
  );
}

export function ProviderCardSkeleton() {
  return (
    <div className="provider-card" style={{ pointerEvents: 'none' }}>
      <Skeleton style={{ width: '64px', height: '64px', borderRadius: '12px' }} />
      <div style={{ flex: 1 }}>
        <Skeleton style={{ width: '40%', height: '12px', marginBottom: '6px' }} />
        <Skeleton style={{ width: '60%', height: '16px', marginBottom: '6px' }} />
        <Skeleton style={{ width: '80%', height: '12px' }} />
      </div>
    </div>
  );
}
