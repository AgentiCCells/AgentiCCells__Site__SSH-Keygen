---
title: How to check: SSH Key Generator
description: How to check for yourself that this site sends your keys nowhere: the network panel, and the request list we recorded.
path: /how-to-check/
nav: How to check
order: 5
---
# How to check

You do not need to trust us. Your browser can show you every request this site makes.

## In your browser

1. Open [the tool](/en-gb/ssh-keygen/).
2. Open the browser's developer tools (F12, or Cmd+Option+I on a Mac) and choose the **Network** tab. Tick **Disable cache** and reload the page.
3. Select **Generate Key Pair**.
4. Look at the list. Every request goes to `{{DOMAIN}}`, and none is made when you select the button: the keys are made in the page.
5. In the **Application** or **Storage** tab, look under Cookies: there are none.

For a stronger check, load the tool, then switch off your network (or turn on flight mode) and make a key. It still works.

## What we recorded

Our privacy check loads every page in a headless Chromium browser, makes a key pair once, and records every request; it must pass before each release. The list below was recorded on the date shown.

{{REQUESTS}}
