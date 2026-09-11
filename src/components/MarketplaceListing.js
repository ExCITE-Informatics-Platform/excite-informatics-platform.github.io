import React, { useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import CodeBlock from '@theme/CodeBlock';
import Markdown from 'react-markdown';
import { TierChip, TypeChip, StdChip, TYPE_LABELS } from './Chips';

export default function MarketplaceListing({ listing }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(listing.install); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch (e) { /* clipboard unavailable */ }
  };
  return (
    <Layout title={`${listing.name} — Marketplace`} description={listing.summary}>
      <main className="ex-wrap listing">
        <header>
          <div className="ex-eyebrow"><Link to="/marketplace">Marketplace</Link> · {TYPE_LABELS[listing.type]}</div>
          <h1>{listing.name}</h1>
          <p className="summary">{listing.summary}</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <TypeChip type={listing.type} />
            <TierChip tier={listing.tier} verifiedOn={listing.verified_on} />
            {listing.archived && <span className="ex-chip ex-chip--community">Archived</span>}
          </div>
        </header>

        <div>
          {listing.screenshot && (
            <div className="listing__shot"><img src={listing.screenshot} alt={`${listing.name} screenshot`} /></div>
          )}
          <div className="markdown"><Markdown>{listing.description}</Markdown></div>

          {listing.install && (
            <>
              <h2 style={{ fontSize: '1.3rem', marginTop: '2rem' }}>Install</h2>
              <div className="install">
                <CodeBlock language="bash">{listing.install}</CodeBlock>
                <button type="button" onClick={copy} aria-live="polite">{copied ? 'Copied' : 'Copy'}</button>
              </div>
            </>
          )}
          {listing.compatible_with && (
            <p className="ex-prose" style={{ fontSize: '0.9rem', color: 'var(--ex-ink-2)' }}>
              Compatible with: {listing.compatible_with.join(', ')}
              {listing.verified_against && ` · verified against ${listing.verified_against} on ${listing.verified_on}`}
            </p>
          )}
        </div>

        <aside className="listing__meta">
          <dl>
            <dt>Plugs into</dt><dd>{listing.plugs_into.map((p) => <StdChip key={p}>{p}</StdChip>)}</dd>
            <dt>Repository</dt><dd><a href={listing.repo}>{listing.repo.replace('https://github.com/', '')}</a></dd>
            {listing.homepage && <><dt>Docs</dt><dd><a href={listing.homepage}>{listing.homepage.replace(/^https?:\/\//, '')}</a></dd></>}
            <dt>Maintainers</dt>
            <dd>{listing.maintainers.map((m) => (
              <div key={m.name}>{m.github ? <a href={`https://github.com/${m.github}`}>{m.name}</a> : m.name}</div>
            ))}</dd>
            <dt>Licence</dt><dd>{listing.license}</dd>
            {listing.added && <><dt>Listed</dt><dd className="ex-num">{listing.added}</dd></>}
            {listing.adds_backend_routes && <><dt>Note</dt><dd>Registers backend routes in WintEHR — reviewed at a higher bar.</dd></>}
            {listing.tags && <><dt>Tags</dt><dd>{listing.tags.join(', ')}</dd></>}
          </dl>
          <p style={{ marginTop: '1rem', marginBottom: 0, fontSize: '0.85rem' }}>
            <a href={`${listing.repo.replace(/\/$/, '')}/issues`}>Report a problem</a> · <a href="https://github.com/ExCITE-Informatics-Platform/excite-informatics-platform.github.io/tree/main/marketplace">Edit this listing</a>
          </p>
        </aside>
      </main>
    </Layout>
  );
}
