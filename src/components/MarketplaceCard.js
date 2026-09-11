import React from 'react';
import Link from '@docusaurus/Link';
import { TierChip, TypeChip, StdChip } from './Chips';

export default function MarketplaceCard({ listing }) {
  const m = listing.maintainers[0];
  return (
    <Link className="mkt-card" to={`/marketplace/${listing.id}`}>
      <div className="mkt-card__top">
        <TypeChip type={listing.type} />
        <TierChip tier={listing.tier} verifiedOn={listing.verified_on} />
      </div>
      <h3>{listing.name}</h3>
      <p>{listing.summary}</p>
      <div className="mkt-card__plugs">
        {listing.plugs_into.map((p) => <StdChip key={p}>{p}</StdChip>)}
      </div>
      <div className="mkt-card__foot">
        <span>{m.name}</span>
        {listing.added && <span className="ex-num">{listing.added}</span>}
      </div>
    </Link>
  );
}
