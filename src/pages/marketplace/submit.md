---
title: Submit an extension
description: How to get a CDS service, SMART app, WintEHR module, lesson pack, OHDSI study or deployment recipe listed in the ExCITE marketplace.
---

# Submit an extension

A listing is one YAML file. Getting listed is one pull request. You never need an account anywhere but GitHub.

## What can be listed

| Type | What it is | Lightest install |
|---|---|---|
| `cds-service` | Any CDS Hooks 2.0 endpoint | Registered in WintEHR by URL, zero code |
| `smart-app` | A SMART on FHIR app | Launched from WintEHR via OAuth2/PKCE |
| `wintehr-module` | A WintEHR clinical module (backend + frontend pair) | An entry in `wintehr.modules.json` |
| `lesson` | Notebooks, optionally with InformaticsClassroom quizzes | An nbgitpuller link |
| `ohdsi` | A HADES study package, Atlas cohort set, or Broadsea profile | A Compose profile or an R package |
| `deployment` | Terraform / Ansible / cloud-init for a campus setup | Whatever your recipe needs |

## The process

1. **Fork** the site repository and add `marketplace/<your-id>.yml`. The filename is the URL slug: lowercase, digits and hyphens.
2. **Fill in the manifest.** Required: `name`, `type`, `summary`, `description`, `repo`, `plugs_into`, `maintainers`, `license`, `tier: community`. Screenshot optional but strongly encouraged.
3. **Open a pull request.** CI validates the file against [`marketplace/schema.json`](https://github.com/ExCITE-Informatics-Platform/excite-informatics-platform.github.io/blob/main/marketplace/schema.json) and checks that the repository URL resolves.
4. **One maintainer review** confirms the description is accurate, a licence is present, and the repo is public. A WintEHR module that registers backend routes (`adds_backend_routes: true`) gets a second look. Then it merges and the site rebuilds.

## Tiers

- **Core** — maintained in the ExCITE organisation and shipped with the platform.
- **Community** — listed after the review above. No functional guarantee is implied.
- **Verified** — a maintainer has installed it against the current release. The badge carries the date and lapses at the next release until re-checked. Ask for verification in your PR or afterwards in an issue.

## A complete manifest

```yaml
# marketplace/wintehr-module-oncology.yml
name: Oncology Module
type: wintehr-module
summary: Chemotherapy ordering, regimen templates and toxicity flowsheets.
description: |
  Adds an **Oncology** workspace tab to WintEHR with regimen-based ordering,
  cycle tracking and CTCAE toxicity grading, all persisted as FHIR resources.
repo: https://github.com/example-university/wintehr-module-oncology
install: 'git+https://github.com/example-university/wintehr-module-oncology@v1.2'
plugs_into: [WintEHR]
compatible_with: ["WintEHR >= 1.0"]
maintainers:
  - name: Example University Informatics Group
    github: example-university
license: Apache-2.0
tier: community
adds_backend_routes: true
screenshot: /img/marketplace/oncology.png
tags: [oncology, cpoe, flowsheets]
added: 2026-09-11
```

## Keeping a listing alive

Listings whose repository stops resolving, or whose maintainer is unreachable for 90 days, are marked `archived: true`. They stay visible but drop out of the default search. Reopen a PR to un-archive.

## The index other tools read

Every build also publishes [`/marketplace/index.json`](pathname:///marketplace/index.json), the same listings as JSON. The field names above are a contract: WintEHR's `sync-modules.py` may read this index directly in future, so they won't be renamed without a version bump to the schema.
