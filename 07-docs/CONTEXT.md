# Etapa 07 — Documentação

## O que ler primeiro
- `DOCUMENTATION_INDEX.md` — catálogo oficial da documentação em inglês e workflow de dev local
- `README.md` e `README.pt-BR.md` (raiz do projeto, se aplicável)

## O que esta etapa cobre
- Documentação bilíngue do projeto Stellaro (regra: todo `.md` em `docs/` tem par `.en.md`)
- Script gerador de pares bilíngues (`scripts/generate-doc-pairs.py`)
- 37 arquivos de esqueleto pt-BR criados pelo gerador
- `docs/pre-producao/` — rede pública de produção docs movidos para cá (marcados como BLOCKED/histórico):
  - rede pública de produção checklist doc (v4.0.0, deployment completado em 30/05/2026, marcado BLOCKED como histórico)
  - rede pública de produção deployment result doc (rollback controlado, marcado BLOCKED)
  - rede pública de produção onboarding guide (marcado BLOCKED)
- DOCUMENTATION_INDEX.md substitui links rede pública de produção por ponte para diretório pre-producao bloqueado
- 19 IDs de contratos ao vivo na rede pública de produção para v4.0.0

## ⚠️ Regras de documentação
- Bilíngue obrigatório: todo `.md` em `docs/` tem par `.en.md`
- Validação: `python3 06-infra-devops/scripts/check-docs-bilingual.py`
- rede pública de produção docs são histórico apenas — Testnet-only para desenvolvimento ativo

## Onde fica o resto
- Setup e configuração: `01-setup/`
- Smart contracts: `02-smart-contracts/`