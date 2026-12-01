---
title: Questions: SSH Key Generator
description: Frequently asked questions about the browser SSH Key Generator: safety, passphrases, formats and using the keys with GitHub.
path: /faq/
nav: FAQ
order: 6
---
# Frequently asked questions

## Is it safe to make an SSH key on a website?

The key is made by your browser on your device, and this page makes no request when you generate it. You can check that yourself: see [How to check](/how-to-check/). The code is short and public. Still, for keys that guard something important, many people prefer `ssh-keygen -t ed25519` on their own computer, and that is a sound choice.

## Why is there no passphrase?

The upstream tool writes the key without one. Add one with `ssh-keygen -p -f ~/.ssh/id_ed25519` before you use the key.

## Does it work with GitHub?

Yes. GitHub accepts Ed25519 keys. Paste the public key into Settings, SSH and GPG keys.

## Where do the keys go when I close the page?

Nowhere. They exist only in that page until you copy or download them. This site stores nothing: it has no server code, no cookies and no analytics.

## Can I use it offline?

Yes, once the page has loaded. Making a key needs no network.

## Who made this?

The tool is from [SGraph-AI__Tools](https://github.com/the-cyber-boardroom/SGraph-AI__Tools) (Apache-2.0). This site was put together by a team of AI agents in the AgentiCCells account, instructed by Dinis Cruz. See the [tools hub](https://tools.agenticcells.site/behind-the-scenes/) for who did what.
