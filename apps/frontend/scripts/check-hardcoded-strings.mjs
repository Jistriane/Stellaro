#!/usr/bin/env node
/**
 * Detect user-facing hardcoded strings that bypass next-intl.
 *
 * The scanner inspects JSX text nodes and user-facing literal props in
 * src/app and src/components. Brand names and technical tokens are ignored.
 * Existing legacy debt is tracked in a baseline file so new hardcoded strings
 * fail CI (use --update-baseline only when intentionally reducing debt).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcRoot = path.join(root, 'src');
const baselinePath = path.join(root, 'scripts', 'hardcoded-strings-baseline.json');

const ALLOWLIST = new Set([
  'Stellaro',
  'Stellar',
  'Testnet',
  'Mainnet',
  'XLM',
  'USDC',
  'USDT',
  'BRL',
  'USD',
  'EUR',
  'BTC',
  'ETH',
  'STLT',
  'RWA',
  'KYC',
  'AML',
  'PIX',
  'DAO',
  'SSI',
  'VC',
  'API',
  'SDK',
  'MVP',
  'FAQ',
  'TVL',
  'LTV',
  'APR',
  'APY',
  'ID',
  'TX',
  'NFT',
  'OK',
  'EN',
  'PT',
  'v4',
  'v4.0',
  '0.1.0',
  'Stellaro background',
  'Stellaro logo',
  'Avatar',
  'Profile',
  'Compliance Status',
  'Promise',
]);

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '__tests__' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.endsWith('.tsx')) out.push(full);
  }
  return out;
}

function stripComments(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:])\/\/.*$/gm, '$1');
}

function isAllowed(text) {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return true;
  if (clean.length < 2) return true;
  if (/^[\d\s.,:%+\-–—/()]+$/.test(clean)) return true;
  if (ALLOWLIST.has(clean)) return true;
  // Technical tokens, URLs, code snippets are not user-facing copy.
  if (/^[A-Za-z0-9_.:/@#%-]+$/.test(clean) && !/[a-z]{3,}\s+[a-z]{2,}/.test(clean)) {
    const words = clean.split(/[^A-Za-z]+/).filter(Boolean);
    if (words.every((w) => ALLOWLIST.has(w) || /^[A-Z0-9_]+$/.test(w))) return true;
  }
  if (/^(https?:\/\/|mailto:)/.test(clean)) return true;
  return false;
}

function scanFile(file) {
  const relative = path.relative(root, file).replace(/\\/g, '/');
  const source = stripComments(fs.readFileSync(file, 'utf8'));
  const lines = source.split('\n');
  const findings = [];
  const textPattern = />([^<>{}]*[A-Za-zÀ-ÿ][^<>{}]*)</g;

  let match;
  while ((match = textPattern.exec(source)) !== null) {
    const text = match[1].replace(/\s+/g, ' ').trim();
    if (!text || isAllowed(text)) continue;
    // Ignore plain attribute text accidentally captured across multi-line tags.
    if (/[=]/.test(text)) continue;
    const line = source.slice(0, match.index).split('\n').length;
    findings.push({ file: relative, line, text, kind: 'jsx-text' });
  }

  const attrPattern = /(?:placeholder|title|alt|aria-label|label)\s*=\s*"([^"]*[A-Za-zÀ-ÿ][^"]*)"/g;
  while ((match = attrPattern.exec(source)) !== null) {
    const text = match[1].replace(/\s+/g, ' ').trim();
    if (!text || isAllowed(text)) continue;
    const line = source.slice(0, match.index).split('\n').length;
    findings.push({ file: relative, line, text, kind: 'literal-prop' });
  }
  void lines;
  return findings;
}

const files = [...walk(path.join(srcRoot, 'app')), ...walk(path.join(srcRoot, 'components'))];
const findings = files.flatMap(scanFile);
const keys = [...new Set(findings.map((f) => `${f.file}:${f.text}`))].sort();

const updateBaseline = process.argv.includes('--update-baseline');
const strict = process.argv.includes('--strict');

if (updateBaseline) {
  fs.mkdirSync(path.dirname(baselinePath), { recursive: true });
  fs.writeFileSync(baselinePath, JSON.stringify(keys, null, 2) + '\n');
  console.log(`hardcoded-strings baseline updated: ${keys.length} entries`);
  process.exit(0);
}

let baseline = [];
if (fs.existsSync(baselinePath)) {
  baseline = JSON.parse(fs.readFileSync(baselinePath, 'utf8'));
}
const baselineSet = new Set(baseline);
const newFindings = findings.filter((f) => !baselineSet.has(`${f.file}:${f.text}`));

console.log(`hardcoded-strings scan: ${findings.length} findings (${keys.length} unique, ${newFindings.length} new vs baseline)`);
if (newFindings.length > 0) {
  for (const finding of newFindings.slice(0, 50)) {
    console.error(`  ${finding.file}:${finding.line} [${finding.kind}] ${JSON.stringify(finding.text)}`);
  }
  if (newFindings.length > 50) {
    console.error(`  ... and ${newFindings.length - 50} more`);
  }
  if (strict) process.exit(1);
}
process.exit(0);
