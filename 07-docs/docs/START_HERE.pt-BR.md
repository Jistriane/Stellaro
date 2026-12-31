# Stellaro — Comece Aqui

Site oficial: [stellaro.com.br](https://www.stellaro.com.br/)

## Status

- **Rede:** exclusivamente Stellar Testnet (`Test SDF Network ; September 2015`); todas as operações ativas são exclusivamente em Testnet.
- **Registro de deploy:** [contracts/deployments/testnet-latest.json](../../02-smart-contracts/contracts/deployments/testnet-latest.json) (última release Testnet `20261231T070029Z`, 19/19 contratos implantados)
- **Documento do registro de contratos:** [SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md](SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md)

## Leitura Recomendada

### Executivo / Decisor (10–15 min)

1. [ANALYSIS_SUMMARY_FINAL.pt-BR.md](ANALYSIS_SUMMARY_FINAL.pt-BR.md)
2. [DOCUMENTATION_INDEX.pt-BR.md](DOCUMENTATION_INDEX.pt-BR.md)
3. [POST_LAUNCH_OPERATIONS.pt-BR.md](POST_LAUNCH_OPERATIONS.pt-BR.md)

### Tech Lead / Arquiteto (30–60 min)

1. [STELLARO ARQUITETURA T%C3%89CNICA COMPLETA.pt-BR.md](STELLARO%20ARQUITETURA%20T%C3%89CNICA%20COMPLETA.pt-BR.md)
2. [ADRs.pt-BR.md](ADRs.pt-BR.md)
3. [API_SDK_SPEC.pt-BR.md](API_SDK_SPEC.pt-BR.md)
4. [BACKEND_INTEGRATION_POINTS.pt-BR.md](BACKEND_INTEGRATION_POINTS.pt-BR.md)

### DevOps / Operações (30–60 min)

1. [KUBERNETES_DEPLOY.pt-BR.md](KUBERNETES_DEPLOY.pt-BR.md)
2. [QUICK_DEPLOY_GUIDE.pt-BR.md](QUICK_DEPLOY_GUIDE.pt-BR.md)
3. [CONTRACT_DEPLOYMENT_GUIDE.pt-BR.md](CONTRACT_DEPLOYMENT_GUIDE.pt-BR.md)
4. [SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md](SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md)
5. [LOCAL_DEV_MODES.pt-BR.md](LOCAL_DEV_MODES.pt-BR.md)
6. [TROUBLESHOOTING_GUIDE.pt-BR.md](TROUBLESHOOTING_GUIDE.pt-BR.md)

### Desenvolvedores (contratos/backend/web)

1. [SMART_CONTRACT_API_REFERENCE.pt-BR.md](SMART_CONTRACT_API_REFERENCE.pt-BR.md)
2. [BACKEND_INTEGRATION_POINTS.pt-BR.md](BACKEND_INTEGRATION_POINTS.pt-BR.md)
3. [TESTING.pt-BR.md](TESTING.pt-BR.md)
4. [E2E_TESTING.pt-BR.md](E2E_TESTING.pt-BR.md)
5. [LOCAL_DEV_MODES.pt-BR.md](LOCAL_DEV_MODES.pt-BR.md)

### Suporte / Troubleshooting

1. [TROUBLESHOOTING_GUIDE.pt-BR.md](TROUBLESHOOTING_GUIDE.pt-BR.md)

## Baseline Operacional (Desenvolvimento Local)

- Entre sempre pela raiz do monorepo: `Stellaro/`
- Fluxo padrão recomendado:
  - `npm install`
  - `npm run doctor:local-dev`
  - `npm run dev:stack`
- Fluxo opcional para chain local:
  - `npm run doctor:local-chain`
  - `npm run dev:stack:local-chain`
- Guia oficial do ambiente local: [LOCAL_DEV_MODES.pt-BR.md](LOCAL_DEV_MODES.pt-BR.md)
- Guia resumido de setup: [DEV_ENVIRONMENT_SETUP.pt-BR.md](DEV_ENVIRONMENT_SETUP.pt-BR.md)

## Baseline Operacional (Testnet)

- Último deploy em Testnet: release `20261231T070029Z` pelo deployer público `GDCYFDDGS3RKXCBVU4S3K7XPI3KNRSTV4F2YFJ7YN7DFKRMLP4MSAPX4` (19/19 contratos)
- Contract IDs, links do Stellar Expert e hashes SHA-256 dos WASMs: [SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md](SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md) e [contracts/deployments/testnet-latest.json](../../02-smart-contracts/contracts/deployments/testnet-latest.json)
- Snapshot da release: `contracts/deployments/testnet-release-20261231T070029Z/manifest.json`
- Comando de redeploy em Testnet: `STELLAR_IDENTITY=stellaro-testnet-deploy ./deploy-testnet.sh` (requer identidade `stellar` CLI fundeada; nunca commite segredos).
- Documentação do registro de contratos: [SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md](SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md)

## Última Atualização

- 2026-12-31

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
