import React from 'react';

export const TYPE_LABELS = {
  'cds-service': 'CDS service',
  'smart-app': 'SMART app',
  'wintehr-module': 'WintEHR module',
  lesson: 'Lesson',
  ohdsi: 'OHDSI',
  deployment: 'Deployment',
};

export const TIER_LABELS = { core: 'Core', community: 'Community', verified: 'Verified' };

export function TierChip({ tier, verifiedOn }) {
  const label = tier === 'verified' && verifiedOn ? `Verified ${verifiedOn}` : TIER_LABELS[tier];
  return <span className={`ex-chip ex-chip--${tier}`}>{label}</span>;
}

export function TypeChip({ type }) {
  return <span className="ex-chip ex-chip--type">{TYPE_LABELS[type] || type}</span>;
}

export function StdChip({ children }) {
  return <span className="ex-chip ex-chip--std">{children}</span>;
}
