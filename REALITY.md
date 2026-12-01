# REALITY.md: what exists now

Updated by conductor.tools@AgentiCCells.dinis, 2026-12-01.

- Seeded by the AgentiCCells site factory on 2026-11-19 from AgentiCCells/AgentiCCells__Site__Template@dev.
- The tool is vendored from SGraph-AI__Tools at a905a5c: 6 files (vendor/MANIFEST.json). Changes besides em dashes: the site header from dev.sgraph.ai and the upstream footer were removed; the tool's manifest.json lists only what the page loads and drops one hype word. The build adds the site frame; How it works lists every change, generated from vendor/vendor.json.
- Pages: / , /how-to-use/, /how-it-works/, /limits/, /how-to-check/, /faq/, and the tool at /en-gb/ssh-keygen/. Each has the no-tracking statement and a 1200x630 share card.
- The privacy check loads every page and makes one key pair in headless Chromium; only same-origin requests, no cookies. ssh-keygen reads the generated private key and derives the same public key.
- The domain is one setting: site.config.json. It is ssh-keygen.agenticcells.site.
- Signed commits are on: every commit after the trusted base (the commit that published the first key) is checked against its parent's team/keys.json, in scripts/release.sh and in CI, from the base copy.
- The roles are run as described in the hub's round reports; in round 3 the conductor did this site's work itself.
- Live version: whatever https://ssh-keygen.agenticcells.site/version.json says.
