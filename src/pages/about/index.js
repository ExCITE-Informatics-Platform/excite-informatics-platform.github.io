import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function About() {
  return (
    <Layout title="About" description="Where ExCITE came from, what it is for, how it is governed and licensed.">
      <main className="ex-wrap" style={{ paddingBlock: '3rem 4rem' }}>
        <div className="ex-eyebrow">About</div>
        <h1 style={{ fontSize: '2.4rem', margin: '0.4rem 0 0.6rem' }}>Educators&rsquo; Clinical Informatics Training Environment</h1>
        <div className="ex-prose">
          <p className="ex-lede">ExCITE exists because most healthcare IT education means reading specifications. The platform is the other way round: a working EHR, a working research stack, and a classroom around them, so students learn FHIR by placing an order and OMOP by generating a cohort.</p>

          <h2 style={{ fontSize: '1.5rem', marginTop: '2.5rem' }}>Origin</h2>
          <p>The platform was built for biomedical informatics education at Johns Hopkins University, where it runs the FHIR and clinical-decision-support coursework and was demonstrated at AMIA 2025. The organisation&rsquo;s stated aim is broader: to build a community that helps universities anywhere stand up an informatics program without building the tooling from scratch.</p>

          <h2 style={{ fontSize: '1.5rem', marginTop: '2.5rem' }}>Governance</h2>
          <p>A small core team maintains the five platform modules and decides what enters the <b>Core</b> tier. Community contributions follow each module&rsquo;s <code>CONTRIBUTING.md</code>; marketplace listings follow the <Link to="/marketplace/submit">submission process</Link>. Decisions that affect more than one module are discussed as issues on the <a href="https://github.com/ExCITE-Informatics-Platform/ExCITE">ExCITE</a> umbrella repository.</p>

          <h2 style={{ fontSize: '1.5rem', marginTop: '2.5rem' }}>Licensing</h2>
          <p>ExCITE-authored modules — WintEHR, JupyterHubClassroom, InformaticsCourses and the Broadsea deployment configuration — are released under the Apache License 2.0. The platform stands on OHDSI Broadsea (Apache 2.0), HAPI FHIR (Apache 2.0), JupyterHub and nbgitpuller (BSD 3-Clause) and Synthea (Apache 2.0). OMOP vocabularies are downloaded separately from Athena under their own terms.</p>
          <p><b>Synthetic data only.</b> Every module ships with Synthea-generated patients and deliberately simple demo authentication. Nothing in the platform is intended to hold real patient information.</p>

          <h2 style={{ fontSize: '1.5rem', marginTop: '2.5rem' }}>Code of conduct</h2>
          <p>Participation is expected to be harassment-free for everyone. The full text is in the ExCITE repository&rsquo;s <a href="https://github.com/ExCITE-Informatics-Platform/ExCITE/blob/main/CONTRIBUTING.md#code-of-conduct">contributing guide</a>; reports go to the project maintainers.</p>

          <p style={{ marginTop: '2.5rem' }}><Link to="/about/team">Team &amp; contributors →</Link><br /><Link to="/about/support">Support the project →</Link></p>
        </div>
      </main>
    </Layout>
  );
}
