# Stellaro — Stellar Testnet Fintech Infrastructure

[![CI](https://github.com/Jistriane/Stellaro/actions/workflows/ci.yml/badge.svg)](https://github.com/Jistriane/Stellaro/actions/workflows/ci.yml)
[![Security Gate](https://github.com/Jistriane/Stellaro/actions/workflows/security-gate.yml/badge.svg)](https://github.com/Jistriane/Stellaro/actions/workflows/security-gate.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Network: Stellar Testnet](https://img.shields.io/badge/Network-Stellar%20Testnet-purple.svg)](https://stellar.expert/explorer/testnet)

> **Language / Idioma:** English (current) | [Português (Brasil)](./README.pt-BR.md)

## Current Environment & Scope

- **Active network:** **Stellar Testnet only** (`Test SDF Network ; September 2015`).
- **Deployment scope:** All 19 smart contracts were deployed to Stellar Testnet in release `20261231T070029Z`; all active operations are Testnet-only.
- **Security notice:** Automated checks and unit tests do **not** replace an independent third-party smart contract audit. External audit is a mandatory gate before any production network release.
- **Credit & Risk logic:** Deterministic on-chain rules inside Soroban contracts. External autonomous AI agents are deprecated and blocked from critical financial decision paths.
- **External rails (PIX / KYC / Cards):** Configured in `stub` or `disabled` mode for local and Testnet execution (zero paid API cost).

## Architecture Overview

| Layer | Stack | Status |
|---|---|---|
| Smart Contracts | 19 Soroban crates (Rust 1.92, `wasm32v1-none`) | 19 WASMs; 133 tests green; deployed to Stellar Testnet on 2026-12-31 (release `20261231T070029Z`) |
| Backend API | NestJS 11, Prisma 7.8, PostgreSQL, Redis | Builds cleanly; 92 suites / 545 tests green; collateral monitor 130%/120% |
| Web Frontend | Next.js 16, React 19, `next-intl` (pt-BR + en), Vitest | Bilingual pt-BR / en with live switcher; typecheck, lint, 49 suites / 68 tests & build green |
| Mobile App | Expo 54, React Native 0.81, TypeScript 5.9 | Bilingual PT-BR/EN on all 7 screens; typecheck, lint (0 warnings) & 5 suites / 20 tests green |

## Core Testnet Deliverables

1. **Onboarding (CPF synthetic validation + Passkey Wallet):** WebAuthn / Passkey wallet creation on Stellar Testnet.
2. **STLT-BRL Token & Anchor Stub:** Soroban `stablecoin` contract on Testnet with guarded mint/burn and access control.
3. **Deterministic On-Chain Credit:** Soroban `loans_pool` with cumulative debt LTV enforcement, overflow protection, and auditable events.

## Instawards Evidence Package

- [Testnet evidence package](./07-docs/docs/INSTAWARDS_EVIDENCE.md)
- [Reproducible verification script](./06-infra-devops/scripts/verify-instawards-deliverables.sh)
- [Bilingual docs index](./07-docs/docs/DOCUMENTATION_INDEX.md)

## Quick Verification

```bash
python3 06-infra-devops/scripts/check-docs-bilingual.py
(cd 02-smart-contracts/contracts && cargo fmt --all -- --check && cargo clippy --workspace --all-targets && cargo test --workspace && cargo build --release --target wasm32v1-none --workspace)
(cd 03-backend/backend && npx prisma generate && npm run build && npm test -- --watchAll=false)
(cd 04-frontend/frontend && node scripts/check-i18n-parity.mjs && node scripts/check-hardcoded-strings.mjs && npx tsc --noEmit && npm run lint && npm test && npm run build)
(cd 05-mobile/mobile && npm run typecheck && npm run lint && npm test)
```

## Testnet Deployment (2026-12-31)

- **Network:** Stellar Testnet (`Test SDF Network ; September 2015`)
- **Release:** `20261231T070029Z`
- **Deployer (public):** `GDCYFDDGS3RKXCBVU4S3K7XPI3KNRSTV4F2YFJ7YN7DFKRMLP4MSAPX4`
- **Manifest:** [`02-smart-contracts/contracts/deployments/testnet-latest.json`](./02-smart-contracts/contracts/deployments/testnet-latest.json)
- **Release snapshot:** `02-smart-contracts/contracts/deployments/testnet-release-20261231T070029Z/manifest.json`
- **Registry with explorer links and hashes:** [`07-docs/docs/SMART_CONTRACT_DEPLOYMENT_REGISTRY.md`](./07-docs/docs/SMART_CONTRACT_DEPLOYMENT_REGISTRY.md)
- **Result:** 19/19 contracts deployed

| Contract Module | Contract ID | Stellar Expert (Testnet) | WASM SHA-256 |
| :--- | :--- | :--- | :--- |
| `vc_registry` | `CAH5MOFVSL7JQD7H3HIPDWNLK4T73WQQJXE4ZFBCTE37UN3S6YNU62GI` | [Testnet](https://stellar.expert/explorer/testnet/contract/CAH5MOFVSL7JQD7H3HIPDWNLK4T73WQQJXE4ZFBCTE37UN3S6YNU62GI) | `7cf0bad0936e1996ffd3b29c1edcb2ff4cd35e35b213781a3beef2ab68f8aef0` |
| `risklock` | `CAFOZBOXKZP4MGS2OXPRFTKQZA4EKYOTW3SGZSRDIE6TJYO6TBNONQOW` | [Testnet](https://stellar.expert/explorer/testnet/contract/CAFOZBOXKZP4MGS2OXPRFTKQZA4EKYOTW3SGZSRDIE6TJYO6TBNONQOW) | `f5c6ff9a44bfb5449fd8fe1a78b44675f8e5da25c2d950eb9f09c1564b7e538a` |
| `stablecoin` | `CBJXVDYXK3RXSVJXD6VSTD5COQDYWJWRZBT44KGVU7GZMGYMPI2NDTHP` | [Testnet](https://stellar.expert/explorer/testnet/contract/CBJXVDYXK3RXSVJXD6VSTD5COQDYWJWRZBT44KGVU7GZMGYMPI2NDTHP) | `b9ead7298b3b7c2542e913848967506d371f7b09fa4e2d434c38b2c6f1382f45` |
| `zk_verifier` | `CC6JUV6G6NBRKUKW2HG5FL2ENIZYFOKZVC763STQQM2TGLQGPSTHFEMC` | [Testnet](https://stellar.expert/explorer/testnet/contract/CC6JUV6G6NBRKUKW2HG5FL2ENIZYFOKZVC763STQQM2TGLQGPSTHFEMC) | `dbfbf66e9486dc5ffac995d675fb2d1e7c36721bb770d3ca8460405bb0b17c57` |
| `loans_pool` | `CCYSWJAADYFZ2NBJS7QG6WZQ7TSAWNF4ISPVJYGWOQTT3E5DZARXSYVT` | [Testnet](https://stellar.expert/explorer/testnet/contract/CCYSWJAADYFZ2NBJS7QG6WZQ7TSAWNF4ISPVJYGWOQTT3E5DZARXSYVT) | `4a417385b4478a94d4e4f88561e409c13e31ef12398f68e7ba10e13a9bcf2145` |
| `portfolio` | `CCHF3GZJIRKPHCE2UXWRB6SX4J3TNRUT4YBBPQZARIR7JGDRYOAKJ5RI` | [Testnet](https://stellar.expert/explorer/testnet/contract/CCHF3GZJIRKPHCE2UXWRB6SX4J3TNRUT4YBBPQZARIR7JGDRYOAKJ5RI) | `603d9499a568f45b62bbd2cada9afd073ce98837ef95b830cfcdc9b5c35cbb42` |
| `governance` | `CBCKGKXKET7VWKV73KBSLBSDM4SCTRWOYCBIOPV6CN5YKDEC5LLAUF57` | [Testnet](https://stellar.expert/explorer/testnet/contract/CBCKGKXKET7VWKV73KBSLBSDM4SCTRWOYCBIOPV6CN5YKDEC5LLAUF57) | `6eef3fa6f9edb0c603f8ee802fb13c2f5177ddb3aa02ab3793616296fa7ff32e` |
| `batch_executor` | `CBFMWJFX3TFTH25F7IRLOCGEIJONF2U7TFIS7X3W4ZMUN7XQDWRIZRRX` | [Testnet](https://stellar.expert/explorer/testnet/contract/CBFMWJFX3TFTH25F7IRLOCGEIJONF2U7TFIS7X3W4ZMUN7XQDWRIZRRX) | `0f5b701433f64793b8ebe1e8b890256d3a724ced329642134c60d2d41356ce99` |
| `mev_guard` | `CA2ICQSNRI56ZFHWM3HIEYIDCN46ZM3VS6V5LCXJ2DDPM2QPFHWBD4BY` | [Testnet](https://stellar.expert/explorer/testnet/contract/CA2ICQSNRI56ZFHWM3HIEYIDCN46ZM3VS6V5LCXJ2DDPM2QPFHWBD4BY) | `0d13413c34b5b3ce9ee7bb7d4d9161787bab744f6e896e63d5fd836ab413f120` |
| `rwa_tokenizer` | `CCS5LIBRQZUEI5IMD4X74SRZJDGQ7KIDYJKPUAFK2EK7SALH7JTUXM2T` | [Testnet](https://stellar.expert/explorer/testnet/contract/CCS5LIBRQZUEI5IMD4X74SRZJDGQ7KIDYJKPUAFK2EK7SALH7JTUXM2T) | `54af1c14f399ba964b3c2048824e5e6cdbc8224f126b91d7b740088942ce0e94` |
| `institutional_vault` | `CBX446YDT6DQV5E7KWGGVH7N2PZMOAKR2TZZ2WOGVSMPNV4CHAH4F4ZG` | [Testnet](https://stellar.expert/explorer/testnet/contract/CBX446YDT6DQV5E7KWGGVH7N2PZMOAKR2TZZ2WOGVSMPNV4CHAH4F4ZG) | `a1f078aca8d7279034978c44b4b30cba25676d3f1b70e193988f323ce31dd472` |
| `dao_governance` | `CB2JT7DXYWCRFF5AIID7ZI4FNLIWEDMMC56UPIUJIRCEVS66GSO43TQS` | [Testnet](https://stellar.expert/explorer/testnet/contract/CB2JT7DXYWCRFF5AIID7ZI4FNLIWEDMMC56UPIUJIRCEVS66GSO43TQS) | `e4f8e066ee736261bd77c0be5773844b18a1b12701cf519f300503edda360af4` |
| `recurring_payments` | `CCSLULUIJZ2WMBOLOYUISX22BX7LKS6VJ2J75U7S5CGNAUNQQ6M6BPFM` | [Testnet](https://stellar.expert/explorer/testnet/contract/CCSLULUIJZ2WMBOLOYUISX22BX7LKS6VJ2J75U7S5CGNAUNQQ6M6BPFM) | `c7a691e296b3de391b89642476d5ecca4fd7f4492d6f8a6beaf89e341fced3da` |
| `insurance_pool` | `CDFEJ4G67OQJ2VDXVP2UQX5VJPL3LZOU23K2WCMS7MKCLO3KFDXHHTKL` | [Testnet](https://stellar.expert/explorer/testnet/contract/CDFEJ4G67OQJ2VDXVP2UQX5VJPL3LZOU23K2WCMS7MKCLO3KFDXHHTKL) | `76bbc7f22da075152b3430f80803017a7c7ee0803125cf6b789e4631bdbdedda` |
| `bridge_adapter` | `CDSCZJSDFFU36CJZZE6JQW2D2MBJF5X5TTFOIU5JYEEDI7M6H74OMWLM` | [Testnet](https://stellar.expert/explorer/testnet/contract/CDSCZJSDFFU36CJZZE6JQW2D2MBJF5X5TTFOIU5JYEEDI7M6H74OMWLM) | `730b53c0ba157d03ed12278322532efc3282ba34ebdfa4bce95ab6370ff94a33` |
| `rwa_marketplace` | `CC24VPEFS3TAH4G4HD7GMOVN4Q3Q4RWICT54FTLMHRPVFD32KXXP3OSG` | [Testnet](https://stellar.expert/explorer/testnet/contract/CC24VPEFS3TAH4G4HD7GMOVN4Q3Q4RWICT54FTLMHRPVFD32KXXP3OSG) | `30a057d36855a9356f50883085076c86c7fea973985c1591a3e7d72fdf1b3d67` |
| `liquid_staking` | `CBTXR7JGDXSUADHCP2ZZQ6IH6GMGCWUOURVJMUNF6ORW3C26H2R2PBRN` | [Testnet](https://stellar.expert/explorer/testnet/contract/CBTXR7JGDXSUADHCP2ZZQ6IH6GMGCWUOURVJMUNF6ORW3C26H2R2PBRN) | `81c196fa78956e981c06c25c11bcd8388ff0e91e79c890ccb33365074ab3dffc` |
| `multisig_adapter` | `CC44PUOTH5MYW32AYRPLMMKF6353OJ47M4ET4X53GSTOWGU7A5OCNSQO` | [Testnet](https://stellar.expert/explorer/testnet/contract/CC44PUOTH5MYW32AYRPLMMKF6353OJ47M4ET4X53GSTOWGU7A5OCNSQO) | `ec1466e1f73a1755e8c687219b508ab79f70081346925e9adf6bd0482a402ebb` |
| `referral_system` | `CDCMZLHPGWNTYXYQW4JQRLBKQ7NP7LDIVLZ3LAQGVMPR7RE3T3RNUTTK` | [Testnet](https://stellar.expert/explorer/testnet/contract/CDCMZLHPGWNTYXYQW4JQRLBKQ7NP7LDIVLZ3LAQGVMPR7RE3T3RNUTTK) | `44282ec6b8b82ea4cdecc3660431b80781745c754b2be7cd5d84822e1848158d` |

## Deployment Transactions (release `20261231T070029Z`)

Stellar Expert Testnet links for the 19 contract deployment transactions:

| Contract | Deployment TX |
| :--- | :--- |
| `vc_registry` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/5d73ca18e80a2b7fef512a3ac01e35bb008d831d6fc3b1cd7a5570841d6f526f) |
| `risklock` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/49de856b1e226080d4e24f6bb263288f89b9b7357460b7414086a568dff309d7) |
| `stablecoin` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/5f2ceea134771cd66661aba316da918a8d509dc018cfc56ae8bb19e9823772b4) |
| `zk_verifier` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/807d503fc73bf810c19c83d0c67de58e754bc32992ac8b80c435dfc26a6a9818) |
| `loans_pool` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/fbdc14e6b0c57cf50d6b444c18963ea9f87ec7836938dcf873181a3c53c622c2) |
| `portfolio` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/09515b278ce3183ee380ae2182be91db24d78ec0799b8ae8861814d4e143791a) |
| `governance` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/7d68c1bc28c1c99fb94f7e4e3a27b488a34d1964e702c05d7e6c25ba0d0f0c2a) |
| `batch_executor` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/2dd2a9be8f228e4e3d238c5da601fe11a1a44a30957b5b167cf98886b3e171f2) |
| `mev_guard` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/3fc9fc2326078eb99bc4ac0e1c6a12b3a0283fcd10f1b6178ceb51f8236677fd) |
| `rwa_tokenizer` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/934e62dc02f7d67e52901ecf0f6a85bc00f2fd26b8b5cc6245ea574c95179dc2) |
| `institutional_vault` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/6d54ac71ee7a3cfbf5797702fefd29cb1fb084b7950de59dbc8418a242abc2c2) |
| `dao_governance` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/78fd71a5fdaf6eff7df6d150d35db05021b56d35914d8858db9355676e298292) |
| `recurring_payments` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/b968caf94ac6fe665bb6508c2ec399f636b72118399ca87d9d75597b2fb6b283) |
| `insurance_pool` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/d35d6ae1dd26d91ee4b1aa596dd48d7f124a236e9c0664d2d249bd882c7d2f61) |
| `bridge_adapter` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/2809920f3af6b03f3d0c5fdea49d65c71b2d97f22e6f8374dee4334f31e111f4) |
| `rwa_marketplace` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/95d1104cb2b1c0cdb1344d5f555baa6ae20ed0d779f3c00d4dbf1171845599ce) |
| `liquid_staking` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/d22d3e2da9686305f34c5053b32134cc2d137abaf6fadff624a70e515110a3a5) |
| `multisig_adapter` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/1482330eb05d7ece006736240eccad317c10fd0845a49a09f467f0a84d5e26fc) |
| `referral_system` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/539977e8f00a2b2a5eefa04d544dcfd25f960457c3a78af0dd8ea8b0c8b8655a) |

## System Flow Diagrams

### 1. Platform Architecture

```mermaid
flowchart TB
  subgraph Clients
    W["Web · Next.js 16 · next-intl pt-BR/en"]
    M["Mobile · Expo 54 · React Native 0.81"]
  end

  W --> API["Backend API · NestJS 11"]
  M --> API

  API --> AUTH["Auth · Passkey / Email / Wallet / JWT session"]
  API --> RISK["Deterministic risk and compliance"]
  API --> PAY["Payments · PIX / Anchor stub / x402 / Etherfuse"]
  API --> CORE["Domain services · Loans · Exchange · Settlement · Support"]
  API --> OBS["Prometheus · Grafana · Metrics"]

  AUTH --> DB[("PostgreSQL")]
  RISK --> DB
  CORE --> DB
  API --> CACHE[("Redis")]

  CORE --> RPC["Soroban RPC · Stellar Testnet"]
  RPC --> SC["19 Soroban contracts · release 20261231T070029Z"]
  CORE --> ORACLE["Reflector oracle · stub or live"]
```

### 2. Authentication, Synthetic CPF and Passkey Wallet Flow

```mermaid
flowchart TD
  U["User"] --> CHOICE{"Access method"}
  CHOICE --> PASS["Passkey register / login (WebAuthn)"]
  CHOICE --> EMAIL["Email verification code"]
  CHOICE --> WALLET["Freighter / Albedo / Ledger"]
  PASS --> API["Backend auth challenge"]
  EMAIL --> API
  WALLET --> API
  API --> SESSION["HttpOnly session cookie / JWT"]
  SESSION --> LOGIN["/login logged in on Stellar Testnet"]
  LOGIN --> CPF["Synthetic CPF validation off-chain"]
  CPF --> KYC["KYC stub · document and name held off-chain"]
  KYC --> VC["VC registry credential"]
  VC --> FEATURES["Regulated features unlocked"]
  WEB["Web browser"] -.->|"no seed in localStorage"| PASSKEY["Passkey Wallet"]
  NATIVE["iOS / Android native"] --> SECURE["SecureStore WHEN_UNLOCKED_THIS_DEVICE_ONLY"]
```

### 3. STLT-BRL, Anchor Stub PIX and Payment Rails Flow

```mermaid
flowchart TD
  U["User"] --> PIX["/pix deposit or withdraw"]
  PIX --> PIXSTUB["PIX provider stub"]
  PIXSTUB --> ANCHOR["Anchor stub quote and order"]
  ANCHOR --> MINT["stablecoin.mint_guarded"]
  MINT --> STLT["STLT-BRL balance on Testnet"]
  STLT --> USE["Transfer / repay / burn"]
  USE --> BURN["stablecoin.burn"]
  BURN --> REDEEM["Anchor stub redeem BRL"]
  PIX --> X402["x402 settlement rail"]
  PIX --> ETHER["Etherfuse FX rail"]
  X402 --> STATUS["Mode disabled / stub / live report"]
  ETHER --> STATUS
```

### 4. Lending, Collateral and Risk Alert Flow

```mermaid
flowchart TD
  L["Lender supplies liquidity"] --> POOL["loans_pool.deposit"]
  B["Borrower requests credit"] --> GATE["kyc / vc_registry.has_valid_vc"]
  GATE --> PRICE["Reflector price · stub or live"]
  PRICE --> COL["Collateral value + LTV check"]
  COL --> POOL
  POOL --> DEBT["Debt position + auditable borrow event"]
  DEBT --> MON["CollateralMonitorService"]
  MON --> GAUGE["Prometheus gauge stellaro_stlt_collateral_ratio_bps"]
  GAUGE --> RATIO{"Collateral ratio"}
  RATIO -- ">= 130%" --> OK["Healthy"]
  RATIO -- "120% - 130%" --> WARN["Preventive alert"]
  RATIO -- "< 120%" --> CRIT["Emergency alert + freeze minting"]
```

### 5. Deterministic On-Chain Credit Rule (loans_pool)

```mermaid
flowchart TD
  REQ["borrow(amount, collateral_value)"] --> AUTH["borrower.require_auth()"]
  AUTH --> VC{"has_valid_vc(borrower)?"}
  VC -- "false" --> REJECT["panics: compliance failed"]
  VC -- "true" --> SCORE["zk_verifier.is_creditworthy bonus +1000 bps capped at 9500"]
  SCORE --> MAX["max_borrow = collateral_value * ltv_bps / 10000"]
  MAX --> SUM["cur = position(borrower); new_debt = cur + amount"]
  SUM --> LIMIT{"new_debt <= max_borrow?"}
  LIMIT -- "yes and amount == max_borrow" --> LIQ{"total_liquidity >= amount?"}
  LIMIT -- "no, max_borrow + 1" --> REJECT2["panics: exceeds ltv"]
  LIQ -- "true" --> APPROVE["write position + publish BorrowEvent"]
  LIQ -- "false" --> REJECT3["panics: insufficient liquidity"]
```

### 6. Exchange, Quote, Order and Settlement Flow

```mermaid
flowchart TD
  Q["User requests quote on /trading or Mobile Trade"] --> QUOTE["Backend exchange quote · pair and side"]
  QUOTE --> ORDER["Create exchange order"]
  ORDER --> ROUTE["Route order · internal / provider adapter"]
  ROUTE --> TRAVEL["Travel rule evaluation"]
  TRAVEL --> STATUS{"Travel rule status"}
  STATUS -- "CLEARED / NOT_REQUIRED" --> SETTLE["Create settlement"]
  STATUS -- "PENDING / MANUAL_REVIEW / BLOCKED" --> HOLD["Hold or compliance alert"]
  SETTLE --> BROADCAST["Broadcast settlement"]
  BROADCAST --> CONFIRM["Confirm on chain"]
  CONFIRM --> HISTORY["Unified history + timeline"]
  HOLD --> SUPPORT["Deterministic support thread"]
  SETTLE -.->|"retry failed settlement"| RETRY["retrySettlement API"]
```

### 7. SSI, Verifiable Credentials, RWA and Institutional Vault Flow

```mermaid
flowchart LR
  CPF["Synthetic CPF / KYC stub"] --> VC["vc_registry"]
  VC --> ISSUER["Issuer registers / revokes VC"]
  VC --> SSI["SSI wallet and presentation"]
  VC --> RWA["rwa_tokenizer · allowlisted RWA"]
  RWA --> MKT["rwa_marketplace · auctions and bids"]
  RWA --> VAULT["institutional_vault"]
  VC --> ZK["zk_verifier · credit score proofs"]
  ZK --> LOANS["loans_pool"]
```

### 8. Governance, DAO, Recurring Payments and Insurance Flow

```mermaid
flowchart LR
  SSI["SSI / VC Registry"] --> GOV["governance"]
  GOV --> DAO["dao_governance"]
  GOV --> MULTI["multisig_adapter"]
  STLT["stablecoin STLT"] --> REC["recurring_payments"]
  STLT --> INS["insurance_pool"]
  REC --> TREASURY["Treasury / institutional vault"]
  GOV --> VAULT["institutional_vault"]
  GOV --> INS
```

### 9. Mobile App Navigation and Security Flow

```mermaid
flowchart TD
  APP["Expo Mobile App"] --> DASH["Dashboard"]
  APP --> TRADE["Trade"]
  APP --> HIST["History"]
  APP --> LEND["Lending"]
  APP --> MKT["Marketplace"]
  APP --> DAO["DAO"]
  APP --> SUPPORT["Support"]
  DASH --> BAL["Horizon Testnet balances + portfolio"]
  TRADE --> OPS["Quotes / orders / settlements"]
  HIST --> OPS
  LEND --> POOL["loans_pool read + write"]
  MKT --> RWA["rwa_marketplace"]
  DAO --> GOVERN["dao_governance"]
  SUPPORT --> DET["Deterministic support context"]
  ANY["Secure operation"] --> BIO["LocalAuthentication biometrics"]
  BIO --> SEED["SecureStore native seed"]
  WEB["Mobile web"] --> PASSKEY["Passkey Wallet only"]
```

### 10. Risk, Security, Monitoring and Incident Response Flow

```mermaid
flowchart TD
  EVENTS["Contract events + backend metrics"] --> PROM["Prometheus / Grafana alerts"]
  PROM --> COLLAT["Collateral threshold alerts"]
  PROM --> TXFAIL["Transaction failure / oracle latency alerts"]
  TXFAIL --> GUARD["mev_guard / batch_executor checks"]
  COLLAT --> LOCK["risklock.lock(account)"]
  GUARD --> REVIEW["Manual review / HSM stub signing"]
  LOCK --> FREEZE["Block risky operations"]
  REVIEW --> SUPPORT["Support and incident timeline"]
  FREEZE --> SUPPORT
```

### 11. Deploy, CI, Evidence and Release Gate Flow

```mermaid
flowchart TD
  CODE["Code change"] --> CONTRACT["cargo fmt · clippy · 133 tests (19 crates)"]
  CONTRACT --> BUILD["Build 19 WASMs (wasm32v1-none)"]
  BUILD --> DEPLOY["deploy-testnet.sh · Stellar CLI identity"]
  DEPLOY --> MANIFEST["testnet-latest.json + release manifest (IDs + SHA-256)"]
  MANIFEST --> REGISTRY["Docs registry · Stellar Expert links + hashes"]
  MANIFEST --> VERIFY["scripts/verify-instawards-deliverables.sh"]
  VERIFY --> EVIDENCE["INSTAWARDS_EVIDENCE.md / .pt-BR.md"]
  REGISTRY --> CI["CI gates · SBOM · i18n parity · bilingual docs · hardcoded scan"]
  EVIDENCE --> CI
  CI --> AUDIT{"Independent external audit"}
  AUDIT -- "Pending" --> BLOCK["Production gated by external audit"]
```

## Testnet Redeploy

Configure a funded Testnet identity via `stellar keys generate stellaro-testnet-deploy --network testnet --fund` (never commit secrets) and run:

```bash
STELLAR_IDENTITY=stellaro-testnet-deploy ./01-setup/deploy-testnet.sh
```

Deployed Contract IDs and WASM SHA-256 hashes are automatically written to `02-smart-contracts/contracts/deployments/testnet-latest.json` (and the dated release manifest). The latest manifest already contains all 19 Testnet contracts with explorer links documented in the registry. Fresh deployments start uninitialized: initialize `stablecoin` and `loans_pool`, register a valid VC in `vc_registry` and seed pool liquidity before capturing evidence with `06-infra-devops/scripts/verify-instawards-deliverables.sh`.

## Documentation

- [Start Here](./07-docs/docs/START_HERE.md)
- [Documentation Index](./07-docs/docs/DOCUMENTATION_INDEX.md)
- [Technical Architecture (EN)](./07-docs/docs/STELLARO%20ARQUITETURA%20T%C3%89CNICA%20COMPLETA.md) · [pt-BR](./07-docs/docs/STELLARO%20ARQUITETURA%20T%C3%89CNICA%20COMPLETA.pt-BR.md)
- [Smart Contract Deployment Registry](./07-docs/docs/SMART_CONTRACT_DEPLOYMENT_REGISTRY.md)
- [Contract Deployment Guide](./07-docs/docs/CONTRACT_DEPLOYMENT_GUIDE.md)
- [Reflector Setup and LoansPool Oracle Interface](./07-docs/docs/REFLECTOR_SETUP.md)
- [Security Audit Report](./07-docs/docs/SECURITY_AUDIT_REPORT.md)
- [Testnet Manifest](./02-smart-contracts/contracts/deployments/testnet-latest.json)

## License

Licensed under the [MIT License](./LICENSE).
