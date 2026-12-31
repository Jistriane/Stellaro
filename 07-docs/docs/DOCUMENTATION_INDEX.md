# Documentation Index

Official site: [stellaro.com.br](https://www.stellaro.com.br/)

> Network policy: Stellaro v1 runs exclusively on **Stellar Testnet** (`Test SDF Network ; September 2015`); all active operations are Testnet-only.

## Core Documents

- [START_HERE.md](START_HERE.md)
- [DEV_ENVIRONMENT_SETUP.md](DEV_ENVIRONMENT_SETUP.md)
- [LOCAL_DEV_MODES.md](LOCAL_DEV_MODES.md)
- [TROUBLESHOOTING_GUIDE.md](TROUBLESHOOTING_GUIDE.md)

## Architecture and Design

- [ADRs.md](ADRs.md)
- [API_SDK_SPEC.md](API_SDK_SPEC.md)
- [BACKEND_INTEGRATION_POINTS.md](BACKEND_INTEGRATION_POINTS.md)
- [X402_INTEGRATION.md](X402_INTEGRATION.md)
- [ETHERFUSE_INTEGRATION.md](ETHERFUSE_INTEGRATION.md)
- [STELLARO ARQUITETURA T%C3%89CNICA COMPLETA.md](STELLARO%20ARQUITETURA%20T%C3%89CNICA%20COMPLETA.md)

## Testing and Quality

- [TESTING.md](TESTING.md)
- [TESTING_STRATEGY_EXAMPLES.md](TESTING_STRATEGY_EXAMPLES.md)
- [E2E_TESTING.md](E2E_TESTING.md)
- [TESTING_SUMMARY.md](TESTING_SUMMARY.md)
- [TEST_COVERAGE_REPORT.md](TEST_COVERAGE_REPORT.md)
- [X402_TESTING.md](X402_TESTING.md)
- [ETHERFUSE_TESTING.md](ETHERFUSE_TESTING.md)

## Deployment and Operations

- [SMART_CONTRACT_DEPLOYMENT_REGISTRY.md](SMART_CONTRACT_DEPLOYMENT_REGISTRY.md)
- [INSTAWARDS_EVIDENCE.md](INSTAWARDS_EVIDENCE.md) — Testnet evidence package and Stellar Expert links
- [CONTRACT_DEPLOYMENT_GUIDE.md](CONTRACT_DEPLOYMENT_GUIDE.md)
- [QUICK_DEPLOY_GUIDE.md](QUICK_DEPLOY_GUIDE.md)
- [KUBERNETES_DEPLOY.md](KUBERNETES_DEPLOY.md)
- [POST_LAUNCH_OPERATIONS.md](POST_LAUNCH_OPERATIONS.md)
- [EXECUTION_PLAN.md](EXECUTION_PLAN.md)
- [WEEKLY_PRIORITY_CHECKLIST.md](WEEKLY_PRIORITY_CHECKLIST.md)
- [DAILY_ACCEPTANCE_CRITERIA.md](DAILY_ACCEPTANCE_CRITERIA.md)
- [WEEK1_PR_PLAN.md](WEEK1_PR_PLAN.md)
- [WEEK2_STAGING_FINANCIAL_GATE.md](WEEK2_STAGING_FINANCIAL_GATE.md)
- [CI_MANDATORY_CHECKS.md](CI_MANDATORY_CHECKS.md)
- [DAILY_RISK_MATRIX.md](DAILY_RISK_MATRIX.md)

## Local Development Operations

- [LOCAL_DEV_MODES.md](LOCAL_DEV_MODES.md)
- [DEV_ENVIRONMENT_SETUP.md](DEV_ENVIRONMENT_SETUP.md)
- [TROUBLESHOOTING_GUIDE.md](TROUBLESHOOTING_GUIDE.md)

Official local workflow:

- `npm run doctor:local-dev` before boot
- `npm run dev:stack` for daily development
- `npm run dev:stack:local-chain` only when local Horizon/Soroban validation is required

## Performance and Monitoring

- [PERFORMANCE_GUIDE.md](PERFORMANCE_GUIDE.md)
- [PERFORMANCE_ANALYSIS_REPORT.md](PERFORMANCE_ANALYSIS_REPORT.md)
- [REFLECTOR_SETUP.md](REFLECTOR_SETUP.md)
- [SECURITY_AUDIT_REPORT.md](SECURITY_AUDIT_REPORT.md)
- [SECURITY_UPGRADE_SPRINT_MAY_2026.md](SECURITY_UPGRADE_SPRINT_MAY_2026.md)
- [ANALYSIS_SUMMARY_FINAL.md](ANALYSIS_SUMMARY_FINAL.md)

## Contract and Chain Documentation

- [CONTRACT_DEPLOYMENT_GUIDE.md](CONTRACT_DEPLOYMENT_GUIDE.md)
- [SMART_CONTRACT_DEPLOYMENT_REGISTRY.md](SMART_CONTRACT_DEPLOYMENT_REGISTRY.md)
- [SMART_CONTRACT_API_REFERENCE.md](SMART_CONTRACT_API_REFERENCE.md)
- Versioned Testnet source of truth: [contracts/deployments/testnet-latest.json](../../02-smart-contracts/contracts/deployments/testnet-latest.json)
- Current deployment release: `20261231T070029Z` (19/19 contracts on Stellar Testnet; deployer `GDCYFDDGS3RKXCBVU4S3K7XPI3KNRSTV4F2YFJ7YN7DFKRMLP4MSAPX4`)
- Stellar Expert Testnet explorer: [stellar.expert/explorer/testnet](https://stellar.expert/explorer/testnet)

## Bilingual Policy

Every active document in `docs/` has a complete English/Portuguese pair (`.md` + `.pt-BR.md`). `scripts/check-docs-bilingual.py` validates file parity, non-placeholder content and structural parity (headings and relative links).

## Notes

This index is the English canonical catalog for project documentation.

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
