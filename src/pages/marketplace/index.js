import React, { useMemo, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { usePluginData } from '@docusaurus/useGlobalData';
import MarketplaceCard from '../../components/MarketplaceCard';
import { TYPE_LABELS, TIER_LABELS } from '../../components/Chips';

const MODULES = ['WintEHR', 'Broadsea', 'JupyterHubClassroom', 'InformaticsClassroom', 'InformaticsCourses'];

function Filter({ label, options, value, onChange, labels }) {
  return (
    <div className="mkt-filters" role="group" aria-label={label}>
      <button type="button" aria-pressed={value === null} onClick={() => onChange(null)}>All {label}</button>
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(value === o ? null : o)}>{labels ? labels[o] : o}</button>
      ))}
    </div>
  );
}

export default function Marketplace() {
  const { listings } = usePluginData('excite-marketplace');
  const [q, setQ] = useState('');
  const [type, setType] = useState(null);
  const [tier, setTier] = useState(null);
  const [mod, setMod] = useState(null);
  const [showArchived, setShowArchived] = useState(false);

  const visible = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return listings.filter((l) =>
      (showArchived || !l.archived) &&
      (!type || l.type === type) &&
      (!tier || l.tier === tier) &&
      (!mod || l.plugs_into.includes(mod)) &&
      (!needle || [l.name, l.summary, ...(l.tags || []), ...l.maintainers.map((m) => m.name)].join(' ').toLowerCase().includes(needle))
    );
  }, [listings, q, type, tier, mod, showArchived]);

  return (
    <Layout title="Marketplace" description="Extensions for ExCITE: CDS services, SMART apps, WintEHR clinical modules, lesson packs, OHDSI studies and deployment recipes.">
      <main className="ex-wrap" style={{ paddingBlock: '3rem 4rem' }}>
        <div className="ex-eyebrow">Marketplace</div>
        <h1 style={{ fontSize: '2.4rem', margin: '0.4rem 0 0.6rem' }}>Extensions for ExCITE</h1>
        <p className="ex-lede">Things that plug into the platform, catalogued by the community. Anything here installs against a stock deployment; Core listings ship with it.</p>
        <p><Link className="ex-btn ex-btn--ember" to="/marketplace/submit">Submit an extension</Link></p>

        <div className="mkt-toolbar">
          <input id="mkt-search" type="search" placeholder="Search listings" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search listings" />
          <Filter label="types" options={Object.keys(TYPE_LABELS)} value={type} onChange={setType} labels={TYPE_LABELS} />
        </div>
        <div className="mkt-toolbar" style={{ marginTop: 0 }}>
          <Filter label="modules" options={MODULES} value={mod} onChange={setMod} />
          <Filter label="tiers" options={Object.keys(TIER_LABELS)} value={tier} onChange={setTier} labels={TIER_LABELS} />
          <label style={{ fontSize: '0.85rem', color: 'var(--ex-ink-2)' }}>
            <input id="mkt-archived" type="checkbox" checked={showArchived} onChange={(e) => setShowArchived(e.target.checked)} /> Show archived
          </label>
        </div>
        <p className="mkt-count ex-num">{visible.length} of {listings.length} listings</p>

        {visible.length ? (
          <div className="mkt-grid">{visible.map((l) => <MarketplaceCard key={l.id} listing={l} />)}</div>
        ) : (
          <p className="mkt-empty">Nothing matches. Clear a filter, or <Link to="/marketplace/submit">be the first to list one</Link>.</p>
        )}
      </main>
    </Layout>
  );
}
