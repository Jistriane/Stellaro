# Etapa 01 — Setup e Configuração do Projeto

## O que ler primeiro
- `package.json` — dependências, scripts e workspaces do projeto
- `turbo.json` — configuração do Turborepo (build pipeline, dependências entre tasks)
- `jest.config.ts` — configuração de testes Jest (backend)
- `.env.example` — variáveis de ambiente de exemplo (nunca commitar `.env` real)

## O que esta etapa cobre
- Configuração raiz do monorepo Stellaro (Turborepo + pnpm/turbo)
- Scripts de deploy (`deploy-testnet.sh`, `update.sh`)
- CI/CD (`.github/`)
- Configuração do editor (`.vscode/`)
- Licença e atributos (`.gitattributes`, `LICENSE`)
- `.gitignore` — o que nunca commitar (`.env`, `node_modules`, etc.)

## Como trabalhar nesta etapa
- Instalar dependências: `pnpm install` (ou `npm install` conforme o lockfile)
- Rodar build de todos os workspaces: `turbo run build`
- Rodar testes: `turbo run test` ou `npx jest` no backend
- Deploy em testnet: `./deploy-testnet.sh` (requer aprovação explícita — ação irreversível)

## Onde fica o resto
- Smart contracts (Soroban): `02-smart-contracts/`
- Backend (NestJS): `03-backend/`
- Frontend (Next.js): `04-frontend/`
- Mobile (React Native/Expo): `05-mobile/`
- Infra/DevOps: `06-infra-devops/`
- Documentação: `07-docs/`
- Vídeos (HyperFrames): `08-media/`

## ⚠️ Regras de segurança
- Nunca commitar `.env` real — usar apenas `.env.example` com placeholders
- `deploy-testnet.sh` e qualquer `stellar contract deploy/upgrade` exigem aprovação explícita do usuário