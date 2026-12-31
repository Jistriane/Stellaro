# Estratégia de Testes e Modelos

Versão: 2026-04-15
Status: Alinhado ao repositório

Este guia define fluxos práticos de teste que correspondem ao repositório Stellaro atual.

## 1) Camadas de teste neste repositório

1. Testes de contratos Rust
- Local: testes unitários em contracts/*/src/lib.rs
- Executor: cargo test

2. Testes unitários/integração do backend (NestJS + Jest)
- Local: ../../03-backend/backend/src/**/*.spec.ts
- Executor: npm test em apps/backend ou turbo test na raiz

3. Testes e2e do backend
- Executor: npm run test:e2e em apps/backend

4. Testes de orquestração do workspace
- Executor: npm test na raiz do repositório (turbo test)


## 2) Comandos canônicos

Da raiz do repositório:
- npm test
- npm run build

Foco no backend:
- cd ../../03-backend/backend
- npm test
- npm run test:cov
- npm run test:e2e

Foco nos contratos:
- cd ../../02-smart-contracts/contracts
- cargo test -p batch_executor --target x86_64-unknown-linux-gnu
- cargo test -p mev_guard --target x86_64-unknown-linux-gnu

Por que usar target nativo para testes unitários de contrato:
- os padrões do workspace podem apontar para wasm32 via configuração .cargo
- o target do host evita conflitos de harness de teste nos testes unitários locais


## 3) Suítes prioritárias atuais

### A) Contrato Batch Executor

Cenários principais:
1. init e configuração de admin
2. caminho de sucesso do execute_batch
3. execute_batch rejeita operações vazias
4. execute_batch rejeita valor inválido
5. execute_batch rejeita uso não inicializado
6. caminho de pagamento com token real através de contrato de token mock

Execução:
- cd ../../02-smart-contracts/contracts
- cargo test -p batch_executor --target x86_64-unknown-linux-gnu

Esperado hoje:
- todos os testes passando


### B) Contrato MEV Guard

Cenários principais:
1. init
2. criação de ordem protegida
3. execução de swap protegido
4. rejeição de deadline curto
5. rejeição de ordem expirada

Execução:
- cd ../../02-smart-contracts/contracts
- cargo test -p mev_guard --target x86_64-unknown-linux-gnu

Esperado hoje:
- todos os testes passando


### C) Backend chain + actions + zk

Suítes úteis:
- ../../03-backend/backend/src/chain/*.spec.ts
- ../../03-backend/backend/src/actions/actions.service.spec.ts
- ../../03-backend/backend/src/zk/zk.service.spec.ts

Execução:
- cd ../../03-backend/backend
- npm test -- src/chain
- npm test -- src/actions/actions.service.spec.ts
- npm test -- src/zk/zk.service.spec.ts


## 4) Modelos de smoke

### Modelo de smoke de contrato

1. Compilar e executar os testes do contrato alvo.
2. Confirmar que não há regressões no contrato crítico pareado.
3. Registrar as contagens de aprovação.

Sequência sugerida:
- cargo test -p batch_executor --target x86_64-unknown-linux-gnu
- cargo test -p mev_guard --target x86_64-unknown-linux-gnu


### Modelo de smoke do backend

1. Validar o comportamento do endpoint de saúde da chain.
2. Validar a validação de corpo dos endpoints de ações.
3. Validar que o serviço ZK trata ausência de configuração de contrato com segurança.

Verificações sugeridas:
- GET /chain/health
- POST /actions/stablecoin/mint com corpo inválido retorna 400
- Fluxo de verificação ZK sem contract id retorna erro controlado


## 5) Estratégia de cobertura

Backend:
- executar npm run test:cov dentro de apps/backend
- focar melhorias de cobertura em serviços que tocam caminhos on-chain:
  - chain.service.ts
  - soroban.service.ts
  - actions.service.ts
  - zk.service.ts
  - reserve-manager.service.ts

Contratos:
- manter testes unitários determinísticos em src/lib.rs
- adicionar testes negativos direcionados para auth, limites e transições de estado


## 6) Fluxo de triagem de falhas

1. A falha vem de incompatibilidade de target wasm?
- reexecutar com --target x86_64-unknown-linux-gnu

2. A falha vem de valores de ambiente ausentes?
- inspecionar STELLAR_NETWORK, SOROBAN_RPC_URL, IDs de contrato

3. A falha vem de incompatibilidade de ABI?
- comparar nomes de métodos e tipos de argumentos das chamadas do backend com o código-fonte do contrato

4. A falha vem de caminho simulado de placeholder?
- verificar se o recurso é apenas scaffold em ActionsService


## 7) Gate para merge (recomendado)

Verificações verdes mínimas antes do merge:
1. cargo test -p batch_executor --target x86_64-unknown-linux-gnu
2. cargo test -p mev_guard --target x86_64-unknown-linux-gnu
3. cd ../../03-backend/backend && npm test
4. nenhum novo erro de lint/tipo de alta severidade

Opcional, mas recomendado:
- execução de cobertura de testes do apps/backend
- verificações de smoke direcionadas a endpoints


## 8) Sugestão rápida de CI

Se adicionar um passo de CI para contratos, force o target nativo explicitamente para testes unitários:
- cargo test -p batch_executor --target x86_64-unknown-linux-gnu
- cargo test -p mev_guard --target x86_64-unknown-linux-gnu

Isso evita falhas acidentais de harness wasm em fases de teste que simulam o ambiente local.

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
