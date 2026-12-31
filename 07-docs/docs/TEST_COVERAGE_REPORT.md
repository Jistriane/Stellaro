# Test Coverage Report - Stellaro Backend

Date: 2025-12-03

Test Summary

- Unit: 63 suites passed, 270 tests passed (1 skipped)
- E2E: 9 suites passed, 46 tests passed
- Note: Warnings from stubbed services (Soroban, ZK, PIX, Reserve) are expected and do not indicate failure.

Coverage (Unit — npm run test)

- Statements: 35.11%
- Branches: 34.44%
- Functions: 32.60%
- Lines: 35.62%

Coverage (E2E — npm run test:e2e)

- Statements: 45.36%
- Branches: 31.11%
- Functions: 32.52%
- Lines: 43.15%

Highlighted Files

- src/actions/actions.service.ts: Stmts 96.47%, Branch 84%, Funcs 100%, Lines 96.38%
- src/health/health.controller.ts: 100% in all metrics
- src/metrics/metrics.controller.ts: 100% in all metrics
- src/payments/pix.service.ts: Stmts 75.65%, Branch 67.02%, Funcs 100%, Lines 75.22%
- src/zk/zk.service.ts: Stmts 56.3%, Branch 57.57%, Funcs 100%, Lines 55.55%

Modules with Low Coverage (next targets)

- src/main.ts, src/app.module.ts, controllers without specs (analytics, memory, webhooks, zk.controller)
- guards: jwt/session/mfa/admin e guarda de risco determinística
- src/chain/chain.service.ts, src/chain/soroban.service.ts
- src/governance/governance.service.ts

Stability and Teardown

- `--detectOpenHandles` (Unit/E2E): no leaks.
- Note: Without `--detectOpenHandles`, Jest may force-exit a worker due to active timers. Standardizing this flag in CI helps identify sources early.

How to Generate Reports Locally

```bash
# Unit tests with coverage and handle detection
cd ../../03-backend/backend
npm run test -- --coverage --detectOpenHandles

# E2E with handle detection
npm run test:e2e:detect

# Combined execution (unit + e2e) with coverage
npm run test:all --silent
```

Note on Integration Environment

- To re-enable the on-chain PoR publication test, configure real environment variables (network, keys and contracts) and run in integration mode. See `../../03-backend/backend/.env.test.example` and `docs/E2E_TESTING.md`.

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
