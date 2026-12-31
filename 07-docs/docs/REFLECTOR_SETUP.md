# Reflector Setup Guide

## Overview

Reflector services synchronize and expose required chain and operational data for Stellaro components.

## Setup Requirements

- Valid network endpoint configuration
- Access to required credentials/secrets
- Storage path for snapshots and checkpoint state

## Configuration

Define:
- network and provider endpoints
- polling intervals and timeout thresholds
- retry behavior and backoff limits
- output channels for downstream services

## Startup Procedure

1. Load environment profile.
2. Validate endpoint connectivity.
3. Start reflector process.
4. Confirm initial sync completion.

## Observability

Monitor:
- sync lag
- ingestion errors
- processing throughput
- checkpoint consistency

## Failure Handling

- Retry transient failures with bounded attempts.
- Escalate persistent failures through alerting channel.
- Preserve last valid checkpoint for safe recovery.

## LoansPool Collateral Oracle Interface

The deterministic `loans_pool` contract keeps `borrow(borrower, amount, collateral_value)` for Testnet simulations. In production, `collateral_value` must not be self-declared by the borrower.

Prepared Reflector read interface (oracle adapter / backend):

- Read the Reflector price feed for the collateral asset (`REFLECTOR_URL`, `REFLECTOR_MODE=stub` for local/Testnet without paid APIs).
- Normalize oracle price decimals and compute `collateral_value = collateral_amount * price / 10^decimals` off-chain before building the Soroban invocation.
- Reject any production borrow request whose collateral value was supplied by the client instead of resolved from the oracle.
- On-chain integration target: add an oracle contract address to `loans_pool` storage and read `get_price(asset)` from Reflector before enforcing `ltv_bps`.
- The deterministic stub path returns fixed prices for XLM, USDC, USDT, BRL, BTC, ETH and STLT, with no external network dependency.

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
