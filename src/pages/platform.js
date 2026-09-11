import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { modules } from '../data/modules';
import { StdChip } from '../components/Chips';

const strategies = [
  { name: 'Single server', when: 'Development, a seminar, fewer than 10 students', size: '16 GB RAM · 8 cores · 200 GB SSD minimum', note: 'All five modules on one Docker host. WintEHR backend and JupyterHub both want port 8000 — move JupyterHub to 8001.' },
  { name: 'Three servers', when: 'A cohort of 20–30, research use', size: 'Clinical 4c/16 GB · Research 4c/8 GB · Education 8c/16 GB', note: 'Recommended for production. JupyterHub points at the clinical server\'s FHIR endpoint over the network.' },
  { name: 'Azure', when: 'Institutional login, 30–50 users', size: '≈ 14 vCPU · 40 GB · 400 GB across VMs and managed Postgres', note: 'Roughly $535–910 per month as documented; InformaticsClassroom on App Service with Azure AD.' },
];

export default function Platform() {
  return (
    <Layout title="Platform" description="The five ExCITE modules, the standards each exposes, how they connect, and what they cost to run.">
      <main className="ex-wrap">
        <header style={{ paddingBlock: '3rem 1.5rem' }}>
          <div className="ex-eyebrow">Platform</div>
          <h1 style={{ fontSize: '2.4rem', margin: '0.4rem 0 0.6rem' }}>What&rsquo;s in ExCITE</h1>
          <p className="ex-lede">Five modules, each independently deployable with Docker Compose, each teaching a different layer of clinical informatics against the same synthetic patients.</p>
        </header>
        <nav className="subnav" aria-label="Modules">
          {modules.map((m) => <a key={m.key} href={`#${m.key}`}>{m.name}</a>)}
          <a href="#integration">Integration</a>
          <a href="#deploy">Deployment &amp; cost</a>
        </nav>

        {modules.map((m) => (
          <section className="module" id={m.key} key={m.key}>
            <div>
              <div className="ex-eyebrow">{m.role}</div>
              <h2>{m.name}</h2>
              <p className="role">{m.tagline}</p>
              <ul>{m.features.map((f) => <li key={f}>{f}</li>)}</ul>
              <div className="stds">{m.standards.map((s) => <StdChip key={s}>{s}</StdChip>)}</div>
              <table className="ex-table" style={{ maxWidth: 560 }}>
                <tbody>
                  <tr><td style={{ color: 'var(--ex-ink-2)', width: 130 }}>Stack</td><td>{m.stack}</td></tr>
                  <tr><td style={{ color: 'var(--ex-ink-2)' }}>Minimum</td><td className="ex-num">{m.resources.min}</td></tr>
                  <tr><td style={{ color: 'var(--ex-ink-2)' }}>Recommended</td><td className="ex-num">{m.resources.rec}</td></tr>
                  <tr><td style={{ color: 'var(--ex-ink-2)' }}>Ports</td><td className="ex-mono">{m.ports}</td></tr>
                </tbody>
              </table>
              <div className="links">
                <Link className="ex-btn ex-btn--quiet" to={m.docs}>Docs</Link>
                <a className="ex-btn ex-btn--quiet" href={m.repo}>Repository</a>
              </div>
            </div>
            <div className="module__shot">
              {m.screenshot
                ? <img src={m.screenshot} alt={`${m.name} screenshot`} />
                : <div className="placeholder">Screenshot pending — {m.name} has none in its repository yet.</div>}
            </div>
          </section>
        ))}

        <section className="ex-section" id="integration">
          <h2>How they connect</h2>
          <p className="ex-sub">Two flows are documented and exercised today.</p>
          <div className="two-col">
            <div>
              <h3 style={{ fontSize: '1.15rem' }}>Assignment flow</h3>
              <ol style={{ fontSize: '0.95rem' }}>
                <li>An instructor assigns a FHIR lesson in <b>InformaticsClassroom</b>.</li>
                <li>The student opens <b>JupyterHubClassroom</b> and clicks the nbgitpuller link.</li>
                <li><b>InformaticsCourses</b> notebooks clone into their workspace.</li>
                <li>The notebook queries <b>WintEHR</b>&rsquo;s FHIR API (or <b>Broadsea</b>&rsquo;s OMOP CDM).</li>
                <li>Grades are tracked back in InformaticsClassroom.</li>
              </ol>
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem' }}>Course distribution</h3>
              <ol style={{ fontSize: '0.95rem' }}>
                <li>The instructor updates notebooks in <b>InformaticsCourses</b> on GitHub.</li>
                <li>Students click the same nbgitpuller link again.</li>
                <li>Updates merge into their workspace without overwriting their edits.</li>
              </ol>
              <p style={{ fontSize: '0.9rem', color: 'var(--ex-ink-2)' }}>A FHIR → OMOP ETL between WintEHR and Broadsea is a user-built integration today; see <Link to="/projects">Projects &amp; needs</Link>.</p>
            </div>
          </div>
        </section>

        <section className="ex-section" id="deploy">
          <h2>Deployment and cost</h2>
          <p className="ex-sub">Three documented shapes. Figures are the repositories&rsquo; own; treat the Azure number as an order of magnitude.</p>
          <div className="ex-table-wrap">
            <table className="ex-table">
              <thead><tr><th>Shape</th><th>When</th><th>Size</th><th>Notes</th></tr></thead>
              <tbody>
                {strategies.map((s) => (
                  <tr key={s.name}><td><b>{s.name}</b></td><td>{s.when}</td><td className="ex-num">{s.size}</td><td>{s.note}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: 18 }}><Link className="ex-btn ex-btn--teal" to="/docs/platform/deployment">Read the deployment guide</Link></p>
        </section>
      </main>
    </Layout>
  );
}
