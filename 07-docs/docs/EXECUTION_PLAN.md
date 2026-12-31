# Production Readiness Execution Plan - Stellaro

Date baseline: 2026-05-30
Plan horizon: 6 weeks
Objective: close all release blockers and reach auditable readiness for the Testnet-only v1 release (Stellar Testnet `Test SDF Network ; September 2015`).

## Current Baseline

- Estimated maturity: 60% (execution reality).
- Main blockers: security vulnerabilities, live integration completeness, DEX pending work, test depth, and operations evidence.
- Decision target: approved go/no-go after full checklist evidence.

## Priority Streams

1. Security hardening and dependency risk closure.
2. Live financial integrations (remove critical stubs in staging).
3. DEX and smart contract runtime completion.
4. Frontend and backend test coverage expansion.
5. Agents, load testing, and operations hardening.
6. Final Testnet release evidence and governance go/no-go decision.

## Six-Week Delivery Plan

### Week 1 - Security Blockers

Goals:
- Close all high severity npm vulnerabilities.
- Re-run security scans in CI and publish signed report.
- Validate rollback safety for dependency changes.

Deliverables:
- Updated security report.
- Dependency change log with risk notes.
- Green security jobs in CI.

Exit criteria:
- High severity vulnerabilities = 0.
- No critical regression in backend/frontend smoke tests.

### Week 2 - Live Integrations in Staging

Goals:
- Validate PIX, x402, and Etherfuse in live mode in staging.
- Enforce explicit fallback telemetry and alerting.

Deliverables:
- Staging E2E evidence for each integration.
- Alert rules and dashboard annotations.

Exit criteria:
- Three critical financial journeys complete in staging.
- No silent live-to-stub fallback.

### Week 3 - DEX and Contract Completion

Goals:
- Complete real DEX integration path.
- Validate required contract methods and ABI compatibility.
- Refresh contract registry and deployment evidence.

Deliverables:
- Updated contract deployment registry.
- Mutation/read smoke evidence bundles.

Exit criteria:
- DEX path operational in test environment.
- No pending contract interface blockers for release scope.

### Week 4 - Test Expansion and Stability

Goals:
- Expand frontend tests for auth, wallet, payments, governance.
- Expand backend coverage for guards/controllers and low-coverage modules.
- Establish CI coverage thresholds.

Deliverables:
- New automated tests and trend report.
- Flake triage list with ownership.

Exit criteria:
- Coverage reaches release threshold.
- Critical user journeys protected by deterministic tests.

### Week 5 - Agents and Operations Hardening

Goals:
- Add automated tests for Python agents.
- Execute pip audit in CI.
- Run integrated load tests and SLO validation.

Deliverables:
- Agent CI test suite.
- Load test report and incident simulation evidence.

Exit criteria:
- Agent suite stable in CI.
- Operations readiness evidence approved.

### Week 6 - Testnet Release Readiness and Decision

> Stellaro v1 runs exclusively on Stellar Testnet (`Test SDF Network ; September 2015`); all active operations are Testnet-only.

Goals:
- Complete the Testnet release evidence with real links in the deployment registry.
- Rehearse release candidate deployment and rollback on Testnet.
- Conduct final go/no-go governance review for the Testnet-only v1 release.

Deliverables:
- Signed checklist.
- Decision record with rationale.

Exit criteria:
- All readiness gates satisfied.
- Go/no-go decision formally recorded.

## Roles and Governance

- Program Lead: schedule, dependency arbitration, decision facilitation.
- Security Lead: vulnerability and policy closure.
- Backend Lead: integration correctness and reliability.
- Frontend Lead: user journey reliability and test quality.
- Smart Contract Lead: on-chain interfaces and deployment evidence.
- QA Lead: E2E quality and evidence consistency.
- DevOps Lead: CI, observability, release/rollback rehearsal.

## Tracking Metrics

- Security: high/moderate vulnerability trend.
- Reliability: pass rate of critical E2E suites.
- Delivery: weekly gate pass/fail by stream.
- Performance: SLO adherence from load tests.
- Readiness: Testnet release evidence completion percentage.

## Related Execution Documents

- Weekly ownership checklist: WEEKLY_PRIORITY_CHECKLIST.md
- Daily acceptance criteria: DAILY_ACCEPTANCE_CRITERIA.md
- Week 1 PR plan: WEEK1_PR_PLAN.md
- CI mandatory checks: CI_MANDATORY_CHECKS.md
- Daily risk matrix: DAILY_RISK_MATRIX.md

## Change Control Rules

- Any new high-severity finding re-opens Week 1 gate.
- Any failed critical E2E blocks release progression.
- Any contract ABI-breaking change requires explicit migration note and review.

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
