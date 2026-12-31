# Relatório de Cobertura de Testes - Backend Stellaro

Data: 2025-12-03

Resumo dos Testes

- Unitários: 63 suítes passaram, 270 testes passaram (1 ignorado)
- E2E: 9 suítes passaram, 46 testes passaram
- Nota: Avisos de serviços com stub (Soroban, ZK, PIX, Reserve) são esperados e não indicam falha.

Cobertura (Unitários — npm run test)

- Instruções (Statements): 35.11%
- Ramificações (Branches): 34.44%
- Funções: 32.60%
- Linhas: 35.62%

Cobertura (E2E — npm run test:e2e)

- Instruções (Statements): 45.36%
- Ramificações (Branches): 31.11%
- Funções: 32.52%
- Linhas: 43.15%

Arquivos em Destaque

- src/actions/actions.service.ts: Stmts 96.47%, Branch 84%, Funcs 100%, Lines 96.38%
- src/health/health.controller.ts: 100% em todas as métricas
- src/metrics/metrics.controller.ts: 100% em todas as métricas
- src/payments/pix.service.ts: Stmts 75.65%, Branch 67.02%, Funcs 100%, Lines 75.22%
- src/zk/zk.service.ts: Stmts 56.3%, Branch 57.57%, Funcs 100%, Lines 55.55%

Módulos com Baixa Cobertura (próximos alvos)

- src/main.ts, src/app.module.ts, controllers sem specs (analytics, memory, webhooks, zk.controller)
- guards: jwt/session/mfa/admin + guarda de risco determinística
- src/chain/chain.service.ts, src/chain/soroban.service.ts
- src/governance/governance.service.ts

Estabilidade e Encerramento

- `--detectOpenHandles` (Unitários/E2E): sem vazamentos.
- Nota: Sem `--detectOpenHandles`, o Jest pode forçar a saída de um worker devido a timers ativos. Padronizar essa flag no CI ajuda a identificar as fontes cedo.

Como Gerar Relatórios Localmente

```bash
# Unit tests with coverage and handle detection
cd ../../03-backend/backend
npm run test -- --coverage --detectOpenHandles

# E2E with handle detection
npm run test:e2e:detect

# Combined execution (unit + e2e) with coverage
npm run test:all --silent
```

Nota sobre o Ambiente de Integração

- Para reativar o teste de publicação de PoR on-chain, configure variáveis de ambiente reais (rede, chaves e contratos) e execute em modo de integração. Veja `../../03-backend/backend/.env.test.example` e `docs/E2E_TESTING.md`.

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
