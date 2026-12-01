---
title: SSH Key Generator: make an Ed25519 key pair in your browser
description: Make an Ed25519 SSH key pair in your browser. The private key is made on your device and is never sent anywhere. No tracking, no cookies, no ads.
path: /
nav: Home
order: 1
---
# SSH Key Generator

Make an Ed25519 SSH key pair in your browser. The keys are made on your device by your browser's own cryptography, and this site never sees them.

**[Open the tool](/en-gb/ssh-keygen/)**

## What it does

- Makes a new Ed25519 key pair with one click.
- Gives you the public key in the one-line `authorized_keys` format, ready to paste into GitHub, GitLab or a server.
- Gives you the private key in the OpenSSH format that `ssh` reads, as text you can copy or download as `id_ed25519`.
- Shows the public key's SHA256 fingerprint, the same form `ssh-keygen -l` prints.

## What it does not do

- It does not put a passphrase on the private key. See [Limits](/limits/) for how to add one.
- It does not make RSA or ECDSA keys.

## Read more

- [How to use it](/how-to-use/), step by step.
- [How it works](/how-it-works/), with links to the code.
- [How to check](/how-to-check/) that nothing leaves your device.
- [Frequently asked questions](/faq/).

The tool comes from the open-source [SGraph-AI__Tools](https://github.com/the-cyber-boardroom/SGraph-AI__Tools) project (Apache-2.0). This site copies it at a fixed commit, removes anything that loads from another host, and adds this documentation.
