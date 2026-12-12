// Compare the links actually rendered with the project PDFs shipped by Astro.
import { readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';

const artifacts = 'public/artifacts/initiatives';
const expected = readdirSync(artifacts, { recursive: true })
  .filter(path => path.endsWith('.pdf'))
  .map(path => '/artifacts/initiatives/' + path.replaceAll('\\', '/')).sort();
const html = readFileSync('dist/index.html', 'utf8');
const links = [...html.matchAll(/\bhref=["']([^"']+\.pdf)["']/gi)].map(m => m[1]);
assert.ok(expected.length, 'Missing source PDFs');
assert.deepEqual([...new Set(links)].sort(), expected, 'Project PDF links differ from public artifacts');
for (const link of expected) {
  const built = readFileSync('dist' + link);
  assert.equal(built.subarray(0, 5).toString(), '%PDF-', link);
  assert.ok(built.equals(readFileSync('public' + link)), link);
}
console.log(`Verified ${expected.length} linked project PDFs`);
