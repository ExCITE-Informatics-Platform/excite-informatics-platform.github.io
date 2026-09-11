import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

export default function Demo() {
  const { siteConfig } = useDocusaurusContext();
  const demo = siteConfig.customFields.demo || {};
  const live = !!(demo.wintehr || demo.atlas);
  return (
    <Layout title="Demo" description="Try ExCITE: hosted WintEHR and Broadsea Atlas instances with synthetic patients, or deploy locally in about 25 minutes.">
      <main className="ex-wrap" style={{ paddingBlock: '3rem 4rem' }}>
        <div className="ex-eyebrow">Demo</div>
        <h1 style={{ fontSize: '2.4rem', margin: '0.4rem 0 0.6rem' }}>Touch it before you deploy it</h1>
        <p className="ex-lede">Everything here runs on Synthea-generated patients. Log in, break things, come back tomorrow and it&rsquo;s reset.</p>

        <div className="demo-banner">
          {live
            ? <><b>Live instances reset every 24 hours.</b> Synthetic data only — never enter real patient information.</>
            : <><b>Hosted demo instances are not online yet.</b> Until they are, the tour below runs on a local deployment — about 25 minutes on a laptop with Docker.</>}
        </div>

        <div className="tiles">
          <div className="tile">
            <h3>WintEHR</h3>
            <p>The clinical workspace: chart review, orders, pharmacy, results, imaging, decision support.</p>
            <div className="creds">Demo users (password <code>password</code>): <code>demo</code> physician · <code>nurse</code> · <code>pharmacist</code> · <code>admin</code></div>
            <p style={{ marginTop: 12 }}>
              {demo.wintehr
                ? <a className="ex-btn ex-btn--teal" href={demo.wintehr}>Open WintEHR</a>
                : <Link className="ex-btn ex-btn--quiet" to="/docs/platform/deployment#strategy-1-single-server-development">Run it locally</Link>}
            </p>
          </div>
          <div className="tile">
            <h3>Broadsea Atlas</h3>
            <p>The OHDSI research workbench: vocabulary search, cohort definitions, characterisation.</p>
            <div className="creds">Default security is disabled in the demo profile; no login needed.</div>
            <p style={{ marginTop: 12 }}>
              {demo.atlas
                ? <a className="ex-btn ex-btn--teal" href={demo.atlas}>Open Atlas</a>
                : <a className="ex-btn ex-btn--quiet" href="https://github.com/ExCITE-Informatics-Platform/Broadsea/blob/main/QUICKSTART.md">Run it locally</a>}
            </p>
          </div>
        </div>

        <section className="ex-section">
          <h2>A three-minute tour</h2>
          <p className="ex-sub">In this order, because each step produces the data the next one reads.</p>
          <ol className="tour">
            <li><div><b>Open a patient in WintEHR as <code>demo</code>.</b><span>The summary tab shows problems, medications, allergies and vitals — each one a FHIR resource you can open as JSON.</span></div></li>
            <li><div><b>Place a medication order.</b><span>Sign it and watch the <code>MedicationRequest</code> appear in the pharmacy queue; log in as <code>pharmacist</code> to dispense it, <code>nurse</code> to administer it.</span></div></li>
            <li><div><b>Trigger a CDS card.</b><span>Order something the built-in rules object to — a renally-cleared drug on a patient with a low eGFR — and see the card interrupt the workflow.</span></div></li>
            <li><div><b>Query the same patient over FHIR.</b><span>From a notebook (or curl), <code>GET /fhir/Observation?patient=…&amp;code=http://loinc.org|2160-0</code> returns the creatinine results the card used.</span></div></li>
            <li><div><b>Ask the population question in Atlas.</b><span>Define the cohort — diabetics on metformin with eGFR under 45 — and generate it against the OMOP CDM.</span></div></li>
          </ol>
        </section>
      </main>
    </Layout>
  );
}
