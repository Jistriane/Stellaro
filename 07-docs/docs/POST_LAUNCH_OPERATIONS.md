# Post-Launch Operations Guide - Stellaro DeFi (Testnet-Only)

> **Status:** Stellaro v1 runs exclusively on Stellar Testnet (`Test SDF Network ; September 2015`); all active operations are Testnet-only.

This guide outlines the critical operational tasks, monitoring requirements, and emergency procedures for maintaining the Stellaro DeFi platform during Testnet operations.

---

## 1. MONITORING & ALERTING

### Critical Metrics (Prometheus/Grafana)
- **Total Value Locked (TVL):** Monitor for sudden drops (>10% in 1h).
- **Pool Utilization:** Alert if >90% (indicates liquidity crunch).
- **Oracle Latency:** Alert if Reflector prices are stale (>5 minutes).
- **Transaction Success Rate:** Alert if >5% of Soroban transactions fail.
- **ZK Proof Verification:** Monitor for high failure rates (potential circuit issue).

### Alerts (Slack/PagerDuty)
- **Security Lock Triggered:** Immediate notification if `RiskLock` freezes an account.
- **Liquidation Failure:** Alert if a position's LTV is breached but liquidation fails.
- **Treasury Drift:** Alert if the treasury service allocation deviates >5% from target.

---

## 2. KEY MANAGEMENT (HSM & ROTATION)

### Admin Keys
- **Testnet Admin Key:** Must be stored in a hardware security module (HSM) or multi-sig.
- **Rotation Policy:**
  - Rotate API Keys (PIX/Card) every 90 days.
  - Rotate Infrastructure JWT secrets every 180 days.
  - Perform a "Fire Drill" rotation of the Soroban Admin key annually.

---

## 3. COMPLIANCE & AML

### Daily Tasks
- Review flagged PIX/Card transactions in the Admin Dashboard.
- Audit AML Screening logs for any false positives.
- Update "Internal Blocklist" based on latest industry security reports.

### Weekly Tasks
- Reconciliation report: Stellar Minted STLT vs. Bank Reserves (PIX/Cards).
- KYC verification audit: Ensure sumsub data matches internal profiles.

---

## 4. EMERGENCY PROCEDURES (Incident Response)

### Level 1: Smart Contract Bug
1. **Freeze:** Use `risklock` to freeze all critical contract interactions.
2. **Patch:** Develop and test fix in Testnet.
3. **Upgrade:** Use `governance` (DAO) to upgrade the contract WASM.
4. **Unfreeze:** Restore operations after verification.

### Level 2: Oracle Failure
1. **Circuit Breaker:** The deterministic risk service (`RiskGuardian`) should automatically switch to "Safety Mode" (manual approval for all trades).
2. **Manual Price Entry:** Use admin keys to push temporary prices if Reflector is down.

### Level 3: Liquidity Crisis
1. **Interest Rate Adjustment:** DAO should vote to increase borrowing rates to attract lenders.
2. **Treasury Injection:** `TreasuryManager` should liquidate secondary assets to provide pool liquidity.

---

## 5. SCALING & PERFORMANCE

- **TPS Monitoring:** Monitor `BatchExecutor` performance. If average latency > 10s, increase cluster replica count.
- **Database Vacuum:** Perform weekly vacuum on PostgreSQL to optimize audit log queries.
- **Redis Eviction:** Monitor Redis memory usage; ensure TTL is respected for session tokens.

---

**Stellaro Operations Team**  
*Testnet Live Support: 24/7*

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
