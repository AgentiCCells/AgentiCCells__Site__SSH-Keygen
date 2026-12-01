# Notes for the SGraph-AI__Tools team

Changes that could go back upstream. We never push to SGraph-AI__Tools; a person passes these on.

1. **The site header loads from another host.** `en-gb/ssh-keygen/index.html` loads `sg-site-header.js` from dev.sgraph.ai, so the page contacts a second host on every visit. Serving it from the same origin would keep the page to one host.
2. **The fingerprint does not wrap at phone width.** `.fingerprint` in `en-gb/ssh-keygen/index.html` overflows a 375px screen by about 10px. `overflow-wrap: anywhere` fixes it.
3. **No passphrase.** The private key is written with cipher `none`. An optional passphrase (bcrypt KDF and aes256-ctr, as `ssh-keygen` does) would make the download safer.
4. **The private key's comment is empty.** The comment goes into the public key only; `ssh-keygen` puts it in both.
