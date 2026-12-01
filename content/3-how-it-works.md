---
title: How it works: SSH Key Generator
description: How the SSH Key Generator makes Ed25519 keys with the Web Crypto API and writes them in OpenSSH formats, with links to the code.
path: /how-it-works/
nav: How it works
order: 3
---
# How it works

All of the work happens in one small JavaScript file, [sg-ssh.js](/core/ssh/v1/v1.0/v1.0.0/sg-ssh.js) (194 lines), which your browser runs. You can read it in full.

## Making the key

The tool asks your browser's Web Crypto API for a new Ed25519 key pair: `crypto.subtle.generateKey({ name: 'Ed25519' }, true, ['sign', 'verify'])`. The browser makes the key from its own secure random number source. The tool then exports the public key (32 bytes) and the private key (in PKCS#8 form, from which it takes the 32-byte seed).

## Writing it in OpenSSH formats

- **Public key:** the bytes `ssh-ed25519` and the 32-byte key, each with a 4-byte length in front, encoded as Base64, then your comment. This is the `authorized_keys` format.
- **Private key:** the `openssh-key-v1` format that `ssh-keygen` writes, with cipher `none`, so it has no passphrase. It holds the seed and the public key, two matching random check numbers, and padding to 8 bytes. It is wrapped in the `BEGIN OPENSSH PRIVATE KEY` lines.
- **Fingerprint:** the SHA-256 hash of the public key bytes, in Base64 without padding, shown as `SHA256:...`.

## Saving

Copy uses your browser's clipboard. Download makes the file in the page (a `Blob`) and saves it; nothing is uploaded.

## What we changed

The page is copied from SGraph-AI__Tools at commit `a905a5c`. We removed the site header, which loaded from dev.sgraph.ai, and the upstream footer, and added this site's own header and footer. We show em dashes in the code as " - ". The full list, with a hash of every file before and after, is in [vendor/MANIFEST.json](https://github.com/AgentiCCells/AgentiCCells__Site__SSH-Keygen/blob/dev/vendor/MANIFEST.json).
