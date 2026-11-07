// The only web address in the scripts is the name of the SVG namespace, spelled once in scripts/lib/svgns.mjs. The plugin
// has no network code; this keeps the scripts that way.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ADDRESS = /https?:\/\//;

function modulesIn(dir) {
  const found = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...modulesIn(full));
    else if (entry.name.endsWith('.mjs')) found.push(full);
  }
  return found;
}

test('the only web address in the scripts is the name of the SVG namespace', () => {
  const scripts = modulesIn(path.join(ROOT, 'scripts'));
  assert.ok(scripts.length > 20, `only ${scripts.length} scripts were looked at`);
  const holding = scripts.filter((file) => ADDRESS.test(fs.readFileSync(file, 'utf8'))).map((file) => path.relative(ROOT, file));
  assert.deepEqual(holding.map((name) => name.replaceAll('\\', '/')), ['scripts/lib/svgns.mjs']);
});
