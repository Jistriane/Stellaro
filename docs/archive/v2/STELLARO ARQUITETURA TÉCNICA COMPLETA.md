# STELLARO COMPLETE TECHNICAL ARCHITECTURE

## Scope

This document defines Stellaro's end-to-end technical architecture across frontend, backend, blockchain, AI automation, observability, and deployment.

## 1. System Overview

Stellaro is a multi-layer platform:
- Bilingual web (pt-BR/en) and mobile applications
- API gateway and deterministic domain services
- 19 Soroban smart contracts on Stellar Testnet (release `20261231T034851Z`)
- Deterministic risk, compliance and support services (no autonomous AI in critical paths)
- Data and observability stack

Core principles:
- Security-first design
- Compliance-ready operations
- Clear on-chain/off-chain boundaries
- Bilingual product runtime (pt-BR / en)
- Stellar Testnet only; all active operations are Testnet-only

## 2. Frontend Layer

### Web
- Next.js 16 + React 19 + next-intl
- Runtime i18n policy: complete pt-BR / en parity with live LanguageSwitcher
- State: Zustand + React Query
- Wallet and signing integrations for Stellar workflows

### Mobile
- Expo/React Native
- Biometric-assisted session flows
- Secure local storage and telemetry hooks

## 3. Backend Layer

- NestJS 11 modular architecture
- Domain modules for auth, deterministic risk, compliance, payments, governance, SSI, RWA, exchange, settlement and analytics
- Prisma/PostgreSQL for persistence, Redis for cache and short-lived coordination
- CollateralMonitorService with Prometheus metric `stellaro_stlt_collateral_ratio_bps` and 130% / 120% thresholds
- Stub/live modes for external rails (PIX, x402, Etherfuse, Anchor, Reflector) with zero paid API cost locally

## 4. Blockchain Layer

- 19 Soroban contracts deployed on Stellar Testnet (release `20261231T034851Z`): `vc_registry`, `risklock`, `stablecoin`, `zk_verifier`, `loans_pool`, `portfolio`, `governance`, `batch_executor`, `mev_guard`, `rwa_tokenizer`, `institutional_vault`, `dao_governance`, `recurring_payments`, `insurance_pool`, `bridge_adapter`, `rwa_marketplace`, `liquid_staking`, `multisig_adapter`, `referral_system`.
- Defensive mechanisms: admin authorization, TTL extension, reentrancy locks, pause controls, compliance gates and auditable events.
- Contract IDs, Stellar Expert Testnet links and WASM SHA-256 hashes: `contracts/deployments/testnet-latest.json` and `docs/SMART_CONTRACT_DEPLOYMENT_REGISTRY.md`.

## 5. Deterministic Risk and Automation Layer

- Deterministic risk, compliance and support services (no autonomous AI agents in critical financial paths)
- Event-driven threat detection and protocol health checks
- Automated notification hooks for policy and compliance actions
- Reflector oracle adapter for collateral pricing (stub/live)

## 6. Security Model

- Passkey and session-based auth controls
- Service-level authorization boundaries
- Contract-level safeguards and strict validation
- Continuous dependency and runtime security checks
- CI Security Gate with CycloneDX SBOM generation and artifact upload

## 7. Observability and Reliability

- Structured logs, metrics, tracing
- Health checks and SLO-focused monitoring
- Incident response workflows with auditable evidence generation

## 8. Testing Strategy

- Unit tests for modules and contracts (19 crates, minimum 3 tests each)
- Backend Jest (92 suites / 545 tests), Frontend Vitest (48 suites / 64 tests), Mobile Jest (4 suites / 18 tests)
- i18n parity and bilingual documentation guardrails
- k6 smoke scenario validated against local stub backend
- Security checks and smoke validations in Testnet

## 9. Deployment and Environments

- Stellar Testnet only (`Test SDF Network ; September 2015`); all active operations are Testnet-only.
- Infrastructure as code for reproducibility
- Controlled release and rollback strategy
- Upgradeability: contracts are upgradeable via Soroban WASM hash updates, restricted to Admin authorization.
- Canonical Testnet manifest: `contracts/deployments/testnet-latest.json` (release `20261231T034851Z`)
- Canonical contract registry (EN + pt-BR): `docs/SMART_CONTRACT_DEPLOYMENT_REGISTRY.md` / `.pt-BR.md`
- Latest deployment uses `deploy-testnet.sh` and writes a dated release manifest with contract IDs and WASM SHA-256 hashes.

## 10. Integration Priorities

- PIX, x402, Etherfuse, Anchor and Reflector integrations: configurable `disabled | stub | live` modes; local/Testnet default is stub with zero paid API cost. Production network use is out of scope until independent external audit.
- Validate contract ABI compatibility before mutation scripts
- Keep deployment and smoke scripts versioned and reproducible
- Ensure backend and contract feature flags are environment-aware

## 11. KPIs and Runtime Objectives

- Availability and error budget targets
- Transaction success rate and latency budgets
- Risk detection responsiveness
- Deployment frequency and recovery time

## 12. Canonical Policy Notes

- This file is the English root architecture summary; `docs/STELLARO ARQUITETURA TÉCNICA COMPLETA.md` and `.pt-BR.md` are the bilingual canonical pair.
- Legacy planning materials may exist for historical context but should not override current runtime policy.
- Testnet release `20261231T034851Z`: 19/19 contracts deployed; Stellar Expert links and WASM SHA-256 hashes in the registry.

## 13. Core Flow Diagrams

```mermaid
flowchart TD
  U["User"] --> CPF["Synthetic CPF validation (off-chain)"]
  CPF --> PASS["Passkey session + wallet"]
  PASS --> KYC["KYC / VC gate"]
  KYC --> DEP["Anchor stub deposit BRL"]
  DEP --> MINT["Mint STLT-BRL on Testnet"]
  MINT --> USE["Transfer / burn STLT"]
  USE --> WD["Anchor stub withdraw / redeem BRL"]
```

```mermaid
flowchart TD
  L["Lender supplies STLT"] --> POOL["LoansPool"]
  B["Borrower requests credit"] --> GATE["KYC / VC gate"]
  GATE --> PRICE["Reflector price stub/live"]
  PRICE --> COL["Collateral + LTV check"]
  COL --> POOL
  POOL --> DEBT["Debt + auditable LTV event"]
  DEBT --> MON["CollateralMonitorService"]
  MON --> METRIC["stellaro_stlt_collateral_ratio_bps"]
  METRIC --> R{"Ratio >= 130%?"}
  R -- "Yes" --> OK["Healthy"]
  R -- "120-130%" --> WARN["Preventive alert"]
  R -- "<120%" --> CRIT["Emergency alert + freeze mint"]
```
