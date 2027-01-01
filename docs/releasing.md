# Releasing the portfolio

## Before

- The version, commit and tag rules are in [standards.md](standards.md); `node scripts/check-standards.mjs` passes.
- Only the owner publishes, or someone the owner asked.

## Publish

1. On a branch, set `version` in `package.json`. Commit: `chore(release): new version X.Y.Z`.
2. Merge it into `main`. That push publishes the site ([deploy.md](deploy.md)).
3. Create the tag and the release on that commit:
   `gh release create vX.Y.Z --target <full commit sha> --title vX.Y.Z --generate-notes`.

Rollback: [deploy.md](deploy.md).
