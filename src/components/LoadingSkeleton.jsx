import React from 'react';

export default function LoadingSkeleton() {
  return (
    <div className="skeleton-container">
      <div className="skeleton-search skeleton-pulse" />
      <div className="skeleton-grid">
        <div className="skeleton-card skeleton-current skeleton-pulse" />
        <div className="skeleton-card skeleton-details skeleton-pulse" />
      </div>
      <div className="skeleton-card skeleton-hourly skeleton-pulse" />
      <div className="skeleton-row">
        {[1, 2, 3].map(i => (
          <div key={i} className="skeleton-card skeleton-small skeleton-pulse" />
        ))}
      </div>
    </div>
  );
}
