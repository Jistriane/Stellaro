#!/usr/bin/env python3
"""Stellaro CI guardrails: bilingual docs, no tracked secrets, no ElizaOS, Testnet-only policy."""
import json
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
DOCS = ROOT / '07-docs' / 'docs'
errors = []

# 1. Bilingual README + LICENSE
for req in ['README.md', 'README.pt-BR.md', 'LICENSE', '.env.example']:
    if not (ROOT / req).exists():
        errors.append(f'Missing required root file: {req}')

# 2. Block tracked .env files (except .env.example)
for bad in ['.env-dev', '.env-prod', 'apps/backend/.env-dev', 'mainnet_manifest_FINAL.env']:
    if (ROOT / bad).exists():
        errors.append(f'Forbidden env/manifest file present in repo: {bad}')

# 3. Block ElizaOS scripts/deps in root package.json (skip if no root package.json)
root_pkg = ROOT / 'package.json'
if root_pkg.exists():
    pkg = json.loads(root_pkg.read_text(encoding='utf-8'))
    for section in ('scripts', 'dependencies', 'devDependencies'):
        for k, v in pkg.get(section, {}).items():
            if 'eliza' in k.lower() or 'elizaos' in str(v).lower():
                errors.append(f'ElizaOS reference found in package.json [{section}]: {k}')

# 4. Block any ElizaOS reference in active code (apps/, contracts/, tools/, scripts/, docs/)
# Directories that are build output or dependency installs, not active source, are skipped.
# This script itself is excluded from the scan (its header mentions "ElizaOS" descriptively).
EXCLUDE_DIRS = ('node_modules', '.next', 'dist', 'build', 'out', '.turbo', '.expo', '.venv', 'target', 'coverage', 'archive')
SELF = pathlib.Path(__file__).resolve()
for scan_dir in ('03-backend/backend', '02-smart-contracts/contracts', '06-infra-devops/tools', '06-infra-devops/scripts', '07-docs/docs'):
    scan_root = ROOT / scan_dir
    if not scan_root.exists():
        continue
    exclude_args = sum((['--exclude-dir', d] for d in EXCLUDE_DIRS), [])
    result = subprocess.run(
        ['grep', '-rIl', '-i', 'elizaos', str(scan_root)] + exclude_args,
        capture_output=True, text=True,
    )
    if result.returncode == 0:
        for file_path in result.stdout.splitlines():
            if pathlib.Path(file_path).resolve() == SELF:
                continue
            errors.append(f'ElizaOS reference found in {file_path}')

# 4b. Explicit guard on legacy root/agent entry files (ElizaOS regression + no secrets)
for rel in ('07-docs/docs/Links Stellar.md',):
    guard_file = ROOT / rel
    if not guard_file.exists():
        continue
    content = guard_file.read_text(encoding='utf-8', errors='ignore').lower()
    if 'elizaos' in content or 'eliza' in content:
        errors.append(f'ElizaOS reference found in guarded file: {rel}')

# 4c. Block any plain-text patch dumps from the repository
for patch_file in sorted(ROOT.rglob('*.patch.txt')):
    if any(part in EXCLUDE_DIRS or part in ('.git', '.venv', '.superpowers') for part in patch_file.parts):
        continue
    errors.append(f'Forbidden patch dump present in repo: {patch_file.relative_to(ROOT)}')

# 5. Active docs bilingual parity (docs/*.md pairs, excluding blocked docs/pre-mainnet/)
PLACEHOLDERS = (
    'Tradução para o português pendente',
    'Translation to English pending',
    'esqueleto bilíngue',
)
FORBIDDEN_MAINNET_CLAIMS = (
    'Status: Active (Mainnet + Testnet)',
    'Status**: DEPLOYED (Mainnet)',
    'Mainnet Contract IDs (LIVE)',
    'Status**: v7.4 --- Code Freeze & Producao Final (Missao Cumprida)',
)


def strip_code_fences(text: str) -> str:
    return re.sub(r'```.*?```', '', text, flags=re.S)


def headings(text: str):
    out = []
    for line in strip_code_fences(text).splitlines():
        if re.match(r'^#{1,6}\s+', line):
            out.append(line)
    return out


def relative_links(text: str):
    links = set()
    for match in re.finditer(r'\[[^\]]*\]\(([^)]+)\)', strip_code_fences(text)):
        target = match.group(1).strip().split('#')[0]
        if not target or '://' in target or target.startswith(('mailto:', 'tel:')):
            continue
        target = target.replace('%20', ' ')
        name = pathlib.Path(target).name
        if name.endswith('.pt-BR.md'):
            name = name[:-len('.pt-BR.md')] + '.md'
        links.add(name)
    return links


def pair_errors(en_path: pathlib.Path, pt_path: pathlib.Path):
    local = []
    en = en_path.read_text(encoding='utf-8')
    pt = pt_path.read_text(encoding='utf-8')
    for label, content in (('en', en), ('pt-BR', pt)):
        if len(content.strip()) < 60:
            local.append(f'{pt_path.name if label == "pt-BR" else en_path.name}: content too short')
        for placeholder in PLACEHOLDERS:
            if placeholder.lower() in content.lower():
                local.append(f'{pt_path.name if label == "pt-BR" else en_path.name}: skeleton placeholder present')
        for claim in FORBIDDEN_MAINNET_CLAIMS:
            if claim.lower() in content.lower():
                local.append(f'{pt_path.name if label == "pt-BR" else en_path.name}: forbidden Mainnet claim ({claim})')
    en_headings, pt_headings = headings(en), headings(pt)
    if len(en_headings) != len(pt_headings):
        local.append(
            f'{pt_path.name}: heading parity failed (en={len(en_headings)}, pt-BR={len(pt_headings)})'
        )
    en_links, pt_links = relative_links(en), relative_links(pt)
    # Each pair may link to its own sibling for language navigation.
    en_links.discard(en_path.name)
    pt_links.discard(en_path.name)
    if en_links != pt_links:
        missing_pt = sorted(en_links - pt_links)
        missing_en = sorted(pt_links - en_links)
        local.append(
            f'{pt_path.name}: relative link parity failed (missing in pt-BR={missing_pt}, missing in en={missing_en})'
        )
    return local


if DOCS.exists():
    md_names = sorted(p.name for p in DOCS.glob('*.md'))
    en_docs = [n for n in md_names if not n.endswith('.pt-BR.md')]
    pt_docs = [n for n in md_names if n.endswith('.pt-BR.md')]
    for name in en_docs:
        pt_name = name[:-3] + '.pt-BR.md'
        if pt_name not in md_names:
            errors.append(f'Missing pt-BR pair for docs/{name} -> docs/{pt_name}')
    for pt_name in pt_docs:
        en_name = pt_name[:-len('.pt-BR.md')] + '.md'
        if en_name not in md_names:
            errors.append(f'Orphan pt-BR doc without English pair: docs/{pt_name}')
    for name in en_docs:
        pt_path = DOCS / (name[:-3] + '.pt-BR.md')
        if pt_path.exists():
            errors.extend(pair_errors(DOCS / name, pt_path))

    # Historic pre-mainnet material must not exist (all non-Testnet deployment docs removed).
    pre_mainnet = DOCS / 'pre-mainnet'
    if pre_mainnet.exists():
        errors.append('docs/pre-mainnet must not exist: documentation must be Testnet-only')

    # 6. No Mainnet deployment references in any project Markdown documentation.
    SKIP_DOC_DIRS = {'node_modules', '.git', 'target', '.next', 'out', 'coverage', '.expo', '.venv', '.superpowers'}
    for md in sorted(ROOT.rglob('*.md')):
        if any(part in SKIP_DOC_DIRS for part in md.parts):
            continue
        if 'mainnet' in md.read_text(encoding='utf-8', errors='ignore').lower():
            errors.append(f'Mainnet deployment reference found in documentation: {md.relative_to(ROOT)}')

if errors:
    print('GUARDRAIL CHECK FAILED:')
    for e in errors:
        print(' -', e)
    sys.exit(1)

print('Stellaro guardrails OK: bilingual docs parity, LICENSE, no tracked .env, no ElizaOS, Testnet-only policy')
