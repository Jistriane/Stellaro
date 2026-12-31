# Instawards SOW Evidence Package (Stellar Testnet)

This document is the reproducible evidence package for the three deliverables of the 30-day Instawards Statement of Work (SOW), all executed on **Stellar Testnet** (`Test SDF Network ; September 2015`).

All external providers remain in `stub` or `disabled` mode. No paid APIs, no real personal data, and no real financial transactions are used. Synthetic CPF data stays off-chain.

- **Latest Testnet deployment release:** `20261231T070029Z` (19/19 contracts deployed; deployer `GDCYFDDGS3RKXCBVU4S3K7XPI3KNRSTV4F2YFJ7YN7DFKRMLP4MSAPX4`)

## 1. Official Testnet Contract IDs

Source of truth: `contracts/deployments/testnet-latest.json`.

| Contract | Testnet Contract ID | WASM SHA-256 | Explorer | 30-day sprint scope |
|---|---|---|---|---|
| `stablecoin` | `CBJXVDYXK3RXSVJXD6VSTD5COQDYWJWRZBT44KGVU7GZMGYMPI2NDTHP` | `b9ead7298b3b7c2542e913848967506d371f7b09fa4e2d434c38b2c6f1382f45` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CBJXVDYXK3RXSVJXD6VSTD5COQDYWJWRZBT44KGVU7GZMGYMPI2NDTHP) | **In scope — Deliverable 2 (STLT-BRL mint/burn)** |
| `loans_pool` | `CCYSWJAADYFZ2NBJS7QG6WZQ7TSAWNF4ISPVJYGWOQTT3E5DZARXSYVT` | `4a417385b4478a94d4e4f88561e409c13e31ef12398f68e7ba10e13a9bcf2145` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CCYSWJAADYFZ2NBJS7QG6WZQ7TSAWNF4ISPVJYGWOQTT3E5DZARXSYVT) | **In scope — Deliverable 3 (deterministic credit)** |
| `vc_registry` | `CAH5MOFVSL7JQD7H3HIPDWNLK4T73WQQJXE4ZFBCTE37UN3S6YNU62GI` | `7cf0bad0936e1996ffd3b29c1edcb2ff4cd35e35b213781a3beef2ab68f8aef0` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CAH5MOFVSL7JQD7H3HIPDWNLK4T73WQQJXE4ZFBCTE37UN3S6YNU62GI) | **In scope — compliance gate for Deliverable 3** |
| `risklock` | `CAFOZBOXKZP4MGS2OXPRFTKQZA4EKYOTW3SGZSRDIE6TJYO6TBNONQOW` | `f5c6ff9a44bfb5449fd8fe1a78b44675f8e5da25c2d950eb9f09c1564b7e538a` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CAFOZBOXKZP4MGS2OXPRFTKQZA4EKYOTW3SGZSRDIE6TJYO6TBNONQOW) | **In scope — supporting risk lock** |
| `zk_verifier` | `CC6JUV6G6NBRKUKW2HG5FL2ENIZYFOKZVC763STQQM2TGLQGPSTHFEMC` | `dbfbf66e9486dc5ffac995d675fb2d1e7c36721bb770d3ca8460405bb0b17c57` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CC6JUV6G6NBRKUKW2HG5FL2ENIZYFOKZVC763STQQM2TGLQGPSTHFEMC) | Out of scope — ZK |
| `rwa_tokenizer` | `CCS5LIBRQZUEI5IMD4X74SRZJDGQ7KIDYJKPUAFK2EK7SALH7JTUXM2T` | `54af1c14f399ba964b3c2048824e5e6cdbc8224f126b91d7b740088942ce0e94` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CCS5LIBRQZUEI5IMD4X74SRZJDGQ7KIDYJKPUAFK2EK7SALH7JTUXM2T) | Out of scope — RWA |
| `rwa_marketplace` | `CC24VPEFS3TAH4G4HD7GMOVN4Q3Q4RWICT54FTLMHRPVFD32KXXP3OSG` | `30a057d36855a9356f50883085076c86c7fea973985c1591a3e7d72fdf1b3d67` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CC24VPEFS3TAH4G4HD7GMOVN4Q3Q4RWICT54FTLMHRPVFD32KXXP3OSG) | Out of scope — RWA |
| `institutional_vault` | `CBX446YDT6DQV5E7KWGGVH7N2PZMOAKR2TZZ2WOGVSMPNV4CHAH4F4ZG` | `a1f078aca8d7279034978c44b4b30cba25676d3f1b70e193988f323ce31dd472` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CBX446YDT6DQV5E7KWGGVH7N2PZMOAKR2TZZ2WOGVSMPNV4CHAH4F4ZG) | Out of scope — Vaults |
| `liquid_staking` | `CBTXR7JGDXSUADHCP2ZZQ6IH6GMGCWUOURVJMUNF6ORW3C26H2R2PBRN` | `81c196fa78956e981c06c25c11bcd8388ff0e91e79c890ccb33365074ab3dffc` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CBTXR7JGDXSUADHCP2ZZQ6IH6GMGCWUOURVJMUNF6ORW3C26H2R2PBRN) | Out of scope — Liquid Staking |
| `dao_governance` | `CB2JT7DXYWCRFF5AIID7ZI4FNLIWEDMMC56UPIUJIRCEVS66GSO43TQS` | `e4f8e066ee736261bd77c0be5773844b18a1b12701cf519f300503edda360af4` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CB2JT7DXYWCRFF5AIID7ZI4FNLIWEDMMC56UPIUJIRCEVS66GSO43TQS) | Out of scope — DAO |
| `governance` | `CBCKGKXKET7VWKV73KBSLBSDM4SCTRWOYCBIOPV6CN5YKDEC5LLAUF57` | `6eef3fa6f9edb0c603f8ee802fb13c2f5177ddb3aa02ab3793616296fa7ff32e` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CBCKGKXKET7VWKV73KBSLBSDM4SCTRWOYCBIOPV6CN5YKDEC5LLAUF57) | Out of scope — DAO |
| `portfolio` | `CCHF3GZJIRKPHCE2UXWRB6SX4J3TNRUT4YBBPQZARIR7JGDRYOAKJ5RI` | `603d9499a568f45b62bbd2cada9afd073ce98837ef95b830cfcdc9b5c35cbb42` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CCHF3GZJIRKPHCE2UXWRB6SX4J3TNRUT4YBBPQZARIR7JGDRYOAKJ5RI) | Out of scope — supporting module |
| `batch_executor` | `CBFMWJFX3TFTH25F7IRLOCGEIJONF2U7TFIS7X3W4ZMUN7XQDWRIZRRX` | `0f5b701433f64793b8ebe1e8b890256d3a724ced329642134c60d2d41356ce99` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CBFMWJFX3TFTH25F7IRLOCGEIJONF2U7TFIS7X3W4ZMUN7XQDWRIZRRX) | Out of scope — supporting module |
| `mev_guard` | `CA2ICQSNRI56ZFHWM3HIEYIDCN46ZM3VS6V5LCXJ2DDPM2QPFHWBD4BY` | `0d13413c34b5b3ce9ee7bb7d4d9161787bab744f6e896e63d5fd836ab413f120` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CA2ICQSNRI56ZFHWM3HIEYIDCN46ZM3VS6V5LCXJ2DDPM2QPFHWBD4BY) | Out of scope — supporting module |
| `recurring_payments` | `CCSLULUIJZ2WMBOLOYUISX22BX7LKS6VJ2J75U7S5CGNAUNQQ6M6BPFM` | `c7a691e296b3de391b89642476d5ecca4fd7f4492d6f8a6beaf89e341fced3da` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CCSLULUIJZ2WMBOLOYUISX22BX7LKS6VJ2J75U7S5CGNAUNQQ6M6BPFM) | Out of scope — supporting module |
| `insurance_pool` | `CDFEJ4G67OQJ2VDXVP2UQX5VJPL3LZOU23K2WCMS7MKCLO3KFDXHHTKL` | `76bbc7f22da075152b3430f80803017a7c7ee0803125cf6b789e4631bdbdedda` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CDFEJ4G67OQJ2VDXVP2UQX5VJPL3LZOU23K2WCMS7MKCLO3KFDXHHTKL) | Out of scope — supporting module |
| `bridge_adapter` | `CDSCZJSDFFU36CJZZE6JQW2D2MBJF5X5TTFOIU5JYEEDI7M6H74OMWLM` | `730b53c0ba157d03ed12278322532efc3282ba34ebdfa4bce95ab6370ff94a33` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CDSCZJSDFFU36CJZZE6JQW2D2MBJF5X5TTFOIU5JYEEDI7M6H74OMWLM) | Out of scope — supporting module |
| `multisig_adapter` | `CC44PUOTH5MYW32AYRPLMMKF6353OJ47M4ET4X53GSTOWGU7A5OCNSQO` | `ec1466e1f73a1755e8c687219b508ab79f70081346925e9adf6bd0482a402ebb` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CC44PUOTH5MYW32AYRPLMMKF6353OJ47M4ET4X53GSTOWGU7A5OCNSQO) | Out of scope — supporting module |
| `referral_system` | `CDCMZLHPGWNTYXYQW4JQRLBKQ7NP7LDIVLZ3LAQGVMPR7RE3T3RNUTTK` | `44282ec6b8b82ea4cdecc3660431b80781745c754b2be7cd5d84822e1848158d` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CDCMZLHPGWNTYXYQW4JQRLBKQ7NP7LDIVLZ3LAQGVMPR7RE3T3RNUTTK) | Out of scope — supporting module |

## 2. Deliverable 1 — Synthetic CPF (off-chain) + Passkey Wallet on Testnet

Goal: prove onboarding with a synthetic CPF validated off-chain and a Passkey session that controls a Stellar Testnet account, without exposing personal data on-chain.

Steps:

1. Open the frontend at `/login` and keep the Testnet banner visible.
2. Register a Passkey using a synthetic email such as `synthetic+instawards@example.test`.
3. Submit a synthetic, mathematically valid CPF only to the local backend stub (`KYC_PROVIDER_MODE=stub`). The CPF is never written to Soroban state or logs.
4. Confirm the backend returns a successful KYC stub response and the session is active.
5. Fund the new Testnet account with Friendbot and open the Stellar Expert Testnet account page.

Fields for founder evidence:

- Testnet account public key: `<FILL_ACCOUNT_PUBLIC_KEY>`
- Stellar Expert Testnet account link: `<FILL_STELLAR_EXPERT_ACCOUNT_LINK>`
- Passkey/onboarding evidence timestamp (UTC): `<FILL_TIMESTAMP_UTC>`

## 3. Deliverable 2 — Anchor stub PIX → STLT-BRL mint/burn on Testnet

Goal: demonstrate a PIX deposit through the Anchor stub (`PIX_PROVIDER_MODE=stub`) followed by `STLT-BRL` `mint_guarded` and `burn` transactions on the Testnet stablecoin contract.

Steps:

1. Open `/pix`, connect the Testnet wallet, and run the deposit stub flow with a small synthetic BRL amount.
2. Open `/stablecoin` to confirm the contract ID and supply are read from Testnet.
3. With the admin identity, simulate `mint_guarded` through `scripts/verify-instawards-deliverables.sh` (default simulation mode).
4. For evidence capture only, the founder runs the same script with `EXECUTE=1` to send `mint_guarded` and `burn` to Stellar Testnet.
5. Copy both transaction hashes from the CLI output / Stellar Expert Testnet.

Fields for founder evidence:

- `mint` transaction hash: `<FILL_MINT_TX_HASH>`
- Stellar Expert Testnet `mint` link: `<FILL_MINT_STELLAR_EXPERT_LINK>`
- `burn` transaction hash: `<FILL_BURN_TX_HASH>`
- Stellar Expert Testnet `burn` link: `<FILL_BURN_STELLAR_EXPERT_LINK>`

## 4. Deliverable 3 — Deterministic on-chain credit in `loans_pool`

Goal: prove that the on-chain credit rule is deterministic, auditable, and rejects boundary overflow by exactly one unit.

Fixed rules implemented in `contracts/loans_pool/src/lib.rs`:

| Rule | Implementation |
|---|---|
| Base LTV | `ltv_bps` configured in `init` and returned by `params()` |
| Interest rule | `interest_bps` configured in `init` and returned by `params()` |
| Maximum borrow | `max_borrow = collateral_value * ltv_bps / 10_000` |
| Accumulated debt check | `cur + amount <= max_borrow` before any state write |
| Compliance gate | `vc_registry.has_valid_vc(borrower)` must return `true` |
| Boundary behavior | `amount == max_borrow` succeeds; `amount == max_borrow + 1` panics with `exceeds ltv` |
| Two-loan accumulation | `loan1 + loan2 == max_borrow` succeeds; `max_borrow + 1` panics with `exceeds ltv` |

Steps:

1. Confirm the `loans_pool`, `vc_registry`, and `stablecoin` IDs in Section 1 match `contracts/deployments/testnet-latest.json`.
2. If the contracts were freshly deployed and are not initialized yet, use the deployer admin identity to initialize them, grant a valid VC to the Testnet account, and seed pool liquidity. The verification script prints a warning when `ltv_bps=0`.
3. Run `scripts/verify-instawards-deliverables.sh` with `STELLAR_IDENTITY` pointing to the Testnet identity.
4. Review the simulated `params()` output, the exact boundary borrow, and the one-unit-over boundary rejection.
5. For evidence capture only, the founder runs with `EXECUTE=1` and records the approved and denied transaction evidence.

Fields for founder evidence:

- Approved boundary transaction hash: `<FILL_APPROVED_TX_HASH>`
- Stellar Expert Testnet approved link: `<FILL_APPROVED_STELLAR_EXPERT_LINK>`
- Denied boundary transaction hash / rejection evidence: `<FILL_DENIED_TX_HASH_OR_SIMULATION_EVIDENCE>`
- Stellar Expert Testnet denied link (or simulation artifact): `<FILL_DENIED_STELLAR_EXPERT_LINK>`

## 5. 3–5 Minute Demo Video Script

| Time | Scene | Narration focus |
|---|---|---|
| 0:00–0:35 | `/` home and Testnet banner | Introduce Stellaro, Stellar Testnet-only sprint, and stub-mode integrations. |
| 0:35–1:25 | `/login` Passkey + synthetic CPF | Show synthetic CPF off-chain, Passkey registration, and the Testnet account link. |
| 1:25–2:25 | `/pix` and `/stablecoin` | Show PIX Anchor stub deposit, then `mint_guarded` and `burn` transaction hashes on Stellar Expert Testnet. |
| 2:25–3:35 | `/loans` and `loans_pool` | Show fixed `ltv_bps`/`interest_bps`, `vc_registry` compliance, exact boundary approval, and one-unit-over rejection. |
| 3:35–4:30 | Evidence summary | Show the Contract ID table, transaction hashes, test suite status, and scope boundaries (ZK, RWA, Vaults, Liquid Staking, DAO are out of scope). |

## 6. Quick Verification Commands

```bash
# Bilingual documentation guardrail
python3 scripts/check-docs-bilingual.py

# Contract tests (includes boundary tests and caller auth test)
(cd ../../02-smart-contracts/contracts && cargo test --workspace)

# Reproducible Testnet simulation/verification for the 3 deliverables
STELLAR_IDENTITY=<testnet-identity-alias> bash scripts/verify-instawards-deliverables.sh

# Founder-only evidence capture (sends real Testnet transactions)
STELLAR_IDENTITY=<testnet-identity-alias> EXECUTE=1 bash scripts/verify-instawards-deliverables.sh
```
