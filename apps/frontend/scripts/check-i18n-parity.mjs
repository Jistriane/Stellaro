import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function flat(obj, prefix = '') {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? prefix + '.' + k : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      Object.assign(out, flat(v, key));
    } else {
      out[key] = v;
    }
  }
  return out;
}

const pt = flat(JSON.parse(fs.readFileSync(path.join(root, 'messages/pt.json'), 'utf8')));
const en = flat(JSON.parse(fs.readFileSync(path.join(root, 'messages/en.json'), 'utf8')));
const ptKeys = new Set(Object.keys(pt));
const enKeys = new Set(Object.keys(en));
const missingInPt = [...enKeys].filter((k) => !ptKeys.has(k));
const missingInEn = [...ptKeys].filter((k) => !enKeys.has(k));

if (missingInPt.length > 0 || missingInEn.length > 0) {
  console.error('i18n parity failed:', { missingInPt, missingInEn });
  process.exit(1);
}
console.log('i18n parity OK: ' + ptKeys.size + ' keys in pt-BR and en');
