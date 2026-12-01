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

1. Select **Download** under Private Key. The tool names the file `id_ed25519` (some browsers may add `.txt`; if so, remove it).
2. Check whether you already have a key with that name, because the next step must not replace it:

```
ls ~/.ssh/id_ed25519
```

If that file exists, use a new name, such as `id_ed25519_new`, in the commands below.

3. Move the key into your SSH folder and make it readable only by you. On macOS or Linux:

```
mkdir -p ~/.ssh
chmod 700 ~/.ssh
mv -n ~/Downloads/id_ed25519 ~/.ssh/id_ed25519
chmod 600 ~/.ssh/id_ed25519
```

4. Add a passphrase, because the tool makes the key without one:

```
ssh-keygen -p -f ~/.ssh/id_ed25519
```

5. Check the key loads. The first two parts of what it prints (`ssh-ed25519` and the long key) should match the public key the tool showed; the comment is not stored in the private key, so it is not printed:

```
ssh-keygen -y -f ~/.ssh/id_ed25519
```

## Use the public key

- **GitHub or GitLab:** copy the public key and paste it into the SSH keys page of your account settings.
- **A server:** add the public key as one line to `~/.ssh/authorized_keys` on the server.

## When you are done

Close the tab. The keys exist only in that page until you copy or download them; nothing is stored by this site.
