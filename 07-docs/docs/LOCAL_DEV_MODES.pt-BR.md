# Modos de Desenvolvimento Local

## Objetivo

Este guia define a fonte de verdade para executar o ambiente local do Stellaro sem ambiguidade entre chain pública de testnet e chain local.

## Resumo Executivo

- Modo padrão recomendado: `public-testnet`
- Modo opcional para integração local: `local-chain`
- Fonte única da chain local: `stellar/quickstart:testing`
- Porta oficial da chain local: `http://localhost:8000`
- Soroban RPC local oficial: `http://localhost:8000/rpc`

## Quando usar cada modo

### Modo `public-testnet`

Use este modo para desenvolvimento diário, demos internas e fluxos normais de frontend, backend e mobile.

Vantagens:

- Menor risco operacional
- Menor tempo de bootstrap
- Não depende de infraestrutura chain local adicional

Trade-off:

- Leituras e integrações chain usam endpoints públicos de testnet

### Modo `local-chain`

Use este modo apenas quando for necessário validar integração contra Horizon e Soroban RPC locais.

Vantagens:

- Ambiente mais controlado para troubleshooting
- Validação de integração local sem depender da disponibilidade pública da testnet

Trade-off:

- Boot mais lento
- Mais moving parts
- Exige Docker

## Topologia oficial

### Topologia `public-testnet`

- Frontend local
- Backend local
- Mobile local
- Horizon público de testnet
- Soroban RPC público de testnet

### Topologia `local-chain`

- Frontend local
- Backend local
- Mobile local
- `quickstart` local expondo:
  - Horizon em `http://localhost:8000`
  - Soroban RPC em `http://localhost:8000/rpc`

## Comandos oficiais

### Pré-requisitos

- Node.js LTS
- npm 10+
- Docker e Docker Compose

### Instalação

No diretório raiz do monorepo:

```bash
cd Stellaro
npm install
```

### Modo padrão: `public-testnet`

Atalho recomendado no root:

```bash
npm run dev:stack
```

Preflight explícito opcional:

```bash
npm run preflight:local-dev
```

Doctor consolidado recomendado:

```bash
npm run doctor:local-dev
```

Status explícito opcional:

```bash
npm run status:local-dev
```

Ajuda guiada para conflitos de porta:

```bash
npm run help:ports:local-dev
```

Fluxo equivalente explícito:

```bash
docker compose up -d postgres redis prometheus grafana
docker compose up -d backend frontend
```

Suba o mobile em terminal dedicado:

```bash
npm run dev:mobile
```

Alternativa para subir apenas o mobile:

```bash
cd ../../05-mobile/mobile
npm run dev
```

### Modo opcional: `local-chain`

Atalho recomendado no root:

```bash
npm run dev:stack:local-chain
```

Preflight explícito opcional:

```bash
npm run preflight:local-chain
```

Doctor consolidado recomendado:

```bash
npm run doctor:local-chain
```

Status explícito opcional:

```bash
npm run status:local-chain
```

Ajuda guiada para conflitos de porta:

```bash
npm run help:ports:local-chain
```

Fluxo equivalente explícito:

```bash
docker compose --profile local-chain up -d quickstart
CHAIN_PROVIDER_MODE=local \
NEXT_PUBLIC_CHAIN_PROVIDER_MODE=local \
docker compose up -d backend frontend
```

Suba o mobile em terminal dedicado com modo local no Expo:

```bash
npm run dev:mobile:local-chain
```

Fluxo equivalente explícito:

```bash
cd ../../05-mobile/mobile
CHAIN_PROVIDER_MODE=local \
HORIZON_URL=http://localhost:8000 \
BACKEND_API_URL=http://localhost:3001 \
npm run dev
```

## Links locais

### Aplicação

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:3001`
- Swagger: `http://localhost:3001/docs`
- Backend health: `http://localhost:3001/health`
- Mobile Web: `http://localhost:8083`

### Observabilidade

- Grafana: `http://localhost:3003`
- Prometheus: `http://localhost:9090`

### Chain local

- Horizon local: `http://localhost:8000`
- Horizon health: `http://localhost:8000/health`
- Soroban RPC local: `http://localhost:8000/rpc`

## Variáveis de ambiente relevantes

### Backend

- `CHAIN_PROVIDER_MODE=public-testnet|local`
- `STELLAR_NETWORK=testnet|public`
- `STELLAR_HORIZON`
- `SOROBAN_RPC_URL`

### Frontend

- `NEXT_PUBLIC_CHAIN_PROVIDER_MODE=public-testnet|local`
- `NEXT_PUBLIC_STELLAR_NETWORK=testnet|public`
- `NEXT_PUBLIC_HORIZON_URL`
- `NEXT_PUBLIC_SOROBAN_RPC_URL`

### Mobile

- `CHAIN_PROVIDER_MODE=public-testnet|local`
- `STELLAR_NETWORK=testnet|public`
- `HORIZON_URL`
- `STELLAR_NETWORK_PASSPHRASE`
- `BACKEND_API_URL`

## Regras de operação

- `public-testnet` é o default oficial do projeto para desenvolvimento normal.
- `local-chain` existe para validação específica de integração.
- Use `npm run dev:stack` e `npm run dev:stack:local-chain` como interface operacional preferencial.
- Use `npm run doctor:local-dev` e `npm run doctor:local-chain` como diagnóstico consolidado antes de troubleshooting manual mais específico.
- Os atalhos de stack executam preflight de portas antes do `docker compose`.
- Se o preflight falhar, use `npm run help:ports:local-dev` ou `npm run help:ports:local-chain` para inspecionar o conflito sem ações destrutivas automáticas.
- Use `npm run status:local-dev` e `npm run status:local-chain` para consolidar processos, containers e URLs ativas.
- Não suba paralelamente outra stack local de Horizon/Soroban fora do `quickstart`.
- Se a porta `8000` estiver ocupada, trate isso como conflito de infraestrutura e não como bug de aplicação.

## Troubleshooting rápido

### Verificar serviços Docker

```bash
docker compose ps
docker compose --profile local-chain ps
```

### Rodar preflight manual

```bash
npm run preflight:local-dev
npm run preflight:local-chain
```

### Rodar doctor consolidado

```bash
npm run doctor:local-dev
npm run doctor:local-chain
```

### Rodar status manual

```bash
npm run status:local-dev
npm run status:local-chain
```

### Explicar conflitos de porta

```bash
npm run help:ports:local-dev
npm run help:ports:local-chain
```

Opcionalmente, filtre por uma porta específica:

```bash
npm run help:ports:local-chain -- 3001
```

### Validar chain local

```bash
curl -i http://localhost:8000/health
curl -i -X POST http://localhost:8000/rpc \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"getHealth"}'
```

### Reiniciar frontend

```bash
cd ../../04-frontend/frontend
npm run dev
```

### Reiniciar backend

```bash
cd ../../03-backend/backend
npm run dev
```

## Decisão arquitetural

Esta estratégia responde melhor às quatro perguntas do arquiteto:

1. Atende o objetivo de negócio porque mantém o fluxo de desenvolvimento previsível.
2. Respeita restrições técnicas ao reduzir custo operacional no modo padrão.
3. Melhora confiabilidade e manutenibilidade ao eliminar topologias locais concorrentes.
4. Usa a opção menos arriscada: testnet pública por padrão e chain local apenas quando necessária.

---

English version: [LOCAL_DEV_MODES.md](LOCAL_DEV_MODES.md)

---

## Instantâneo do Deploy em Testnet (2026-12-31)

- **Rede:** Stellar Testnet (`Test SDF Network ; September 2015`), política exclusiva de Testnet.
- **Release mais recente:** `20261231T070029Z` — **19/19 contratos implantados**.
- **Deployer / chave pública admin:** `GDCYFDDGS3RKXCBVU4S3K7XPI3KNRSTV4F2YFJ7YN7DFKRMLP4MSAPX4`.
- **RPC:** `https://soroban-testnet.stellar.org`.
- **Manifesto legível por máquina:** [`contracts/deployments/testnet-latest.json`](../../02-smart-contracts/contracts/deployments/testnet-latest.json).
- **Snapshot da release:** `contracts/deployments/testnet-release-20261231T070029Z/manifest.json`.
- **Registro completo (19 contratos, links do Stellar Expert e WASM SHA-256):** [`SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md`](SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md).
- **Pacote de evidências Instawards:** [`INSTAWARDS_EVIDENCE.pt-BR.md`](INSTAWARDS_EVIDENCE.pt-BR.md).
- **Verificação reproduzível na Testnet:** [`scripts/verify-instawards-deliverables.sh`](../../06-infra-devops/scripts/verify-instawards-deliverables.sh).

| Contrato principal | Contract ID Testnet | Stellar Expert (Testnet) |
| :--- | :--- | :--- |
| `stablecoin` | `CBJXVDYXK3RXSVJXD6VSTD5COQDYWJWRZBT44KGVU7GZMGYMPI2NDTHP` | [Testnet](https://stellar.expert/explorer/testnet/contract/CBJXVDYXK3RXSVJXD6VSTD5COQDYWJWRZBT44KGVU7GZMGYMPI2NDTHP) |
| `loans_pool` | `CCYSWJAADYFZ2NBJS7QG6WZQ7TSAWNF4ISPVJYGWOQTT3E5DZARXSYVT` | [Testnet](https://stellar.expert/explorer/testnet/contract/CCYSWJAADYFZ2NBJS7QG6WZQ7TSAWNF4ISPVJYGWOQTT3E5DZARXSYVT) |
| `vc_registry` | `CAH5MOFVSL7JQD7H3HIPDWNLK4T73WQQJXE4ZFBCTE37UN3S6YNU62GI` | [Testnet](https://stellar.expert/explorer/testnet/contract/CAH5MOFVSL7JQD7H3HIPDWNLK4T73WQQJXE4ZFBCTE37UN3S6YNU62GI) |
| `risklock` | `CAFOZBOXKZP4MGS2OXPRFTKQZA4EKYOTW3SGZSRDIE6TJYO6TBNONQOW` | [Testnet](https://stellar.expert/explorer/testnet/contract/CAFOZBOXKZP4MGS2OXPRFTKQZA4EKYOTW3SGZSRDIE6TJYO6TBNONQOW) |
