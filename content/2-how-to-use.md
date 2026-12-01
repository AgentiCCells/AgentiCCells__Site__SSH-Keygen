---
title: How to use: SSH Key Generator
description: Step by step: make an Ed25519 SSH key pair in your browser, save it, add a passphrase and use it with GitHub or a server.
path: /how-to-use/
nav: How to use
order: 2
---
# How to use it

## Make the keys

1. Open [the tool](/en-gb/ssh-keygen/).
2. Optional: type a comment, such as your email address or the name of the computer. It is added to the end of the public key so you can tell keys apart later.
3. Select **Generate Key Pair**. The public key, its fingerprint and the private key appear below.

## Save the private key

1. Select **Download** under Private Key. Your browser saves a file called `id_ed25519`.
2. Move it into your SSH folder and make it readable only by you. On macOS or Linux:

```
mkdir -p ~/.ssh
mv ~/Downloads/id_ed25519 ~/.ssh/id_ed25519
chmod 600 ~/.ssh/id_ed25519
```

3. Add a passphrase, because the tool makes the key without one:

```
ssh-keygen -p -f ~/.ssh/id_ed25519
```

4. Check the key loads and matches the public key the tool showed:

```
ssh-keygen -y -f ~/.ssh/id_ed25519
```

## Use the public key

- **GitHub or GitLab:** copy the public key and paste it into the SSH keys page of your account settings.
- **A server:** add the public key as one line to `~/.ssh/authorized_keys` on the server.

## When you are done

Close the tab. The keys exist only in that page until you copy or download them; nothing is stored by this site.
