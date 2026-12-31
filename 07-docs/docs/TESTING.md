# Testing Guide

## Scope

Stellaro testing includes application, contract, and integration reliability checks.

## Test Levels

- Unit tests: service and contract logic
- Integration tests: module boundaries and persistence
- E2E tests: user-critical workflows
- Smoke tests: environment and deployment verification

## Minimum Quality Gates

- All critical flows pass in CI
- No unresolved high-severity failures
- Regression checks for auth, payments, and governance

## Recommended Commands

- `npm test`
- `npm run test:e2e`
- `npm run test:smoke`
- Contract-specific test commands in `contracts/`

## x402 Coverage

x402 has a dedicated integration and testing documentation set:

- Integration guide: `docs/X402_INTEGRATION.md`
- Testing guide: `docs/X402_TESTING.md`

Focused backend specs:

- `cd ../../03-backend/backend && npm test -- src/payments/x402.service.spec.ts src/payments/x402.controller.spec.ts`

Required release checks for x402:

- Status endpoint returns expected mode for target environment.
- Quote endpoint returns valid settlement payload and x402 headers.
- Pix UI renders x402 posture and quote generation flow.

## Etherfuse Coverage

Etherfuse has a dedicated integration and testing documentation set:

- Integration guide: `docs/ETHERFUSE_INTEGRATION.md`
- Testing guide: `docs/ETHERFUSE_TESTING.md`

Focused backend specs:

- `cd ../../03-backend/backend && npx jest src/payments/etherfuse.service.spec.ts src/payments/etherfuse.controller.spec.ts --runInBand`

Required release checks for Etherfuse:

- Status endpoint returns expected mode for target environment.
- Quote endpoint returns valid conversion payload.
- Order endpoint creates valid order payload from quote id.
- Pix UI renders Etherfuse posture, quote generation, and order creation flow.

## Evidence

All release candidates must generate test evidence artifacts for audit trails.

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
