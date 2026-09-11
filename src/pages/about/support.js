import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function Support() {
  return (
    <Layout title="Support the project" description="Ways to support ExCITE: host a demo, contribute a lesson, pilot the platform at your institution, or fund the work.">
      <main className="ex-wrap" style={{ paddingBlock: '3rem 4rem' }}>
        <div className="ex-eyebrow">About</div>
        <h1 style={{ fontSize: '2.4rem', margin: '0.4rem 0 0.6rem' }}>Support the project</h1>
        <p className="ex-lede">ExCITE is built by a small team alongside teaching. The most valuable support is usually not money.</p>

        <div className="ways" style={{ marginTop: '2rem' }}>
          <div className="way"><h3>Pilot it at your institution</h3><p>Run one course on the platform for a term and tell us what broke. A second deployment outside Johns Hopkins is the single most useful contribution right now. <Link to="/projects">See needs →</Link></p></div>
          <div className="way"><h3>Contribute a lesson or an extension</h3><p>A notebook you already teach with, a CDS service, a SMART app, a clinical module. <Link to="/marketplace/submit">List it in the marketplace →</Link></p></div>
          <div className="way"><h3>Host a demo instance</h3><p>One VM running WintEHR and Atlas with a nightly reset would let evaluators try the platform without deploying it. If your group can host one, open an issue on the ExCITE repository.</p></div>
          <div className="way"><h3>Improve the docs</h3><p>Every module keeps a <code>docs/</code> folder that this site mirrors. A pull request that fixes a wrong port number helps the next deployer immediately.</p></div>
        </div>

        <h2 style={{ fontSize: '1.4rem', marginTop: '3rem' }}>Funding</h2>
        <div className="ex-prose">
          <p>The project does not currently accept donations. If your institution or foundation is interested in funding platform development, hosted infrastructure, or a multi-site pilot, contact the core team through the <a href="https://github.com/ExCITE-Informatics-Platform/ExCITE/issues">ExCITE repository</a>.</p>
          <p style={{ fontSize: '0.9rem', color: 'var(--ex-ink-2)' }}>Grant and sponsor acknowledgments will appear here.</p>
        </div>
      </main>
    </Layout>
  );
}
