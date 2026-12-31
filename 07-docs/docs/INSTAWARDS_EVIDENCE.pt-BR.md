# Pacote de Evidências do SOW Instawards (Stellar Testnet)

Este documento é o pacote de evidências reproduzível dos três entregáveis do Statement of Work (SOW) do Instawards de 30 dias, todos executados na **Stellar Testnet** (`Test SDF Network ; September 2015`).

Todas as integrações externas permanecem em modo `stub` ou `disabled`. Nenhuma API paga, nenhum dado pessoal real e nenhuma transação financeira real são utilizados. O CPF sintético permanece off-chain.

- **Release mais recente do deploy em Testnet:** `20261231T070029Z` (19/19 contracts deployed; deployer `GDCYFDDGS3RKXCBVU4S3K7XPI3KNRSTV4F2YFJ7YN7DFKRMLP4MSAPX4`)

## 1. Contract IDs Oficiais da Testnet

Fonte da verdade: `contracts/deployments/testnet-latest.json`.

| Contrato | Contract ID na Testnet | WASM SHA-256 | Explorador | Escopo do sprint de 30 dias |
|---|---|---|---|---|
| `stablecoin` | `CBJXVDYXK3RXSVJXD6VSTD5COQDYWJWRZBT44KGVU7GZMGYMPI2NDTHP` | `b9ead7298b3b7c2542e913848967506d371f7b09fa4e2d434c38b2c6f1382f45` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CBJXVDYXK3RXSVJXD6VSTD5COQDYWJWRZBT44KGVU7GZMGYMPI2NDTHP) | **No escopo — Entregável 2 (mint/burn STLT-BRL)** |
| `loans_pool` | `CCYSWJAADYFZ2NBJS7QG6WZQ7TSAWNF4ISPVJYGWOQTT3E5DZARXSYVT` | `4a417385b4478a94d4e4f88561e409c13e31ef12398f68e7ba10e13a9bcf2145` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CCYSWJAADYFZ2NBJS7QG6WZQ7TSAWNF4ISPVJYGWOQTT3E5DZARXSYVT) | **No escopo — Entregável 3 (crédito determinístico)** |
| `vc_registry` | `CAH5MOFVSL7JQD7H3HIPDWNLK4T73WQQJXE4ZFBCTE37UN3S6YNU62GI` | `7cf0bad0936e1996ffd3b29c1edcb2ff4cd35e35b213781a3beef2ab68f8aef0` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CAH5MOFVSL7JQD7H3HIPDWNLK4T73WQQJXE4ZFBCTE37UN3S6YNU62GI) | **No escopo — gate de compliance do Entregável 3** |
| `risklock` | `CAFOZBOXKZP4MGS2OXPRFTKQZA4EKYOTW3SGZSRDIE6TJYO6TBNONQOW` | `f5c6ff9a44bfb5449fd8fe1a78b44675f8e5da25c2d950eb9f09c1564b7e538a` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CAFOZBOXKZP4MGS2OXPRFTKQZA4EKYOTW3SGZSRDIE6TJYO6TBNONQOW) | **No escopo — apoio de risco** |
| `zk_verifier` | `CC6JUV6G6NBRKUKW2HG5FL2ENIZYFOKZVC763STQQM2TGLQGPSTHFEMC` | `dbfbf66e9486dc5ffac995d675fb2d1e7c36721bb770d3ca8460405bb0b17c57` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CC6JUV6G6NBRKUKW2HG5FL2ENIZYFOKZVC763STQQM2TGLQGPSTHFEMC) | Fora do escopo — ZK |
| `rwa_tokenizer` | `CCS5LIBRQZUEI5IMD4X74SRZJDGQ7KIDYJKPUAFK2EK7SALH7JTUXM2T` | `54af1c14f399ba964b3c2048824e5e6cdbc8224f126b91d7b740088942ce0e94` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CCS5LIBRQZUEI5IMD4X74SRZJDGQ7KIDYJKPUAFK2EK7SALH7JTUXM2T) | Fora do escopo — RWA |
| `rwa_marketplace` | `CC24VPEFS3TAH4G4HD7GMOVN4Q3Q4RWICT54FTLMHRPVFD32KXXP3OSG` | `30a057d36855a9356f50883085076c86c7fea973985c1591a3e7d72fdf1b3d67` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CC24VPEFS3TAH4G4HD7GMOVN4Q3Q4RWICT54FTLMHRPVFD32KXXP3OSG) | Fora do escopo — RWA |
| `institutional_vault` | `CBX446YDT6DQV5E7KWGGVH7N2PZMOAKR2TZZ2WOGVSMPNV4CHAH4F4ZG` | `a1f078aca8d7279034978c44b4b30cba25676d3f1b70e193988f323ce31dd472` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CBX446YDT6DQV5E7KWGGVH7N2PZMOAKR2TZZ2WOGVSMPNV4CHAH4F4ZG) | Fora do escopo — Vaults |
| `liquid_staking` | `CBTXR7JGDXSUADHCP2ZZQ6IH6GMGCWUOURVJMUNF6ORW3C26H2R2PBRN` | `81c196fa78956e981c06c25c11bcd8388ff0e91e79c890ccb33365074ab3dffc` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CBTXR7JGDXSUADHCP2ZZQ6IH6GMGCWUOURVJMUNF6ORW3C26H2R2PBRN) | Fora do escopo — Liquid Staking |
| `dao_governance` | `CB2JT7DXYWCRFF5AIID7ZI4FNLIWEDMMC56UPIUJIRCEVS66GSO43TQS` | `e4f8e066ee736261bd77c0be5773844b18a1b12701cf519f300503edda360af4` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CB2JT7DXYWCRFF5AIID7ZI4FNLIWEDMMC56UPIUJIRCEVS66GSO43TQS) | Fora do escopo — DAO |
| `governance` | `CBCKGKXKET7VWKV73KBSLBSDM4SCTRWOYCBIOPV6CN5YKDEC5LLAUF57` | `6eef3fa6f9edb0c603f8ee802fb13c2f5177ddb3aa02ab3793616296fa7ff32e` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CBCKGKXKET7VWKV73KBSLBSDM4SCTRWOYCBIOPV6CN5YKDEC5LLAUF57) | Fora do escopo — DAO |
| `portfolio` | `CCHF3GZJIRKPHCE2UXWRB6SX4J3TNRUT4YBBPQZARIR7JGDRYOAKJ5RI` | `603d9499a568f45b62bbd2cada9afd073ce98837ef95b830cfcdc9b5c35cbb42` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CCHF3GZJIRKPHCE2UXWRB6SX4J3TNRUT4YBBPQZARIR7JGDRYOAKJ5RI) | Fora do escopo — módulo de apoio |
| `batch_executor` | `CBFMWJFX3TFTH25F7IRLOCGEIJONF2U7TFIS7X3W4ZMUN7XQDWRIZRRX` | `0f5b701433f64793b8ebe1e8b890256d3a724ced329642134c60d2d41356ce99` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CBFMWJFX3TFTH25F7IRLOCGEIJONF2U7TFIS7X3W4ZMUN7XQDWRIZRRX) | Fora do escopo — módulo de apoio |
| `mev_guard` | `CA2ICQSNRI56ZFHWM3HIEYIDCN46ZM3VS6V5LCXJ2DDPM2QPFHWBD4BY` | `0d13413c34b5b3ce9ee7bb7d4d9161787bab744f6e896e63d5fd836ab413f120` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CA2ICQSNRI56ZFHWM3HIEYIDCN46ZM3VS6V5LCXJ2DDPM2QPFHWBD4BY) | Fora do escopo — módulo de apoio |
| `recurring_payments` | `CCSLULUIJZ2WMBOLOYUISX22BX7LKS6VJ2J75U7S5CGNAUNQQ6M6BPFM` | `c7a691e296b3de391b89642476d5ecca4fd7f4492d6f8a6beaf89e341fced3da` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CCSLULUIJZ2WMBOLOYUISX22BX7LKS6VJ2J75U7S5CGNAUNQQ6M6BPFM) | Fora do escopo — módulo de apoio |
| `insurance_pool` | `CDFEJ4G67OQJ2VDXVP2UQX5VJPL3LZOU23K2WCMS7MKCLO3KFDXHHTKL` | `76bbc7f22da075152b3430f80803017a7c7ee0803125cf6b789e4631bdbdedda` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CDFEJ4G67OQJ2VDXVP2UQX5VJPL3LZOU23K2WCMS7MKCLO3KFDXHHTKL) | Fora do escopo — módulo de apoio |
| `bridge_adapter` | `CDSCZJSDFFU36CJZZE6JQW2D2MBJF5X5TTFOIU5JYEEDI7M6H74OMWLM` | `730b53c0ba157d03ed12278322532efc3282ba34ebdfa4bce95ab6370ff94a33` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CDSCZJSDFFU36CJZZE6JQW2D2MBJF5X5TTFOIU5JYEEDI7M6H74OMWLM) | Fora do escopo — módulo de apoio |
| `multisig_adapter` | `CC44PUOTH5MYW32AYRPLMMKF6353OJ47M4ET4X53GSTOWGU7A5OCNSQO` | `ec1466e1f73a1755e8c687219b508ab79f70081346925e9adf6bd0482a402ebb` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CC44PUOTH5MYW32AYRPLMMKF6353OJ47M4ET4X53GSTOWGU7A5OCNSQO) | Fora do escopo — módulo de apoio |
| `referral_system` | `CDCMZLHPGWNTYXYQW4JQRLBKQ7NP7LDIVLZ3LAQGVMPR7RE3T3RNUTTK` | `44282ec6b8b82ea4cdecc3660431b80781745c754b2be7cd5d84822e1848158d` | [Stellar Expert](https://stellar.expert/explorer/testnet/contract/CDCMZLHPGWNTYXYQW4JQRLBKQ7NP7LDIVLZ3LAQGVMPR7RE3T3RNUTTK) | Fora do escopo — módulo de apoio |

## 2. Entregável 1 — CPF sintético off-chain + Passkey Wallet na Testnet

Objetivo: provar onboarding com CPF sintético validado off-chain e sessão Passkey controlando uma conta Stellar Testnet, sem expor dados pessoais on-chain.

Passos:

1. Abra o frontend em `/login` e mantenha visível o banner de Testnet.
2. Registre uma Passkey usando um e-mail sintético como `synthetic+instawards@example.test`.
3. Envie um CPF sintético matematicamente válido apenas ao backend local em stub (`KYC_PROVIDER_MODE=stub`). O CPF nunca é gravado em estado Soroban nem em logs.
4. Confirme que o backend retorna sucesso do KYC stub e que a sessão está ativa.
5. Financie a nova conta Testnet com Friendbot e abra a página da conta no Stellar Expert Testnet.

Campos para evidência da fundadora:

- Chave pública da conta Testnet: `<FILL_ACCOUNT_PUBLIC_KEY>`
- Link da conta no Stellar Expert Testnet: `<FILL_STELLAR_EXPERT_ACCOUNT_LINK>`
- Timestamp UTC da evidência de Passkey/onboarding: `<FILL_TIMESTAMP_UTC>`

## 3. Entregável 2 — Anchor stub PIX → STLT-BRL mint/burn na Testnet

Objetivo: demonstrar depósito PIX via Anchor stub (`PIX_PROVIDER_MODE=stub`) seguido de transações `mint_guarded` e `burn` do `STLT-BRL` no contrato stablecoin da Testnet.

Passos:

1. Abra `/pix`, conecte a carteira Testnet e execute o fluxo de depósito stub com um pequeno valor sintético em BRL.
2. Abra `/stablecoin` para confirmar que o Contract ID e o supply são lidos da Testnet.
3. Com a identidade admin, simule `mint_guarded` via `scripts/verify-instawards-deliverables.sh` (modo simulação padrão).
4. Somente para captura de evidência, a fundadora executa o mesmo script com `EXECUTE=1` para enviar `mint_guarded` e `burn` à Stellar Testnet.
5. Copie os dois hashes de transação da saída do CLI / Stellar Expert Testnet.

Campos para evidência da fundadora:

- Hash da transação `mint`: `<FILL_MINT_TX_HASH>`
- Link `mint` no Stellar Expert Testnet: `<FILL_MINT_STELLAR_EXPERT_LINK>`
- Hash da transação `burn`: `<FILL_BURN_TX_HASH>`
- Link `burn` no Stellar Expert Testnet: `<FILL_BURN_STELLAR_EXPERT_LINK>`

## 4. Entregável 3 — Crédito determinístico on-chain no `loans_pool`

Objetivo: provar que a regra de crédito on-chain é determinística, auditável e rejeita o overflow de fronteira por exatamente uma unidade.

Regras fixas implementadas em `contracts/loans_pool/src/lib.rs`:

| Regra | Implementação |
|---|---|
| LTV base | `ltv_bps` configurado em `init` e retornado por `params()` |
| Regra de juros | `interest_bps` configurado em `init` e retornado por `params()` |
| Empréstimo máximo | `max_borrow = collateral_value * ltv_bps / 10_000` |
| Verificação de dívida acumulada | `cur + amount <= max_borrow` antes de qualquer escrito de estado |
| Gate de compliance | `vc_registry.has_valid_vc(borrower)` deve retornar `true` |
| Comportamento de fronteira | `amount == max_borrow` passa; `amount == max_borrow + 1` falha com `exceeds ltv` |
| Acúmulo de dois empréstimos | `loan1 + loan2 == max_borrow` passa; `max_borrow + 1` falha com `exceeds ltv` |

Passos:

1. Confirme que os IDs de `loans_pool`, `vc_registry` e `stablecoin` da Seção 1 batem com `contracts/deployments/testnet-latest.json`.
2. Se os contratos foram recém-implantados e ainda não estão inicializados, use a identidade admin do deployer para inicializá-los, conceda uma VC válida à conta Testnet e deposite liquidez no pool. O script de verificação avisa quando `ltv_bps=0`.
3. Execute `scripts/verify-instawards-deliverables.sh` com `STELLAR_IDENTITY` apontando para a identidade Testnet.
4. Revise a saída simulada de `params()`, o empréstimo exatamente na fronteira e a rejeição uma unidade acima da fronteira.
5. Somente para captura de evidência, a fundadora executa com `EXECUTE=1` e registra a evidência aprovada e a negada.

Campos para evidência da fundadora:

- Hash da transação aprovada na fronteira: `<FILL_APPROVED_TX_HASH>`
- Link aprovado no Stellar Expert Testnet: `<FILL_APPROVED_STELLAR_EXPERT_LINK>`
- Hash/evidência de rejeição da fronteira negada: `<FILL_DENIED_TX_HASH_OR_SIMULATION_EVIDENCE>`
- Link negado no Stellar Expert Testnet (ou artefato de simulação): `<FILL_DENIED_STELLAR_EXPERT_LINK>`

## 5. Roteiro do Vídeo de Demonstração (3–5 minutos)

| Tempo | Cena | Foco da narração |
|---|---|---|
| 0:00–0:35 | Home `/` e banner de Testnet | Apresentar o Stellaro, o sprint exclusivo em Stellar Testnet e as integrações em modo stub. |
| 0:35–1:25 | `/login` Passkey + CPF sintético | Mostrar CPF sintético off-chain, registro de Passkey e link da conta Testnet. |
| 1:25–2:25 | `/pix` e `/stablecoin` | Mostrar depósito PIX Anchor stub e depois os hashes de `mint_guarded` e `burn` no Stellar Expert Testnet. |
| 2:25–3:35 | `/loans` e `loans_pool` | Mostrar `ltv_bps`/`interest_bps` fixos, compliance via `vc_registry`, aprovação exata na fronteira e rejeição uma unidade acima. |
| 3:35–4:30 | Resumo de evidências | Mostrar a tabela de Contract IDs, hashes de transação, status dos testes e limites de escopo (ZK, RWA, Vaults, Liquid Staking e DAO fora do escopo). |

## 6. Comandos Rápidos de Verificação

```bash
# Guardrail de documentação bilíngue
python3 scripts/check-docs-bilingual.py

# Testes dos contratos (inclui testes de fronteira e de autorização do caller)
(cd ../../02-smart-contracts/contracts && cargo test --workspace)

# Simulação/verificação reproduzível na Testnet dos 3 entregáveis
STELLAR_IDENTITY=<alias-da-identidade-testnet> bash scripts/verify-instawards-deliverables.sh

# Captura de evidência exclusiva da fundadora (envia transações reais na Testnet)
STELLAR_IDENTITY=<alias-da-identidade-testnet> EXECUTE=1 bash scripts/verify-instawards-deliverables.sh
```
