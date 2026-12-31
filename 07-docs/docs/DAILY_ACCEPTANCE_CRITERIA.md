<!-- markdownlint-disable-file MD025 MD032 MD007 MD010 MD033 -->

# Daily Acceptance Criteria - Priority Closure

Date baseline: 2026-05-30
Purpose: Define objective acceptance checks for daily execution tracking.

## Rule Set

- Every completed item must link to evidence (test output, report, commit, or log).
- Every critical item must include rollback verification.
- No item is accepted when only local success exists without CI confirmation.

## Priority 1 - Security Hardening

Daily acceptance:
- [ ] Dependency updates are committed with explicit package diff.
- [ ] Security scan results are attached and reviewed.
- [ ] No new high severity issue introduced.
- [ ] Smoke tests pass after each dependency batch.

Definition of done:
- [ ] High severity count is zero on default branch.
- [ ] Security report updated with timestamp and scan command.

## Priority 2 - Live Financial Integrations

Daily acceptance:
- [x] Integration mode is explicitly tracked (disabled/stub/live) in status endpoints.
- [ ] Live credential validation is tested in staging.
- [x] Failure path emits structured logs and alerts.
- [ ] At least one end-to-end flow is revalidated after changes.

Definition of done:
- [ ] PIX, x402, and Etherfuse live paths validated in staging.
- [ ] No critical path silently falls back without alert.

Evidence snapshot (2026-05-30):
- Payment fallback observability implemented in backend services and status endpoints.
- Financial readiness endpoint implemented: `GET /health/integrations/financial` with strict mode via `FINANCIAL_INTEGRATIONS_REQUIRE_LIVE=true`.
- Targeted test run completed: 7 suites, 61 tests passed (health + payments services/controllers).
- Staging validation command (ready to run):
	- `FINANCIAL_INTEGRATIONS_REQUIRE_LIVE=true curl -sS http://<staging-backend>/health/integrations/financial | jq .`
	- `scripts/financial-integrations-readiness-check.sh https://<staging-backend> true`
- Optional CI evidence path:
	- Run workflow dispatch: `.github/workflows/financial-readiness-gate.yml` with `staging_base_url` + `require_live=true`.
- Operational dispatch helper:
	- `scripts/financial-readiness-dispatch.sh https://<staging-backend> true`
- Artifact fetch helper:
	- `scripts/financial-readiness-fetch-artifact.sh`
- One-shot evidence helper:
	- `scripts/financial-readiness-evidence.sh https://<staging-backend> true`
- Evidence formatter:
	- `scripts/financial-evidence-format.sh financial-readiness.json <staging-backend> <run-id> <timestamp-utc>`
- Full operational procedure: `docs/WEEK2_STAGING_FINANCIAL_GATE.md`.

## Priority 3 - DEX and Smart Contract Runtime

Daily acceptance:
- [ ] ABI compatibility checks run for changed contracts.
- [ ] Read and mutation smoke tests executed for touched modules.
- [ ] Contract registry updated for every new deployed ID.
- [ ] Script outputs archived in evidence report.

Evidence snapshot (2026-05-30):
- Week 3 evidence helper added: `../../02-smart-contracts/contracts/scripts/testnet_week3_evidence.sh`.
- Blend readiness endpoint added for DEX operational posture: `GET /defi/blend/positions/status`.

Definition of done:
- [ ] DEX flow is operational in test environment.
- [ ] Required contract methods are callable and verified.

## Priority 4 - Test Coverage and Stability

Daily acceptance:
- [ ] New critical-flow tests added with deterministic assertions.
- [ ] Flaky tests are fixed or quarantined with issue reference.
- [ ] Coverage trend is posted for backend and frontend.
- [ ] CI pass rate is within agreed target.

Definition of done:
- [ ] Coverage goals met for release threshold.
- [ ] Critical user journeys protected by automated tests.

## Priority 5 - Agents and Operational Readiness

Daily acceptance:
- [ ] Agent test suite runs in CI and reports pass/fail by scenario.
- [ ] pip audit status updated in pipeline report.
- [ ] Load test execution and SLO deltas published.
- [ ] Alerting, runbooks, and escalation paths validated.

Definition of done:
- [ ] Agent automation has reliable test and audit coverage.
- [ ] Operations readiness evidence is complete for release review.

## Priority 6 - Testnet Release Go/No-Go

> Stellaro v1 runs exclusively on Stellar Testnet (`Test SDF Network ; September 2015`) and all active operations are Testnet-only.

Daily acceptance:
- [ ] Testnet release evidence entries are marked only with supporting evidence.
- [ ] Release candidate rehearsal logs are attached.
- [ ] Open risks include owner and mitigation deadline.

Definition of done:
- [ ] Checklist is fully completed and signed by leads.
- [ ] Go/no-go outcome is documented with decision rationale.

## Daily Standup Template

- Yesterday completed:
- Today planned:
- Blockers:
- Evidence links:
- Risk change (up/down/no-change):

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
