// Expected SHA-256 sums for actions/runner tarballs, keyed by
// `${arch}-${version}`.
//
// Why hardcoded: actions/runner doesn't publish per-tarball .sha256
// sidecar files (see ec2-github-runner#20 for the empirical proof —
// `curl -fsSL <tarball>.sha256` returns 404 and killed the Phase 4
// bootstrap under `set -euo pipefail`). Hashes ARE published in the
// release body as HTML-comment-wrapped markdown, but parsing that
// at boot time means an api.github.com round trip on every runner
// start and hits the unauth rate limit quickly at org scale.
//
// Maintenance: this table is bumped automatically. The weekly
// `Bump actions/runner` workflow (.github/workflows/bump-runner.yml)
// opens a PR via `scripts/bump-runner.js`, which adds the matching
// hashes here from the release body at
// https://github.com/actions/runner/releases/tag/v<version> and
// rebuilds dist. For a manual/hotfix bump, run
// `node scripts/bump-runner.js <version>` (no auto-merge — a human
// reviews the PR). The `verify-runner-url` CI job cross-checks every
// entry against the live release body on every PR, so a drift between
// this table and upstream is caught at code-review time, not at runtime.
//
// Sources:
//   https://github.com/actions/runner/releases/tag/v2.339.1
//   https://github.com/actions/runner/releases/tag/v2.339.0
//   https://github.com/actions/runner/releases/tag/v2.338.2
//   https://github.com/actions/runner/releases/tag/v2.338.1
//   https://github.com/actions/runner/releases/tag/v2.338.0
//   https://github.com/actions/runner/releases/tag/v2.337.0
//   https://github.com/actions/runner/releases/tag/v2.336.0
//   https://github.com/actions/runner/releases/tag/v2.335.1

const CHECKSUMS = {
  'x64-2.339.1':   '54f810059f43463d2caf9d57fec2fc04fab8f57fd207c6d77be57ff7f07ba11f',
  'arm64-2.339.1': 'e281e58381a03c67a5f4387b0323ac57c879e24872a46e14570b1ef0690f49d0',
  'x64-2.339.0':   'f0838d46be1acab720e7d01fdb60ff7b3b5b6c763c3de9d045aadfcbbb4a1599',
  'arm64-2.339.0': 'e129f0ffb318df105d5bfe077981e1e064fda500be5e9f115574f490d0e21429',
  'x64-2.338.2':   'baebf204307bac6193480852732f0aba2ae97b6c5597c244f4d5558390147c40',
  'arm64-2.338.2': '670adb2f268fe21dcbb58b3db0e0aa9d5b3bddfe2c651481336e561ff86de945',
  'x64-2.338.1':   '08e9ccb3604d2462c24b5e33604dc30810296ca15cc65f23cffd4317eb144c37',
  'arm64-2.338.1': '475e0c149fd3b611610127b9664ba5bacf5c6928795cc448ab520bb5f324bede',
  'x64-2.338.0':   'af4b794c1bc41d73d40535e3fe092a39f9679cd8d965954c2aca25a05ca41d32',
  'arm64-2.338.0': '628b4a7258487b80c1d3c221095a7ded349f5ae0175fd3dfab708d07428f041b',
  'x64-2.337.0':   '70920811a4f8ad4328818682bca5c6469c1c942fab52448868071d0063816613',
  'arm64-2.337.0': '9b1dc70626422526e3c94767cf024896beb15da5342a3f4819bf2feac13e0393',
  'x64-2.336.0':   '04cf0be1aff4c3ec3554466c39124ca250e3effd8873bb7e8d68535aa9505d5d',
  'arm64-2.336.0': '58b758e420b87093fbd4bfddd368074960053e2f1388f01848c82624b90f27d1',
  // v2.335.1 — pinned default as of 2026-06-17. Bumped from 2.333.1, which
  // GitHub stops allowing to run jobs on 2026-06-23.
  'x64-2.335.1':   '4ef2f25285f0ae4477f1fe1e346db76d2f3ebf03824e2ddd1973a2819bf6c8cf',
  'arm64-2.335.1': '6d1e85bfd1a506a8b17c1f1b9b57dba458ffed90898799aaa9f599520b0d9207',
};

function lookup(arch, version) {
  return CHECKSUMS[`${arch}-${version}`] || null;
}

module.exports = {
  CHECKSUMS,
  lookup,
};
