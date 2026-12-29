# ec2-github-runner — Claude conventions

## Commit style

- **Conventional Commits**: `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, etc. Lowercase summary, no trailing period.
- **Do not append `Co-Authored-By: Claude …` trailers.** Commits authored by the user via Claude should look like the user's own commits.
- Bundle related changes into one commit; split unrelated changes into separate commits.

## Releases

release-please opens a release PR after each merge to `main` that needs a release. Merging it creates the `vX.Y.Z` tag and the GitHub release, and moves the major tag (`v4`). Do not create tags or edit `CHANGELOG.md` by hand.

- The PR title becomes the commit subject, and its type decides the version: `fix` is a patch, `feat` is a minor, `!` is a major. Other types do not release.
- Anything that changes `dist/` or `action.yml` must be `fix` or `feat`, or users never get it.
- Before you merge the release PR, wait until `Package` and `Release` have finished on `main`. Otherwise the release can have an old `dist/`.

## Supported OS scope

This action targets **yum-based Linux only** (Amazon Linux 2023 tested baseline; AL2 / RHEL family in principle). The bootstrap in `src/aws.js` hardcodes `yum`, `useradd`, `sudo`, `bash`, and a tmpfs `/tmp` (`mount -o remount,size=1G /tmp`). Debian, Ubuntu, Alpine, and other non-yum distros are explicitly out of scope.

When reviewing or editing `userData` in `src/aws.js`:

- Do not propose apt/apk fallbacks, package-manager detection, or other cross-distro portability shims.
- Do not flag hardcoded `yum install` lines as a portability concern — that's the documented contract.
- See the `> [!IMPORTANT]` callout at the top of `README.md` for the user-facing version of this policy.

## Build artifact

`dist/index.js` is a committed `@vercel/ncc` bundle of `src/index.js`. Whenever you change anything under `src/` or modify `package.json` dependencies, rebuild before committing:

```
npm run package
```

CI's `verify-dist` job will fail the PR if `dist/` drifts from a clean build. The one exception is a Dependabot PR that changes only `package.json`/`package-lock.json`: drift there is a warning, because Dependabot cannot rebuild `dist/` and `package.yml` rebuilds and commits it on `main` after merge.

## Tests

`npm test` runs Jest against everything under `tests/`. All 52 existing tests must keep passing. New behavior in `src/` should land with a matching test in `tests/`.

## Dependencies

The project deliberately runs lean — `lodash` was removed in favor of native JS. Before adding a new runtime dependency, check whether 5–10 lines of native code would do; the bundle ships in `dist/` on every action invocation, so weight matters.
