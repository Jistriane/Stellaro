<!-- markdownlint-disable-file MD025 MD032 MD012 -->

# Weekly Priority Checklist - Production Readiness

Date baseline: 2026-05-30
Scope: Close all current release blockers and reach the Testnet release go/no-go quality gate. Active operations are Testnet-only (`Test SDF Network ; September 2015`).

## Ownership Model

- Program Lead: tracks cross-team dependencies and go/no-go readiness.
- Security Lead: owns dependency and runtime security hardening.
- Backend Lead: owns financial integrations, API reliability, and backend test coverage.
- Frontend Lead: owns UI critical flows and frontend regression coverage.
- Smart Contract Lead: owns DEX integration, contract interface parity, and deployment evidence.
- QA Lead: owns E2E coverage and release evidence quality.
- DevOps Lead: owns CI reliability, observability, and rollback rehearsals.

## Week 1 - Security Blockers

Owner set: Security Lead, Backend Lead, DevOps Lead

- [x] Close all high severity npm vulnerabilities.
- [x] Re-run dependency scans in local baseline and publish updated report snapshot.
- [x] Validate no production-breaking package updates.
- [x] Run backend and frontend build smoke checks after upgrades.
- [ ] Publish approved dependency upgrade changelog.

Week 1 exit gate:
- [x] High severity vulnerabilities = 0.
- [x] CI security jobs green on default branch.
- [x] Rollback procedure tested for dependency rollback.

## Week 2 - Live Integrations (Replace Stubs)

Owner set: Backend Lead, Security Lead, QA Lead

- [ ] Move PIX critical flow to live-ready integration path in staging.
- [ ] Move x402 flow to live mode in staging with validated credentials.
- [ ] Move Etherfuse flow to live mode in staging with validated credentials.
- [x] Enforce explicit fallback behavior and telemetry for all integration states.
- [ ] Validate end-to-end settlement paths with signed evidence.

Week 2 exit gate:
- [ ] Three financial E2E flows completed in staging.
- [ ] Monitoring alerts exist for integration failure modes.
- [x] No silent fallback from live to stub without alert.

Week 2 progress evidence (2026-05-30):
- Payments fallback telemetry validated via automated tests (services + controllers).
- Financial readiness endpoint added (`/health/integrations/financial`) with strict live-mode validation toggle (`FINANCIAL_INTEGRATIONS_REQUIRE_LIVE=true`).
- Manual CI workflow added for staging proof capture: `.github/workflows/financial-readiness-gate.yml`.
- Operational runbook for staging gate execution: `docs/WEEK2_STAGING_FINANCIAL_GATE.md`.
- Current automated result: 7 suites passed, 61 tests passed.

## Week 3 - DEX and Contract Completion

Owner set: Smart Contract Lead, Backend Lead, QA Lead

- [ ] Complete real DEX integration path.
- [ ] Expose and validate missing admin/adapter methods required for operations.
- [ ] Validate ABI compatibility for all mutation scripts.
- [ ] Register all contract IDs in canonical deployment registry.
- [ ] Generate fresh deployment evidence bundle.

Week 3 exit gate:
- [ ] Contract registry updated and reviewed.
- [ ] Read and mutation smoke tests green.
- [ ] No pending DEX placeholder in canonical references.

Week 3 progress evidence (2026-05-30):
- Added Blend readiness endpoint at `GET /defi/blend/positions/status` in `../../03-backend/backend/src/defi/blend/positions.controller.ts`.
- Added focused controller coverage for Blend readiness and real positions path.
- Added one-shot contract evidence helper: `../../02-smart-contracts/contracts/scripts/testnet_week3_evidence.sh`.
- Added real Blend positions controller coverage in `../../03-backend/backend/src/defi/blend/positions.controller.spec.ts`.
- Current focused test result: 2 suites passed, 4 tests passed.

## Week 4 - Test Coverage Expansion

Owner set: Frontend Lead, Backend Lead, QA Lead

- [ ] Add frontend tests for auth, wallet, payments, governance, and profile flows.
- [ ] Expand backend specs for guards/controllers listed as low coverage targets.
- [ ] Add CI quality gate for minimum frontend and backend coverage.
- [ ] Stabilize flaky tests and publish quarantine policy.

Week 4 exit gate:
- [ ] Coverage reaches agreed release threshold.
- [ ] Critical user journeys have deterministic E2E tests.
- [ ] Test pipeline runtime remains within team SLA.

Week 4 progress evidence (2026-05-30):
- Added Soroban VC issuance status coverage in `../../03-backend/backend/src/chain/soroban.service.spec.ts`.
- Current focused test result: 1 suite passed, 13 tests passed.
- Added wallet detection coverage in `../../04-frontend/frontend/src/__tests__/wallet-detection-enforcer.test.tsx`.
- Current focused frontend test result: 1 suite passed, 2 tests passed.
- Added governance vote coverage in `../../04-frontend/frontend/src/__tests__/voting-panel.test.tsx`.
- Current focused frontend test result: 1 suite passed, 2 tests passed.
- Added login email validation coverage in `../../04-frontend/frontend/src/__tests__/login-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 2 tests passed.
- Added passkey session coverage in `../../04-frontend/frontend/src/__tests__/use-passkey-session.test.tsx`.
- Current focused frontend test result: 1 suite passed, 3 tests passed.
- Added dashboard load/render coverage in `../../04-frontend/frontend/src/__tests__/dashboard-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added stablecoin page coverage in `../../04-frontend/frontend/src/__tests__/stablecoin-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added profile auth state coverage in `../../04-frontend/frontend/src/__tests__/profile-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added wallet login fallback coverage in `../../04-frontend/frontend/src/__tests__/wallet-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added loans page coverage in `../../04-frontend/frontend/src/__tests__/loans-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added portfolio page coverage in `../../04-frontend/frontend/src/__tests__/portfolio-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added governance page coverage in `../../04-frontend/frontend/src/__tests__/governance-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added trading page coverage in `../../04-frontend/frontend/src/__tests__/trading-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added chat page coverage in `../../04-frontend/frontend/src/__tests__/chat-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added Pix page coverage in `../../04-frontend/frontend/src/__tests__/pix-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added notifications page coverage in `../../04-frontend/frontend/src/__tests__/notifications-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added docs page coverage in `../../04-frontend/frontend/src/__tests__/docs-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added home page coverage in `../../04-frontend/frontend/src/__tests__/home-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added help page coverage in `../../04-frontend/frontend/src/__tests__/help-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added learn page coverage in `../../04-frontend/frontend/src/__tests__/learn-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added recurring payments page coverage in `../../04-frontend/frontend/src/__tests__/recurring-payments-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added settings page coverage in `../../04-frontend/frontend/src/__tests__/settings-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added DAO page coverage in `../../04-frontend/frontend/src/__tests__/dao-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added insurance page coverage in `../../04-frontend/frontend/src/__tests__/insurance-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added bridge page coverage in `../../04-frontend/frontend/src/__tests__/bridge-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added RWA page coverage in `../../04-frontend/frontend/src/__tests__/rwa-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added SSI page coverage in `../../04-frontend/frontend/src/__tests__/ssi-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added cards page coverage in `../../04-frontend/frontend/src/__tests__/cards-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added v4 page coverage in `../../04-frontend/frontend/src/__tests__/v4-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added risk page coverage in `../../04-frontend/frontend/src/__tests__/risk-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added transactions history page coverage in `../../04-frontend/frontend/src/__tests__/transactions-history-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added risk analysis page coverage in `../../04-frontend/frontend/src/__tests__/risk-analysis-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added dashboard analytics page coverage in `../../04-frontend/frontend/src/__tests__/dashboard-analytics-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added admin analytics page coverage in `../../04-frontend/frontend/src/__tests__/admin-analytics-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added settings advanced page coverage in `../../04-frontend/frontend/src/__tests__/settings-advanced-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added liquidity pools page coverage in `../../04-frontend/frontend/src/__tests__/liquidity-pools-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added liquidity manage page coverage in `../../04-frontend/frontend/src/__tests__/liquidity-manage-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added governance vote page coverage in `../../04-frontend/frontend/src/__tests__/governance-vote-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added examples page coverage in `../../04-frontend/frontend/src/__tests__/examples-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.
- Added DeFi stats page coverage in `../../04-frontend/frontend/src/__tests__/defi-stats-page.test.tsx`.
- Current focused frontend test result: 1 suite passed, 1 test passed.

## Week 5 - Agents and Operations Hardening

Owner set: Backend Lead, QA Lead, DevOps Lead

- [ ] Add automated tests for Python agents orchestration and failure handling.
- [ ] Run pip audit in CI and remediate blocking issues.
- [ ] Execute integrated load tests and capture SLO results.
- [ ] Validate observability dashboards and alert routes.

Week 5 exit gate:
- [ ] Agent test suite in CI with stable pass rate.
- [ ] Load test report approved by Program Lead.
- [ ] Incident playbooks validated by simulation.

## Week 6 - Testnet Release Go/No-Go

Owner set: Program Lead, DevOps Lead, all leads

- [ ] Fill Testnet release checklist using real evidence links and the deployment registry.
- [ ] Run full release candidate rehearsal (deploy and rollback).
- [ ] Verify legal/compliance evidence package completeness.
- [ ] Conduct final go/no-go review meeting and decision log.

Week 6 exit gate:
- [ ] Testnet checklist completed and signed.
- [ ] Release candidate rehearsal successful.
- [ ] Go/no-go decision documented.

## Weekly Cadence

- Monday: plan lock and dependency review.
- Tuesday to Thursday: execution and test evidence collection.
- Friday: release review, risk register update, and next-week lock.

## Escalation Rules

- Any blocker older than 48h escalates to Program Lead.
- Any security regression re-opens Week 1 gate immediately.
- Any failed critical E2E blocks release progression.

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
