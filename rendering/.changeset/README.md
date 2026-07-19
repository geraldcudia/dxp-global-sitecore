# Changesets

Use Changesets to track release intent for `rendering` in GitFlow.

## Basic usage

- Add a release note in feature branch:
  - `npm run changeset`
- Check pending release plan:
  - `npm run release:status`
- Apply version updates on release branch:
  - `npm run release:version`

For this repository, Changesets is used for version/changelog/tag governance first.
Publishing to a package registry is intentionally not required.
