# CI Mandatory Checks - Release Gating

Date baseline: 2026-05-30
Purpose: define merge and release gates required for production readiness.

## Merge Gate (All PRs)

Required checks:
- [ ] Install and dependency lock validation
- [ ] Lint and type checks
- [ ] Backend unit tests
- [ ] Backend E2E smoke tests
- [ ] Frontend test suite
- [ ] Build validation (frontend/backend)

Failure policy:
- Any failing required check blocks merge.
- Manual override allowed only by Program Lead plus Security Lead approval.

## Security Gate (Week 1 and Ongoing)

Required checks:
- [x] npm audit summary generated
- [x] High severity count must be 0 for release branch
- [x] pip audit report generated for agents stack
- [x] Cargo audit report generated for contracts stack

Current evidence snapshot (2026-05-30):
- `npm audit` (full scope): root high=0, backend high=0, frontend high=0.
- `cargo audit` (contracts): 0 vulnerabilities, warnings tracked as technical debt.
- `pip-audit` (agents): no known vulnerabilities; local artifact generated at `docs/pip-audit-report.json` via containerized Python.
- Remote CI confirmation: workflow `Security Gate` run `26676718227` completed with success on all security jobs.

Failure policy:
- Any high severity in release branch blocks merge and release.
- Any missing security artifact blocks release tagging.

## Coverage Gate

Required checks:
- [ ] Backend coverage trend generated
- [ ] Frontend coverage trend generated
- [ ] Critical-flow E2E suite green

Failure policy:
- Coverage below release threshold triggers warning state.
- Release blocked if critical-flow E2E fails.

## Deployment Readiness Gate

Required checks:
- [ ] Contract deployment smoke evidence attached
- [ ] Testnet deployment evidence links present in the Testnet release registry
- [x] Rollback rehearsal report attached
- [ ] Observability alerts validated

Rollback rehearsal evidence (2026-05-30):
- Executed in detached worktree `/tmp/stellaro-rollback-rehearsal`.
- Simulated dependency remediation + rollback using:
	- `npm audit fix --omit=dev` (change simulation)
	- `git restore package-lock.json package.json ../../03-backend/backend/package.json ../../04-frontend/frontend/package.json` (rollback)
	- `npm ci` (state restore validation)
- Baseline and post-rollback audit counts matched exactly (`48|19|25|4|0`).

Failure policy:
- Missing deployment evidence blocks go/no-go approval.

## Artifact Retention Rules

- Keep CI artifacts for at least 30 days.
- Keep release-candidate artifacts for at least 180 days.
- Security reports must be timestamped and immutable once attached to a release decision.

## Daily Operational Use

- QA Lead verifies test and coverage checks.
- Security Lead verifies security checks.
- DevOps Lead verifies deployment/readiness checks.
- Program Lead confirms gate decision in release log.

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
