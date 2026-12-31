<!-- markdownlint-disable-file MD025 MD032 MD007 MD010 MD033 -->

# Week 2 Staging Financial Gate Runbook

Date baseline: 2026-05-30
Purpose: execute and evidence Week 2 live-integration gate for PIX, x402, and Etherfuse.

## Scope

This runbook validates:
- Explicit integration mode status per rail.
- Strict live-mode credential readiness.
- Evidence collection for release documentation.

## Prerequisites

- Staging backend URL is available and reachable.
- Staging environment variables are configured for rails expected in live mode.
- GitHub CLI is authenticated if you want workflow-dispatch evidence.

## Step 1 - Fast status snapshot

Command:

curl -sS https://<staging-backend>/payments/pix/status | jq .
curl -sS https://<staging-backend>/payments/x402/status | jq .
curl -sS https://<staging-backend>/payments/etherfuse/status | jq .

Expected:
- Each endpoint returns mode metadata.
- Any non-live mode has explicit fallback reason.

## Step 2 - Strict readiness gate

Command (local shell):

scripts/financial-integrations-readiness-check.sh https://<staging-backend> true

Expected:
- Exit code 0.
- Response status is ok.
- summary.liveRails equals 3.

Failure handling:
- If status is failed, inspect checks[] codes and fix missing credentials/mode drift.

## Step 3 - CI evidence artifact (optional but recommended)

Run workflow dispatch:

scripts/financial-readiness-evidence.sh https://<staging-backend> true

Expected:
- Workflow job succeeds.
- Artifact financial-readiness.json exists and shows status ok.
- Use `scripts/financial-evidence-format.sh financial-readiness.json <staging-backend> <run-id> <timestamp-utc>` to generate paste-ready evidence text.
- Preferred flow: `scripts/financial-readiness-evidence.sh https://<staging-backend> true` already prints the paste-ready evidence block when the formatter is present.

## Step 4 - Documentation evidence update

Update these documents with real run IDs/timestamps:
- docs/DAILY_ACCEPTANCE_CRITERIA.md
- docs/WEEKLY_PRIORITY_CHECKLIST.md
- docs/DAILY_RISK_MATRIX.md

Required entries:
- Staging URL used (masked if needed).
- Run timestamp (UTC).
- readiness status and summary.liveRails.
- Workflow run ID (if CI path was executed).

## Exit Criteria

Week 2 gate is considered closed when:
- Strict readiness check passes in staging.
- Artifact evidence is attached (manual output or workflow artifact).
- Remaining Week 2 checklist items are updated with links/evidence.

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
