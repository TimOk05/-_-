import { readFile, access } from 'node:fs/promises';
import assert from 'node:assert/strict';
const html = await readFile('index.html','utf8');
assert.match(html, /lang="en-GB"/);
assert.match(html, /name="robots" content="noindex, nofollow"/);
assert.equal((html.match(/<h1\b/g) || []).length, 1);
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);
assert.equal(new Set(ids).size, ids.length, 'Duplicate IDs');
for (const [, target] of html.matchAll(/(?:src|href)="([^"#][^"]*)"/g)) {
  if (!/^(?:https?:|data:)/.test(target)) await access(target);
}
for (const [, anchor] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(anchor), `Missing anchor ${anchor}`);
assert.ok(!html.includes('action='), 'The concept must not submit forms externally');
console.log('Checked local assets, anchors, document semantics and demo indexing policy.');
