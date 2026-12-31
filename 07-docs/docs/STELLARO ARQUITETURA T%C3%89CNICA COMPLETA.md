**Date:** 2026-12-31 | **Status:** Testnet release `20261231T070029Z` deployed (19/19 contracts)

> **Network policy:** Stellaro v1 runs **exclusively on Stellar Testnet** (`Test SDF Network ; September 2015`); all active operations are Testnet-only.

## Testnet Architecture (2026-12-31)

Canonical deployment data:
- Machine-readable manifest: [`contracts/deployments/testnet-latest.json`](../../02-smart-contracts/contracts/deployments/testnet-latest.json)
- Release snapshot: `contracts/deployments/testnet-release-20261231T070029Z/manifest.json`
- Registry with Stellar Expert links and WASM SHA-256 hashes: [`SMART_CONTRACT_DEPLOYMENT_REGISTRY.md`](SMART_CONTRACT_DEPLOYMENT_REGISTRY.md)
- Deployment guide: [`CONTRACT_DEPLOYMENT_GUIDE.md`](CONTRACT_DEPLOYMENT_GUIDE.md)
- Documentation index: [`START_HERE.md`](START_HERE.md)

Stellaro v1 is a deterministic financial protocol on Stellar Testnet composed of three deterministic service layers, bilingual web/mobile clients and 19 Soroban contracts. No autonomous AI agents are used in the critical financial path.

## System Overview Diagram

```mermaid
flowchart TB
  subgraph Clients
    W["Web · Next.js 16 · next-intl pt-BR/en"]
    M["Mobile · Expo 54 · React Native 0.81"]
  end

  W --> API["Backend API · NestJS 11"]
  M --> API

  API --> AUTH["Auth · Passkey / JWT / Session"]
  API --> RISK["Deterministic Risk & Compliance"]
  API --> PAY["Payments · PIX / x402 / Etherfuse (stub or live)"]
  API --> CORE["Domain services · LoansPool · Exchange · Settlement · Support"]

  AUTH --> DB[("PostgreSQL")]
  RISK --> DB
  CORE --> DB
  API --> CACHE[("Redis")]
  API --> OBS["Prometheus · Grafana · Metrics"]

  CORE --> RPC["Soroban RPC · Stellar Testnet"]
  RPC --> SC["19 Soroban contracts · release 20261231T070029Z"]
  CORE --> ORACLE["Reflector oracle · stub or live"]
```

## Core Flow Diagrams

### Onboarding and STLT-BRL

```mermaid
flowchart TD
  U["User"] --> CPF["Synthetic CPF validation (off-chain)"]
  CPF --> PASS["Passkey session + wallet"]
  PASS --> KYC["KYC / VC compliance gate"]
  KYC --> DEP["Anchor stub deposit BRL"]
  DEP --> MINT["Mint STLT-BRL on Stellar Testnet"]
  MINT --> USE["Transfer / burn STLT"]
  USE --> WD["Anchor stub withdraw / redeem BRL"]
```

### Lending and Collateral Monitoring

```mermaid
flowchart TD
  L["Lender supplies STLT"] --> POOL["LoansPool"]
  B["Borrower requests credit"] --> GATE["KYC / VC gate"]
  GATE --> PRICE["Reflector price · stub or live"]
  PRICE --> COL["Collateral value + LTV check"]
  COL --> POOL
  POOL --> DEBT["Debt position + auditable LTV event"]
  DEBT --> MON["CollateralMonitorService"]
  MON --> GAUGE["Prometheus gauge stellaro_stlt_collateral_ratio_bps"]
  GAUGE --> RATIO{"Collateral ratio"}
  RATIO -- ">= 130%" --> OK["Healthy"]
  RATIO -- "120% - 130%" --> WARN["Preventive alert"]
  RATIO -- "< 120%" --> CRIT["Emergency alert + freeze minting"]
```

### RWA, Governance and Recurring Payments

```mermaid
flowchart LR
  SSI["SSI / VC Registry"] --> GOV["Governance"]
  GOV --> DAO["DAO Governance"]
  RWA["RWA Tokenizer"] --> MKT["RWA Marketplace"]
  STLT["Stablecoin STLT"] --> REC["Recurring Payments"]
  GOV --> VAULT["Institutional Vault"]
  GOV --> INS["Insurance Pool"]
```

### Deploy, Release and Audit Gate

```mermaid
flowchart TD
  CODE["Code change"] --> CONTRACT["cargo fmt · clippy · tests (19 crates)"]
  CONTRACT --> BUILD["Build 19 WASMs (wasm32v1-none)"]
  BUILD --> DEPLOY["deploy-testnet.sh · Stellar CLI identity"]
  DEPLOY --> MANIFEST["testnet-latest.json + release manifest (IDs + SHA-256)"]
  MANIFEST --> REGISTRY["Docs registry · Stellar Expert links + hashes"]
  REGISTRY --> CI["CI gates · SBOM · i18n parity · bilingual docs"]
  CI --> AUDIT{"Independent external audit"}
  AUDIT -- "Pending" --> BLOCK["Production gated by external audit"]
```

## Soroban Contract Inventory

The 19 deployed Soroban modules are:
`vc_registry`, `risklock`, `stablecoin`, `zk_verifier`, `loans_pool`, `portfolio`, `governance`, `batch_executor`, `mev_guard`, `rwa_tokenizer`, `institutional_vault`, `dao_governance`, `recurring_payments`, `insurance_pool`, `bridge_adapter`, `rwa_marketplace`, `liquid_staking`, `multisig_adapter`, `referral_system`.

Contract IDs, Stellar Expert Testnet links and WASM SHA-256 hashes are maintained in the registry and manifest listed above.

## Deterministic Services

- **Support:** `DeterministicSupportService` with read-only KYC, order and PIX context.
- **Risk:** `DeterministicRiskGuard` and deterministic credit/risk rules.
- **Collateral:** `CollateralMonitorService` exposes `stellaro_stlt_collateral_ratio_bps` and alerts at 130% preventive and 120% emergency thresholds.
- **Onboarding:** off-chain synthetic CPF validation and Passkey session flow.
- **Payments:** Anchor stub for STLT-BRL deposit/withdraw and stub/live PIX, x402 and Etherfuse rails.
- **Credit:** deterministic `loans_pool` simulation/supply/borrow/repay/liquidate service with Reflector price adapter (stub/live).
- **Operational Support:** deterministic exchange, settlement, notifications and tax-reporting helpers.

## Security, Observability and CI Gates

- CI runs contract formatting, clippy, tests, WASM build, backend Jest, frontend typecheck/lint/Vitest/build, mobile typecheck/lint/Jest, i18n parity, bilingual docs and repository guardrails.
- Security Gate generates a CycloneDX SBOM and uploads it as a CI artifact.
- Prometheus rules include backend health, error rate, latency, infrastructure and STLT collateralization alerts below 130% and below 120%.
- No secrets are committed; `.env.example` is the only tracked environment template.
- All active operations remain Testnet-only; independent external audit is required before any production network release.

## Current Testnet Deployment

- **Network:** Stellar Testnet (`Test SDF Network ; September 2015`)
- **Release:** `20261231T070029Z`
- **Deployer (public):** `GDCYFDDGS3RKXCBVU4S3K7XPI3KNRSTV4F2YFJ7YN7DFKRMLP4MSAPX4`
- **Result:** 19/19 contracts deployed
- **Manifest:** `contracts/deployments/testnet-latest.json`
- **Release snapshot:** `contracts/deployments/testnet-release-20261231T070029Z/manifest.json`

## Implementation History

| Milestone | Current State |
| :--- | :--- |
| Identity / SSI | Passkey sessions, verifiable credentials and ZK verifier contracts |
| RWA | Tokenizer, marketplace, allowlisting and institutional vaults |
| Stablecoin | STLT-BRL guarded mint/burn, risk lock and Anchor stub flow |
| Credit | Deterministic loans pool with LTV enforcement, auditable events and Reflector oracle adapter |
| Governance | Governance and DAO governance with multisig adapter |
| Recurring and Insurance | Recurring payments and insurance pool contracts |
| Cross-chain | Bridge adapter and MEV guard |
| Mobile and Web | Bilingual pt-BR/en interfaces with shared design language |
| Delivery | Testnet release `20261231T070029Z`, 19 WASMs, manifest and registry updated |

## Next Gate (Independent Security Audit)

A production network release is not approved. Before any production discussion, the project requires an independent third-party smart contract audit, review of the 19 deployed contracts and operational evidence. Until then, Stellaro v1 remains Testnet-only.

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
