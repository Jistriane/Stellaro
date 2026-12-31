# Etapa 04 — Frontend (Next.js)

## O que ler primeiro
- `src/` — código-fonte do frontend Next.js (App Router)
- `messages/` — mensagens de i18n
- `tests/` e `test-results/` — testes do frontend

## O que esta etapa cobre
- Frontend Next.js (App Router) para a plataforma Stellaro
- Rotas estáticas e dinâmicas
- i18n: paridade pt-BR / en (1057 keys cada, verificado por script de paridade)
- Build de produção Next.js (exits 0, rotas estáticas e dinâmicas)
- Vitest suite: 46 arquivos, 60 testes
- ESLint: 0 erros, 39 avisos
- TypeScript typecheck: passa sem erros

## Como trabalhar nesta etapa
- `npm run typecheck` (somente npm, conforme regra do projeto)
- `npm run lint`
- `npm run test:bff` e `npm run test:middleware`
- `npm run build` (build de produção)
- i18n parity: `python3 scripts/check-docs-bilingual.py` (ou equivalente para frontend)

## Onde fica o resto
- Contratos Soroban (assinatura de transações): `02-smart-contracts/`
- Backend (API consumida): `03-backend/`
- Mobile (app separado): `05-mobile/`