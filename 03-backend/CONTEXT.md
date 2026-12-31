# Etapa 03 — Backend (NestJS)

## O que ler primeiro
- `src/` — código-fonte do backend NestJS
- `prisma/` — esquema do banco de dados (Prisma)
- `test/` — testes do backend

## O que esta etapa cobre
- Servidor backend NestJS para a plataforma Stellaro
- Collateral monitor (com fixes de Fase 3)
- Três Testnet stubs:
  - CPF validation service (validação offline de dígitos verificadores + criação de sessões de passkey)
  - PasskeyService (fallback para credenciais não verificadas quando passkey-kit está ausente)
  - LoansPoolService (stub em memória, sem chamadas on-chain ou persistência)
  - Anchor stub service (simula depósito e saque BRL sem chamada ao Anchor real)
- Backend Jest suite: 89 suites, 537 testes, 1 skipped (conforme histórico do projeto)

## Como trabalhar nesta etapa
- Instalar dependências do backend
- Rodar testes: Jest suite (89 suites, 537 testes)
- Rodar typecheck/lint conforme configurado

## Onde fica o resto
- Contratos Soroban consumidos: `02-smart-contracts/`
- Frontend que consome a API: `04-frontend/`
- Mobile que autentica via wallet signature: `05-mobile/`
- Infra/Deploy: `06-infra-devops/`