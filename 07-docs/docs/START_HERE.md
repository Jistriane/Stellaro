# Stellaro — Start Here

Official site: [stellaro.com.br](https://www.stellaro.com.br/)

## Status

- **Network:** Stellar Testnet only (`Test SDF Network ; September 2015`); all active operations are Testnet-only.
- **Deployment registry:** [contracts/deployments/testnet-latest.json](../../02-smart-contracts/contracts/deployments/testnet-latest.json) (latest Testnet release `20261231T070029Z`, 19/19 contracts deployed)
- **Contract registry doc:** [SMART_CONTRACT_DEPLOYMENT_REGISTRY.md](SMART_CONTRACT_DEPLOYMENT_REGISTRY.md)

## Recommended Reading

### Executive / Decision Maker (10–15 min)

1. [ANALYSIS_SUMMARY_FINAL.md](ANALYSIS_SUMMARY_FINAL.md)
2. [DOCUMENTATION_INDEX.md](DOCUMENTATION_INDEX.md)
3. [POST_LAUNCH_OPERATIONS.md](POST_LAUNCH_OPERATIONS.md)

### Tech Lead / Architect (30–60 min)

1. [STELLARO ARQUITETURA T%C3%89CNICA COMPLETA.md](STELLARO%20ARQUITETURA%20T%C3%89CNICA%20COMPLETA.md)
2. [ADRs.md](ADRs.md)
3. [API_SDK_SPEC.md](API_SDK_SPEC.md)
4. [BACKEND_INTEGRATION_POINTS.md](BACKEND_INTEGRATION_POINTS.md)

### DevOps / Operations (30–60 min)

1. [KUBERNETES_DEPLOY.md](KUBERNETES_DEPLOY.md)
2. [QUICK_DEPLOY_GUIDE.md](QUICK_DEPLOY_GUIDE.md)
3. [CONTRACT_DEPLOYMENT_GUIDE.md](CONTRACT_DEPLOYMENT_GUIDE.md)
4. [SMART_CONTRACT_DEPLOYMENT_REGISTRY.md](SMART_CONTRACT_DEPLOYMENT_REGISTRY.md)
5. [LOCAL_DEV_MODES.md](LOCAL_DEV_MODES.md)
6. [TROUBLESHOOTING_GUIDE.md](TROUBLESHOOTING_GUIDE.md)

### Developers (contracts/backend/web)

1. [SMART_CONTRACT_API_REFERENCE.md](SMART_CONTRACT_API_REFERENCE.md)
2. [BACKEND_INTEGRATION_POINTS.md](BACKEND_INTEGRATION_POINTS.md)
3. [TESTING.md](TESTING.md)
4. [E2E_TESTING.md](E2E_TESTING.md)
5. [LOCAL_DEV_MODES.md](LOCAL_DEV_MODES.md)

### Support / Troubleshooting

1. [TROUBLESHOOTING_GUIDE.md](TROUBLESHOOTING_GUIDE.md)

## Operational Baseline (Local Development)

- Always start from the monorepo root: `Stellaro/`
- Recommended default flow:
  - `npm install`
  - `npm run doctor:local-dev`
  - `npm run dev:stack`
- Optional local-chain flow:
  - `npm run doctor:local-chain`
  - `npm run dev:stack:local-chain`
- Official local environment guide: [LOCAL_DEV_MODES.md](LOCAL_DEV_MODES.md)
- Setup summary: [DEV_ENVIRONMENT_SETUP.md](DEV_ENVIRONMENT_SETUP.md)

## Operational Baseline (Testnet)

- Latest Testnet deployment: release `20261231T070029Z` by public deployer `GDCYFDDGS3RKXCBVU4S3K7XPI3KNRSTV4F2YFJ7YN7DFKRMLP4MSAPX4` (19/19 contracts)
- Contract IDs, Stellar Expert links and WASM SHA-256 hashes: [SMART_CONTRACT_DEPLOYMENT_REGISTRY.md](SMART_CONTRACT_DEPLOYMENT_REGISTRY.md) and [contracts/deployments/testnet-latest.json](../../02-smart-contracts/contracts/deployments/testnet-latest.json)
- Release snapshot: `contracts/deployments/testnet-release-20261231T070029Z/manifest.json`
- Testnet redeploy command: `STELLAR_IDENTITY=stellaro-testnet-deploy ./deploy-testnet.sh` (requires a funded `stellar` CLI identity; never commit secrets).
- Contract registry documentation: [SMART_CONTRACT_DEPLOYMENT_REGISTRY.md](SMART_CONTRACT_DEPLOYMENT_REGISTRY.md)

## Last Update

- 2026-12-31

---

## Testnet Deployment Snapshot (2026-12-31)

- **Network:** Stellar Testnet (`Test SDF Network ; September 2015`), Testnet-only policy.
- **Latest release:** `20261231T070029Z` — **19/19 contracts deployed**.
- **Deployer / admin public key:** `GDCYFDDGS3RKXCBVU4S3K7XPI3KNRSTV4F2YFJ7YN7DFKRMLP4MSAPX4`.
- **RPC:** `https://soroban-testnet.stellar.org`.
- **Machine-readable manifest:** [`contracts/deployments/testnet-latest.json`](../../02-smart-contracts/contracts/deployments/testnet-latest.json).
- **Release snapshot:** `contracts/deployments/testnet-release-20261231T070029Z/manifest.json`.
- **Full registry (19 contracts, Stellar Expert links and WASM SHA-256):** [`SMART_CONTRACT_DEPLOYMENT_REGISTRY.md`](SMART_CONTRACT_DEPLOYMENT_REGISTRY.md).
- **Instawards evidence package:** [`INSTAWARDS_EVIDENCE.md`](INSTAWARDS_EVIDENCE.md).
- **Reproducible Testnet verification:** [`scripts/verify-instawards-deliverables.sh`](../../06-infra-devops/scripts/verify-instawards-deliverables.sh).

| Core contract | Testnet Contract ID | Stellar Expert (Testnet) |
| :--- | :--- | :--- |
| `stablecoin` | `CBJXVDYXK3RXSVJXD6VSTD5COQDYWJWRZBT44KGVU7GZMGYMPI2NDTHP` | [Testnet](https://stellar.expert/explorer/testnet/contract/CBJXVDYXK3RXSVJXD6VSTD5COQDYWJWRZBT44KGVU7GZMGYMPI2NDTHP) |
| `loans_pool` | `CCYSWJAADYFZ2NBJS7QG6WZQ7TSAWNF4ISPVJYGWOQTT3E5DZARXSYVT` | [Testnet](https://stellar.expert/explorer/testnet/contract/CCYSWJAADYFZ2NBJS7QG6WZQ7TSAWNF4ISPVJYGWOQTT3E5DZARXSYVT) |
| `vc_registry` | `CAH5MOFVSL7JQD7H3HIPDWNLK4T73WQQJXE4ZFBCTE37UN3S6YNU62GI` | [Testnet](https://stellar.expert/explorer/testnet/contract/CAH5MOFVSL7JQD7H3HIPDWNLK4T73WQQJXE4ZFBCTE37UN3S6YNU62GI) |
| `risklock` | `CAFOZBOXKZP4MGS2OXPRFTKQZA4EKYOTW3SGZSRDIE6TJYO6TBNONQOW` | [Testnet](https://stellar.expert/explorer/testnet/contract/CAFOZBOXKZP4MGS2OXPRFTKQZA4EKYOTW3SGZSRDIE6TJYO6TBNONQOW) |
