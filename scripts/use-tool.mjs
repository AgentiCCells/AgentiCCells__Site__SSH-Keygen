// Uses the SSH Key Generator once, for scripts/privacy-check.mjs: makes a key pair and checks it with ssh-keygen.
// Returns a short note for the request list. Written by conductor.tools@AgentiCCells.dinis, 2026-12-01. Apache-2.0.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
export default async function use(page) {
  await page.fill('#comment', 'check@example.com');
  await page.click('#generate-btn');
  await page.waitForFunction(() => document.getElementById('private-key').value.includes('END OPENSSH PRIVATE KEY'), null, { timeout: 15000 });
  const pub = await page.inputValue('#public-key');
  const priv = await page.inputValue('#private-key');
  // The private key must load in ssh-keygen and give back the same public key.
  const dir = mkdtempSync(join(tmpdir(), 'keycheck-'));
  try {
    writeFileSync(join(dir, 'k'), priv, { mode: 0o600 });
    const derived = execFileSync('ssh-keygen', ['-y', '-f', join(dir, 'k')], { encoding: 'utf8' }).trim().split(' ').slice(0, 2).join(' ');
    if (derived !== pub.split(' ').slice(0, 2).join(' ')) throw new Error('ssh-keygen derived a different public key');
  } finally { rmSync(dir, { recursive: true, force: true }); }
  return 'made one Ed25519 key pair; ssh-keygen read the private key and derived the same public key';
}
