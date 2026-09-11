import React from 'react';
import Layout from '@theme/Layout';
import gh from '../../data/github.json';

// Core team is curated; the contributors wall is generated in CI from commit history.
const core = [
  { login: 'ultraub', name: 'Robert Barrett', role: 'Platform lead · WintEHR, InformaticsClassroom' },
  { login: 'seanr87', name: "Sean O'Reilly", role: 'JupyterHubClassroom, courses · Johns Hopkins' },
];

export default function Team() {
  return (
    <Layout title="Team & contributors" description="The people who build and maintain ExCITE.">
      <main className="ex-wrap" style={{ paddingBlock: '3rem 4rem' }}>
        <div className="ex-eyebrow">About</div>
        <h1 style={{ fontSize: '2.4rem', margin: '0.4rem 0 0.6rem' }}>Team &amp; contributors</h1>
        <p className="ex-lede">A small core team at Johns Hopkins, and everyone whose commits landed in a platform repository.</p>

        <h2 style={{ fontSize: '1.4rem', marginTop: '2.5rem' }}>Core team</h2>
        <div className="people">
          {core.map((p) => (
            <a className="person" key={p.login} href={`https://github.com/${p.login}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <img src={`https://github.com/${p.login}.png?size=88`} alt="" width="44" height="44" loading="lazy" />
              <div><b>{p.name}</b><span>{p.role}</span></div>
            </a>
          ))}
        </div>

        <h2 style={{ fontSize: '1.4rem', marginTop: '2.5rem' }}>Contributors</h2>
        <p style={{ color: 'var(--ex-ink-2)', fontSize: '0.95rem' }}>Generated from commit history across the organisation&rsquo;s repositories on each site build. Marketplace authors are credited on their listings.</p>
        <div className="wall">
          {gh.contributors.map((c) => (
            <a key={c.login} href={c.url} title={c.repos.join(', ')}>
              <img src={`https://github.com/${c.login}.png?size=48`} alt="" width="24" height="24" loading="lazy" />
              {c.name || c.login}
            </a>
          ))}
        </div>
        <p style={{ color: 'var(--ex-ink-2)', fontSize: '0.85rem', marginTop: '1rem' }}>Broadsea and OpenEMR carry their own upstream contributor lists at <a href="https://github.com/OHDSI/Broadsea">OHDSI/Broadsea</a> and <a href="https://github.com/openemr/openemr">openemr/openemr</a>.</p>
      </main>
    </Layout>
  );
}
