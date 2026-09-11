import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import gh from '../data/github.json';

// Active projects are hand-curated here; the needs list is fetched from GitHub in CI.
const projects = [
  { name: 'FHIR → OMOP ETL', status: 'Open design', repo: 'WintEHR / Broadsea',
    text: 'Today the bridge between the EHR and the research platform is user-built. A reference ETL from WintEHR\'s HAPI FHIR store into Broadsea\'s OMOP CDM would let a course move from a chart to a cohort with the same patients.' },
  { name: 'OpenEMR integration', status: 'Exploratory', repo: 'openemr (fork)',
    text: 'The organisation carries an OpenEMR fork. The question is whether a second, production-grade EHR belongs in the teaching stack, and what it would teach that WintEHR does not.' },
  { name: 'New course tracks', status: 'Ongoing', repo: 'InformaticsCourses',
    text: 'The FHIR, CDS and OHDSI tracks exist. Terminology (UMLS, SNOMED mapping), imaging informatics over the DICOM viewer, and SMART app development are the obvious next ones.' },
  { name: 'Hosted demo instances', status: 'Needs funding', repo: 'Platform',
    text: 'One VM running WintEHR and Atlas with a nightly reset would let evaluators try the platform without deploying it. Roughly a small cloud VM per month.' },
];

export default function Projects() {
  return (
    <Layout title="Projects & needs" description="What the ExCITE team is working on, and where help is wanted across the organisation's repositories.">
      <main className="ex-wrap" style={{ paddingBlock: '3rem 4rem' }}>
        <div className="ex-eyebrow">Community</div>
        <h1 style={{ fontSize: '2.4rem', margin: '0.4rem 0 0.6rem' }}>Projects &amp; needs</h1>
        <p className="ex-lede">Where the platform is going, and the specific places another pair of hands would land.</p>

        <div className="two-col" style={{ marginTop: '2rem' }}>
          <div>
            <h2 style={{ fontSize: '1.4rem' }}>Active projects</h2>
            {projects.map((p) => (
              <div className="project" key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <div className="meta">{p.status} · {p.repo}</div>
              </div>
            ))}
          </div>
          <div>
            <h2 style={{ fontSize: '1.4rem' }}>Help wanted</h2>
            {gh.helpWanted.length ? gh.helpWanted.map((i) => (
              <a className="issue" key={i.url} href={i.url}>
                <div>{i.title}<div style={{ fontSize: '0.8rem', color: 'var(--ex-ink-2)' }}>{i.repo}</div></div>
                <span className="ex-num">#{i.number}</span>
              </a>
            )) : (
              <p style={{ color: 'var(--ex-ink-2)', fontSize: '0.95rem' }}>
                No issues are labelled <code>help wanted</code> across the organisation right now. This list refreshes on every site build; browse
                {' '}<a href="https://github.com/issues?q=org%3AExCITE-Informatics-Platform+is%3Aissue+is%3Aopen">all open issues</a> instead.
              </p>
            )}
            <h3 style={{ fontSize: '1.1rem', marginTop: '2rem' }}>Pilot partners</h3>
            <p style={{ fontSize: '0.95rem', color: 'var(--ex-ink-2)' }}>
              Running an informatics course at another institution and want to try the platform for a term? <Link to="/about/support">Get in touch</Link> — a second deployment outside Johns Hopkins is the most useful thing the project could have right now.
            </p>
          </div>
        </div>
      </main>
    </Layout>
  );
}
