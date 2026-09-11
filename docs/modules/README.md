Module documentation is mirrored here by `scripts/sync-docs.sh` (run nightly in CI and
before local builds). Each module gets `docs/modules/<module>/` with its README as
`index.md` plus its `docs/` folder. The mirrored folders are git-ignored: the module
repositories are the source of truth.
