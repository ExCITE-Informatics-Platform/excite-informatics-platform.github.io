import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { usePluginData } from '@docusaurus/useGlobalData';
import ModuleDiagram from '../components/ModuleDiagram';
import MarketplaceCard from '../components/MarketplaceCard';

export default function Home() {
  const { listings } = usePluginData('excite-marketplace');
  const latest = listings.filter((l) => !l.archived).slice(0, 3);
  return (
    <Layout description="ExCITE is an open-source, self-hostable teaching stack for biomedical informatics: a real FHIR EHR, an OHDSI research platform, student notebooks and a learning management system, wired together.">
      <main className="ex-wrap">
        <section className="hero">
          <div>
            <div className="ex-eyebrow">Open source · Started at Johns Hopkins</div>
            <h1>Teach clinical informatics inside a working EHR, not from the spec.</h1>
            <div className="hero__acronym">ExCITE — Educators&rsquo; Clinical Informatics Training Environment</div>
            <p className="ex-lede" style={{ marginTop: '1rem' }}>
              A self-hostable classroom for biomedical informatics: a FHIR-native EHR with synthetic patients,
              the OHDSI research stack, per-student notebooks, course content and a learning management system —
              five modules, one integrated platform, deployable on one server or a cloud account.
            </p>
            <div className="hero__ctas">
              <Link className="ex-btn ex-btn--teal" to="/demo">Try the demo</Link>
              <Link className="ex-btn ex-btn--quiet" to="/docs/platform/deployment">Deploy it</Link>
              <Link className="ex-btn ex-btn--ember" to="/marketplace">Extend it</Link>
            </div>
          </div>
          <div className="hero__shot">
            <div className="hero__chrome" aria-hidden="true"><span /><span /><span /></div>
            <img src="/img/screenshots/clinical-workspace.jpg" alt="WintEHR clinical workspace showing a synthetic patient summary" width="1566" height="785" />
            <div className="hero__card" aria-hidden="true">
              <b>CDS Hooks · patient-view</b>
              Renal dosing: eGFR 41 — consider reducing metformin.
              <div><code>Observation/egfr-2026-09-04</code></div>
            </div>
          </div>
        </section>

        <section className="ex-section">
          <div className="paths">
            <div className="path">
              <h3>Evaluate</h3>
              <p>Building a course or a program? See what each module teaches, what it costs to run, and who else uses it.</p>
              <Link to="/platform">What&rsquo;s in the platform →</Link>
            </div>
            <div className="path">
              <h3>Deploy</h3>
              <p>One box for a seminar, three servers for a cohort, or Azure with institutional login. Docker Compose throughout.</p>
              <Link to="/docs/platform/deployment">Deployment guide →</Link>
            </div>
            <div className="path path--extend">
              <h3>Extend</h3>
              <p>Register a CDS service by URL, ship a SMART app, add a clinical module, or publish a lesson pack — and get it listed.</p>
              <Link to="/marketplace/submit">Submit to the marketplace →</Link>
            </div>
          </div>
        </section>

        <section className="ex-section">
          <h2>Five modules, wired together</h2>
          <p className="ex-sub">Each runs on its own. Together, an assignment set in the classroom opens as a notebook that queries the EHR, and a research question opens as a cohort in Atlas.</p>
          <ModuleDiagram />
        </section>

        <section className="ex-section">
          <h2>What a student actually does</h2>
          <p className="ex-sub">Three real artefacts from the platform, in the order a course meets them.</p>
          <div className="steps">
            <div className="step">
              <div className="ex-eyebrow">Notebook → FHIR</div>
              <pre><code>{`import requests
base = "http://host.docker.internal:8888/fhir"
r = requests.get(f"{base}/Observation",
    params={"patient": "pt-0042",
            "code": "http://loinc.org|2160-0"})
r.json()["total"]   # serum creatinine results`}</code></pre>
              <p>Query the same patient the EHR is showing, from JupyterHub.</p>
            </div>
            <div className="step">
              <div className="ex-eyebrow">CDS Hooks card</div>
              <pre><code>{`{ "cards": [{
    "summary": "eGFR 41 — renal dosing",
    "indicator": "warning",
    "source": { "label": "Renal CDS (student)" },
    "suggestions": [{ "label": "Reduce to 500 mg BID" }]
}]}`}</code></pre>
              <p>Write a service, register its URL in WintEHR, watch the card interrupt an order.</p>
            </div>
            <div className="step">
              <div className="ex-eyebrow">Atlas cohort</div>
              <pre><code>{`Cohort: T2DM on metformin, eGFR < 45
  Entry:  Condition → Type 2 diabetes
  Incl.:  Drug era → metformin, ≥ 90 d
  Incl.:  Measurement → eGFR < 45
Generate → 1,214 persons  (OMOP CDM v5.4)`}</code></pre>
              <p>Ask the population question in Broadsea, over the OMOP CDM.</p>
            </div>
          </div>
        </section>

        <section className="ex-section">
          <div className="proof">
            <span><b>Johns Hopkins University</b> origin</span>
            <span><b>AMIA 2025</b> demonstration</span>
            <span>Builds on <b>OHDSI</b> · <b>HL7 FHIR</b> · <b>Project Jupyter</b> · <b>Synthea</b></span>
            <span><b>Apache 2.0</b> · synthetic data only</span>
          </div>
        </section>

        <section className="ex-section">
          <div className="latest">
            <div>
              <h2 style={{ fontSize: '1.4rem' }}>Newest in the marketplace</h2>
              <div style={{ display: 'grid', gap: 12 }}>
                {latest.map((l) => <MarketplaceCard key={l.id} listing={l} />)}
              </div>
              <p style={{ marginTop: 14 }}><Link to="/marketplace">All listings →</Link></p>
            </div>
            <div>
              <h2 style={{ fontSize: '1.4rem' }}>News</h2>
              <ul>
                <li><Link to="/news/a-public-home-for-excite">A public home for ExCITE</Link><span className="ex-num">2026-09-11</span></li>
              </ul>
              <p style={{ marginTop: 14 }}><Link to="/news">All news</Link> · <a href="pathname:///news/rss.xml">RSS</a></p>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
