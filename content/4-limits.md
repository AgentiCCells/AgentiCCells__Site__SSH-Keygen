---
title: Limits: SSH Key Generator
description: What the SSH Key Generator does not do: no passphrase, Ed25519 only, and it needs a browser with Ed25519 in the Web Crypto API.
path: /limits/
nav: Limits
order: 4
---
# Limits

- **No passphrase.** The private key is saved without a passphrase (cipher `none`). Anyone who gets the file can use it. Add one straight away with `ssh-keygen -p -f ~/.ssh/id_ed25519`.
- **Ed25519 only.** It does not make RSA or ECDSA keys. Some older servers and devices accept only RSA keys.
- **Your browser must support Ed25519** in the Web Crypto API. Support was added to browsers at different times, and some older versions lack it. If yours does not have it, the tool shows an error instead of keys; try updating the browser or using another one.
- **Secure page only.** The Web Crypto API works only on HTTPS pages (or `localhost`), which this site is.
- **The comment is in the public key only.** The private key's own comment field is left empty.
- **The key is only as safe as your device.** If your computer or browser is compromised, any key made on it may be too. That is true of `ssh-keygen` as well.
- **The clipboard is shared.** Copying the private key puts it on your clipboard, where other apps can read it. Download is safer.
