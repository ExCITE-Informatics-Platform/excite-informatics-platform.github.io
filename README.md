# ExCITE website

Public site for **ExCITE — Educators' Clinical Informatics Training Environment**, built with
[Docusaurus](https://docusaurus.io/) and deployed to GitHub Pages.

## This folder is meant to move

It is scaffolded here, inside the organisation's `.github` repository, so it could be reviewed
on a branch. GitHub serves an organisation site from a repository named
`excite-informatics-platform.github.io`, at the root URL. To launch:

1. Create the repository `ExCITE-Informatics-Platform/excite-informatics-platform.github.io`.
2. Copy this folder's contents to its root (the `.github/workflows/` inside it becomes the
   repository's workflows and starts running).
3. Push to `main`. `deploy.yml` enables Pages (source: GitHub Actions) on its first run, then builds and publishes; `sync-docs.yml` refreshes module docs
   nightly; `validate.yml` checks marketplace manifests on pull requests.

Nothing in the config depends on the folder's current location.

## Local development

```bash
npm install
bash scripts/sync-docs.sh      # optional: mirror module docs (needs network)
npm start                      # http://localhost:3000
npm run build                  # prebuild validates marketplace manifests
```

## Layout

| Path | What |
|---|---|
| `src/pages/` | Home, Platform, Marketplace, Demo, Projects, About — React pages |
| `src/data/modules.js` | The five modules: features, standards, resources. Edit here. |
| `src/data/github.json` | Contributors and help-wanted issues; regenerated in CI by `scripts/fetch-github.js` |
| `marketplace/*.yml` | One listing per file; `schema.json` is the contract |
| `plugins/marketplace/` | Reads the manifests, builds `/marketplace/<id>` pages and `/marketplace/index.json` |
| `docs/platform/` | Platform guides mirrored from the `ExCITE` repo |
| `docs/modules/` | Module docs mirrored by `scripts/sync-docs.sh` (git-ignored) |
| `blog/` | News, served at `/news` with RSS |
| `src/css/custom.css` | Design tokens: teal working colour, FHIR-ember accent, Source Serif 4 / IBM Plex |

## Configuration to set at launch

- `docusaurus.config.js → customFields.demo` — URLs of hosted WintEHR and Atlas instances, when they exist. The Demo page switches from "run it locally" to live buttons.
- `src/pages/about/team.js → core` — roles for the core team.
- `src/pages/projects.js → projects` — the active-projects list.
