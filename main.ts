// Writes the entry program (a Node CSV deduper, main.mjs) to
// /output/entry.txt, or to the path given as argv[2].
import { writeFileSync } from 'node:fs';

const entry = String.raw`// Fastest CSV dedupe: one pass, native indexOf line scan — no
// split() array of every row, no field parsing, whole-line rows.
// One Set lookup per row (add + size check beats has + add).
// Header written once unchanged, never added to the Set. The
// loop ends at the final newline, ignoring one trailing empty
// line; every output line ends in '\n'.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const name = readdirSync('/input').find(f => f.endsWith('.in'));
const text = readFileSync('/input/' + name, 'utf8');
const seen = new Set();
let out = '', i = 0, header = true;
while (i < text.length) {
  let e = text.indexOf('\n', i);
  if (e < 0) e = text.length;
  const row = text.slice(i, e);
  if (header) { out += row + '\n'; header = false; }
  else {
    const size = seen.size;
    seen.add(row);
    if (seen.size !== size) out += row + '\n';
  }
  i = e + 1;
}
writeFileSync('/output/' + name.slice(0, -3) + '.out', out);
`;

// Gate self-check: 1-1000 chars, not only whitespace.
if (entry.length < 1 || entry.length > 1000 || !entry.trim())
  throw new Error('entry outside gate: ' + entry.length + ' chars');
writeFileSync(process.argv[2] ?? '/output/entry.txt', entry);
