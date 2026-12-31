#!/usr/bin/env python3
"""Gera pares bilíngues mínimos para docs ativos que ainda não os têm.

Regras (CLAUDE.md): todo .md em docs/ tem par .en.md.
- Docs em inglês -> cria .pt-BR.md
- Doc em português (STELLARO ARQUITETURA TÉCNICA COMPLETA.md) -> cria .en.md
Docs em docs/pre-mainnet/ são excluídos (históricos, bloqueados).
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"

# Doc claramente em português (título e corpo em pt-BR)
PORTUGUESE_DOCS = {
    "STELLARO ARQUITETURA TÉCNICA COMPLETA.md",
}


def title_of(path: Path) -> str:
    for line in path.read_text(encoding="utf-8").splitlines()[:5]:
        if line.startswith("# "):
            return line[2:].strip()
    return path.stem.replace("_", " ")


def generate_pairs():
    created = []
    for md in sorted(DOCS.glob("*.md")):
        stem = md.stem  # e.g. "START_HERE" or "STELLARO ARQUITETURA TÉCNICA COMPLETA"
        is_pt = md.name in PORTUGUESE_DOCS
        if is_pt:
            pair_name = stem + ".en.md"
            pair_lang = "en"
            pair_title = title_of(md)
        else:
            pair_name = stem + ".pt-BR.md"
            pair_lang = "pt-BR"
            pair_title = title_of(md)

        pair_path = DOCS / pair_name
        if pair_path.exists():
            continue

        notice_pt = (
            "Tradução para o português pendente. "
            "Este é um esqueleto bilíngue; preencha o conteúdo traduzido."
        )
        notice_en = (
            "Translation to English pending. "
            "This is a bilingual skeleton; fill in the translated content."
        )

        if is_pt:
            content = f"# {pair_title} (English)\n\n{notice_en}\n\n---\n\nVersão em português: [{md.name}]({md.name})\n"
        else:
            content = f"# {pair_title} (pt-BR)\n\n{notice_pt}\n\n---\n\nEnglish version: [{pair_name}]({pair_name})\n"

        pair_path.write_text(content, encoding="utf-8")
        created.append(pair_name)

    print(f"Criados {len(created)} pares bilíngues:")
    for c in created:
        print(f"  - {c}")


if __name__ == "__main__":
    generate_pairs()
