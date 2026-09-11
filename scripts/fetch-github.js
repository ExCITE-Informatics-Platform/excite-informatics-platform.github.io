#!/usr/bin/env node
// Refreshes src/data/github.json from the GitHub API: contributors across the
// organisation's repositories, and open issues labelled "help wanted".
// Runs in CI with GITHUB_TOKEN; falls back to the committed seed when offline.
const fs = require('fs');
const path = require('path');

const ORG = 'ExCITE-Informatics-Platform';
const REPOS = ['ExCITE', 'WintEHR', 'Broadsea', 'JupyterHubClassroom', 'InformaticsClassroom', 'InformaticsCourses'];
const OUT = path.join(__dirname, '..', 'src', 'data', 'github.json');
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'excite-site-build' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function gh(url) {
  const r = await fetch(url, { headers });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
}

(async () => {
  try {
    const byLogin = new Map();
    for (const repo of REPOS) {
      const list = await gh(`https://api.github.com/repos/${ORG}/${repo}/contributors?per_page=100`);
      for (const c of list) {
        if (c.type !== 'User') continue; // skip bots
        const e = byLogin.get(c.login) || { login: c.login, name: null, url: c.html_url, repos: [], commits: 0 };
        e.repos.push(repo); e.commits += c.contributions;
        byLogin.set(c.login, e);
      }
    }
    // Names are worth one extra call each; the list is short.
    for (const e of byLogin.values()) {
      try { e.name = (await gh(`https://api.github.com/users/${e.login}`)).name; } catch (_) { /* keep login */ }
    }
    const contributors = [...byLogin.values()].sort((a, b) => b.commits - a.commits).map(({ commits, ...rest }) => rest);

    const q = encodeURIComponent(`org:${ORG} is:issue is:open label:"help wanted"`);
    const issues = await gh(`https://api.github.com/search/issues?q=${q}&per_page=50`);
    const helpWanted = issues.items.map((i) => ({
      title: i.title, number: i.number, url: i.html_url,
      repo: i.repository_url.split('/').slice(-1)[0], updated: i.updated_at,
    }));

    fs.writeFileSync(OUT, JSON.stringify({ generated: new Date().toISOString(), contributors, helpWanted }, null, 2) + '\n');
    console.log(`github.json: ${contributors.length} contributors, ${helpWanted.length} help-wanted issues`);
  } catch (e) {
    console.warn(`fetch-github: ${e.message} — keeping the committed src/data/github.json`);
  }
})();
