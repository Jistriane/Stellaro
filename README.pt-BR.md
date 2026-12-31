# Stellaro — Infraestrutura Fintech na Stellar Testnet

[![CI](https://github.com/Jistriane/Stellaro/actions/workflows/ci.yml/badge.svg)](https://github.com/Jistriane/Stellaro/actions/workflows/ci.yml)
[![Security Gate](https://github.com/Jistriane/Stellaro/actions/workflows/security-gate.yml/badge.svg)](https://github.com/Jistriane/Stellaro/actions/workflows/security-gate.yml)
[![Licença: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Rede: Stellar Testnet](https://img.shields.io/badge/Network-Stellar%20Testnet-purple.svg)](https://stellar.expert/explorer/testnet)

> **Idioma / Language:** Português (Brasil) (atual) | [English](./README.md)

## Ambiente Atual e Escopo

- **Rede ativa:** **exclusivamente Stellar Testnet** (`Test SDF Network ; September 2015`).
- **Escopo de deploy:** todos os 19 contratos foram implantados na Stellar Testnet na release `20261231T070029Z`; todas as operações ativas são exclusivamente em Testnet.
- **Aviso de segurança:** Revisão automatizada e testes unitários **não substituem** auditoria humana independente. Auditoria externa é gate obrigatório antes de qualquer release em rede de produção.
- **Lógica de crédito e risco:** Regras determinísticas on-chain nos contratos Soroban. Agentes externos de IA autônomos foram removidos do caminho crítico financeiro.
- **Integrações externas (PIX / KYC / Cartões):** Configuradas em modo `stub` ou `disabled` para execução local e Testnet (custo zero de API).

## Visão Geral da Arquitetura

| Camada | Stack | Status |
|---|---|---|
| Contratos Inteligentes | 19 crates Soroban (Rust 1.92, `wasm32v1-none`) | 19 WASMs; 133 testes verdes; implantados na Stellar Testnet em 2026-12-31 (release `20261231T070029Z`) |
| Backend API | NestJS 11, Prisma 7.8, PostgreSQL, Redis | Build limpo; 92 suítes / 545 testes verdes; monitor de colateral 130%/120% |
| Frontend Web | Next.js 16, React 19, `next-intl` (pt-BR + en), Vitest | Bilíngue pt-BR / en com seletor ativo; typecheck, lint, 49 suítes / 68 testes e build verdes |
| App Mobile | Expo 54, React Native 0.81, TypeScript 5.9 | Bilíngue PT-BR/EN nas 7 telas; typecheck, lint (0 warnings) e 5 suítes / 20 testes verdes |

## Entregáveis Principais em Testnet

1. **Onboarding (CPF sintético off-chain + Passkey Wallet):** Criação de carteira WebAuthn/Passkey na Stellar Testnet.
2. **Token STLT-BRL e Anchor Stub:** Contrato Soroban `stablecoin` na Testnet com mint/burn protegidos e controle de acesso.
3. **Crédito Determinístico On-Chain:** Contrato Soroban `loans_pool` com limite de LTV sobre dívida acumulada, proteção contra overflow e eventos auditáveis.

## Pacote de Evidências Instawards

- [Pacote de evidências Testnet](./07-docs/docs/INSTAWARDS_EVIDENCE.pt-BR.md)
- [Script reproduzível de verificação](./06-infra-devops/scripts/verify-instawards-deliverables.sh)
- [Índice bilíngue da documentação](./07-docs/docs/DOCUMENTATION_INDEX.pt-BR.md)

## Verificação Rápida

```bash
python3 06-infra-devops/scripts/check-docs-bilingual.py
(cd 02-smart-contracts/contracts && cargo fmt --all -- --check && cargo clippy --workspace --all-targets && cargo test --workspace && cargo build --release --target wasm32v1-none --workspace)
(cd 03-backend/backend && npx prisma generate && npm run build && npm test -- --watchAll=false)
(cd 04-frontend/frontend && node scripts/check-i18n-parity.mjs && node scripts/check-hardcoded-strings.mjs && npx tsc --noEmit && npm run lint && npm test && npm run build)
(cd 05-mobile/mobile && npm run typecheck && npm run lint && npm test)
```

## Deploy em Testnet (2026-12-31)

- **Rede:** Stellar Testnet (`Test SDF Network ; September 2015`)
- **Release:** `20261231T070029Z`
- **Deployer (público):** `GDCYFDDGS3RKXCBVU4S3K7XPI3KNRSTV4F2YFJ7YN7DFKRMLP4MSAPX4`
- **Manifesto:** [`testnet-latest.json`](./02-smart-contracts/contracts/deployments/testnet-latest.json)
- **Snapshot da release:** `02-smart-contracts/contracts/deployments/testnet-release-20261231T070029Z/manifest.json`
- **Registro com links do explorer e hashes:** [`docs/SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md`](./07-docs/docs/SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md)
- **Resultado:** 19/19 contratos implantados

| Módulo do Contrato | Contract ID | Stellar Expert (Testnet) | WASM SHA-256 |
| :--- | :--- | :--- | :--- |
| `vc_registry` | `CAH5MOFVSL7JQD7H3HIPDWNLK4T73WQQJXE4ZFBCTE37UN3S6YNU62GI` | [Testnet](https://stellar.expert/explorer/testnet/contract/CAH5MOFVSL7JQD7H3HIPDWNLK4T73WQQJXE4ZFBCTE37UN3S6YNU62GI) | `7cf0bad0936e1996ffd3b29c1edcb2ff4cd35e35b213781a3beef2ab68f8aef0` |
| `risklock` | `CAFOZBOXKZP4MGS2OXPRFTKQZA4EKYOTW3SGZSRDIE6TJYO6TBNONQOW` | [Testnet](https://stellar.expert/explorer/testnet/contract/CAFOZBOXKZP4MGS2OXPRFTKQZA4EKYOTW3SGZSRDIE6TJYO6TBNONQOW) | `f5c6ff9a44bfb5449fd8fe1a78b44675f8e5da25c2d950eb9f09c1564b7e538a` |
| `stablecoin` | `CBJXVDYXK3RXSVJXD6VSTD5COQDYWJWRZBT44KGVU7GZMGYMPI2NDTHP` | [Testnet](https://stellar.expert/explorer/testnet/contract/CBJXVDYXK3RXSVJXD6VSTD5COQDYWJWRZBT44KGVU7GZMGYMPI2NDTHP) | `b9ead7298b3b7c2542e913848967506d371f7b09fa4e2d434c38b2c6f1382f45` |
| `zk_verifier` | `CC6JUV6G6NBRKUKW2HG5FL2ENIZYFOKZVC763STQQM2TGLQGPSTHFEMC` | [Testnet](https://stellar.expert/explorer/testnet/contract/CC6JUV6G6NBRKUKW2HG5FL2ENIZYFOKZVC763STQQM2TGLQGPSTHFEMC) | `dbfbf66e9486dc5ffac995d675fb2d1e7c36721bb770d3ca8460405bb0b17c57` |
| `loans_pool` | `CCYSWJAADYFZ2NBJS7QG6WZQ7TSAWNF4ISPVJYGWOQTT3E5DZARXSYVT` | [Testnet](https://stellar.expert/explorer/testnet/contract/CCYSWJAADYFZ2NBJS7QG6WZQ7TSAWNF4ISPVJYGWOQTT3E5DZARXSYVT) | `4a417385b4478a94d4e4f88561e409c13e31ef12398f68e7ba10e13a9bcf2145` |
| `portfolio` | `CCHF3GZJIRKPHCE2UXWRB6SX4J3TNRUT4YBBPQZARIR7JGDRYOAKJ5RI` | [Testnet](https://stellar.expert/explorer/testnet/contract/CCHF3GZJIRKPHCE2UXWRB6SX4J3TNRUT4YBBPQZARIR7JGDRYOAKJ5RI) | `603d9499a568f45b62bbd2cada9afd073ce98837ef95b830cfcdc9b5c35cbb42` |
| `governance` | `CBCKGKXKET7VWKV73KBSLBSDM4SCTRWOYCBIOPV6CN5YKDEC5LLAUF57` | [Testnet](https://stellar.expert/explorer/testnet/contract/CBCKGKXKET7VWKV73KBSLBSDM4SCTRWOYCBIOPV6CN5YKDEC5LLAUF57) | `6eef3fa6f9edb0c603f8ee802fb13c2f5177ddb3aa02ab3793616296fa7ff32e` |
| `batch_executor` | `CBFMWJFX3TFTH25F7IRLOCGEIJONF2U7TFIS7X3W4ZMUN7XQDWRIZRRX` | [Testnet](https://stellar.expert/explorer/testnet/contract/CBFMWJFX3TFTH25F7IRLOCGEIJONF2U7TFIS7X3W4ZMUN7XQDWRIZRRX) | `0f5b701433f64793b8ebe1e8b890256d3a724ced329642134c60d2d41356ce99` |
| `mev_guard` | `CA2ICQSNRI56ZFHWM3HIEYIDCN46ZM3VS6V5LCXJ2DDPM2QPFHWBD4BY` | [Testnet](https://stellar.expert/explorer/testnet/contract/CA2ICQSNRI56ZFHWM3HIEYIDCN46ZM3VS6V5LCXJ2DDPM2QPFHWBD4BY) | `0d13413c34b5b3ce9ee7bb7d4d9161787bab744f6e896e63d5fd836ab413f120` |
| `rwa_tokenizer` | `CCS5LIBRQZUEI5IMD4X74SRZJDGQ7KIDYJKPUAFK2EK7SALH7JTUXM2T` | [Testnet](https://stellar.expert/explorer/testnet/contract/CCS5LIBRQZUEI5IMD4X74SRZJDGQ7KIDYJKPUAFK2EK7SALH7JTUXM2T) | `54af1c14f399ba964b3c2048824e5e6cdbc8224f126b91d7b740088942ce0e94` |
| `institutional_vault` | `CBX446YDT6DQV5E7KWGGVH7N2PZMOAKR2TZZ2WOGVSMPNV4CHAH4F4ZG` | [Testnet](https://stellar.expert/explorer/testnet/contract/CBX446YDT6DQV5E7KWGGVH7N2PZMOAKR2TZZ2WOGVSMPNV4CHAH4F4ZG) | `a1f078aca8d7279034978c44b4b30cba25676d3f1b70e193988f323ce31dd472` |
| `dao_governance` | `CB2JT7DXYWCRFF5AIID7ZI4FNLIWEDMMC56UPIUJIRCEVS66GSO43TQS` | [Testnet](https://stellar.expert/explorer/testnet/contract/CB2JT7DXYWCRFF5AIID7ZI4FNLIWEDMMC56UPIUJIRCEVS66GSO43TQS) | `e4f8e066ee736261bd77c0be5773844b18a1b12701cf519f300503edda360af4` |
| `recurring_payments` | `CCSLULUIJZ2WMBOLOYUISX22BX7LKS6VJ2J75U7S5CGNAUNQQ6M6BPFM` | [Testnet](https://stellar.expert/explorer/testnet/contract/CCSLULUIJZ2WMBOLOYUISX22BX7LKS6VJ2J75U7S5CGNAUNQQ6M6BPFM) | `c7a691e296b3de391b89642476d5ecca4fd7f4492d6f8a6beaf89e341fced3da` |
| `insurance_pool` | `CDFEJ4G67OQJ2VDXVP2UQX5VJPL3LZOU23K2WCMS7MKCLO3KFDXHHTKL` | [Testnet](https://stellar.expert/explorer/testnet/contract/CDFEJ4G67OQJ2VDXVP2UQX5VJPL3LZOU23K2WCMS7MKCLO3KFDXHHTKL) | `76bbc7f22da075152b3430f80803017a7c7ee0803125cf6b789e4631bdbdedda` |
| `bridge_adapter` | `CDSCZJSDFFU36CJZZE6JQW2D2MBJF5X5TTFOIU5JYEEDI7M6H74OMWLM` | [Testnet](https://stellar.expert/explorer/testnet/contract/CDSCZJSDFFU36CJZZE6JQW2D2MBJF5X5TTFOIU5JYEEDI7M6H74OMWLM) | `730b53c0ba157d03ed12278322532efc3282ba34ebdfa4bce95ab6370ff94a33` |
| `rwa_marketplace` | `CC24VPEFS3TAH4G4HD7GMOVN4Q3Q4RWICT54FTLMHRPVFD32KXXP3OSG` | [Testnet](https://stellar.expert/explorer/testnet/contract/CC24VPEFS3TAH4G4HD7GMOVN4Q3Q4RWICT54FTLMHRPVFD32KXXP3OSG) | `30a057d36855a9356f50883085076c86c7fea973985c1591a3e7d72fdf1b3d67` |
| `liquid_staking` | `CBTXR7JGDXSUADHCP2ZZQ6IH6GMGCWUOURVJMUNF6ORW3C26H2R2PBRN` | [Testnet](https://stellar.expert/explorer/testnet/contract/CBTXR7JGDXSUADHCP2ZZQ6IH6GMGCWUOURVJMUNF6ORW3C26H2R2PBRN) | `81c196fa78956e981c06c25c11bcd8388ff0e91e79c890ccb33365074ab3dffc` |
| `multisig_adapter` | `CC44PUOTH5MYW32AYRPLMMKF6353OJ47M4ET4X53GSTOWGU7A5OCNSQO` | [Testnet](https://stellar.expert/explorer/testnet/contract/CC44PUOTH5MYW32AYRPLMMKF6353OJ47M4ET4X53GSTOWGU7A5OCNSQO) | `ec1466e1f73a1755e8c687219b508ab79f70081346925e9adf6bd0482a402ebb` |
| `referral_system` | `CDCMZLHPGWNTYXYQW4JQRLBKQ7NP7LDIVLZ3LAQGVMPR7RE3T3RNUTTK` | [Testnet](https://stellar.expert/explorer/testnet/contract/CDCMZLHPGWNTYXYQW4JQRLBKQ7NP7LDIVLZ3LAQGVMPR7RE3T3RNUTTK) | `44282ec6b8b82ea4cdecc3660431b80781745c754b2be7cd5d84822e1848158d` |

## Transações de Deploy (release `20261231T070029Z`)

Links do Stellar Expert Testnet para as 19 transações de deploy dos contratos:

| Contrato | TX de Deploy |
| :--- | :--- |
| `vc_registry` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/5d73ca18e80a2b7fef512a3ac01e35bb008d831d6fc3b1cd7a5570841d6f526f) |
| `risklock` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/49de856b1e226080d4e24f6bb263288f89b9b7357460b7414086a568dff309d7) |
| `stablecoin` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/5f2ceea134771cd66661aba316da918a8d509dc018cfc56ae8bb19e9823772b4) |
| `zk_verifier` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/807d503fc73bf810c19c83d0c67de58e754bc32992ac8b80c435dfc26a6a9818) |
| `loans_pool` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/fbdc14e6b0c57cf50d6b444c18963ea9f87ec7836938dcf873181a3c53c622c2) |
| `portfolio` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/09515b278ce3183ee380ae2182be91db24d78ec0799b8ae8861814d4e143791a) |
| `governance` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/7d68c1bc28c1c99fb94f7e4e3a27b488a34d1964e702c05d7e6c25ba0d0f0c2a) |
| `batch_executor` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/2dd2a9be8f228e4e3d238c5da601fe11a1a44a30957b5b167cf98886b3e171f2) |
| `mev_guard` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/3fc9fc2326078eb99bc4ac0e1c6a12b3a0283fcd10f1b6178ceb51f8236677fd) |
| `rwa_tokenizer` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/934e62dc02f7d67e52901ecf0f6a85bc00f2fd26b8b5cc6245ea574c95179dc2) |
| `institutional_vault` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/6d54ac71ee7a3cfbf5797702fefd29cb1fb084b7950de59dbc8418a242abc2c2) |
| `dao_governance` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/78fd71a5fdaf6eff7df6d150d35db05021b56d35914d8858db9355676e298292) |
| `recurring_payments` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/b968caf94ac6fe665bb6508c2ec399f636b72118399ca87d9d75597b2fb6b283) |
| `insurance_pool` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/d35d6ae1dd26d91ee4b1aa596dd48d7f124a236e9c0664d2d249bd882c7d2f61) |
| `bridge_adapter` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/2809920f3af6b03f3d0c5fdea49d65c71b2d97f22e6f8374dee4334f31e111f4) |
| `rwa_marketplace` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/95d1104cb2b1c0cdb1344d5f555baa6ae20ed0d779f3c00d4dbf1171845599ce) |
| `liquid_staking` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/d22d3e2da9686305f34c5053b32134cc2d137abaf6fadff624a70e515110a3a5) |
| `multisig_adapter` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/1482330eb05d7ece006736240eccad317c10fd0845a49a09f467f0a84d5e26fc) |
| `referral_system` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/539977e8f00a2b2a5eefa04d544dcfd25f960457c3a78af0dd8ea8b0c8b8655a) |

## Diagramas de Fluxo do Sistema

### 1. Arquitetura da Plataforma

```mermaid
flowchart TB
  subgraph Clientes
    W["Web · Next.js 16 · next-intl pt-BR/en"]
    M["Mobile · Expo 54 · React Native 0.81"]
  end

  W --> API["API Backend · NestJS 11"]
  M --> API

  API --> AUTH["Auth · Passkey / E-mail / Carteira / Sessão JWT"]
  API --> RISK["Risco e compliance determinísticos"]
  API --> PAY["Pagamentos · PIX / Anchor stub / x402 / Etherfuse"]
  API --> CORE["Serviços de domínio · Empréstimos · Câmbio · Liquidação · Suporte"]
  API --> OBS["Prometheus · Grafana · Métricas"]

  AUTH --> DB[("PostgreSQL")]
  RISK --> DB
  CORE --> DB
  API --> CACHE[("Redis")]

  CORE --> RPC["Soroban RPC · Stellar Testnet"]
  RPC --> SC["19 contratos Soroban · release 20261231T070029Z"]
  CORE --> ORACLE["Oráculo Reflector · stub ou live"]
```

### 2. Fluxo de Autenticação, CPF Sintético e Passkey Wallet

```mermaid
flowchart TD
  U["Usuário"] --> CHOICE{"Método de acesso"}
  CHOICE --> PASS["Registro / login Passkey (WebAuthn)"]
  CHOICE --> EMAIL["Código de verificação por e-mail"]
  CHOICE --> WALLET["Freighter / Albedo / Ledger"]
  PASS --> API["Desafio de autenticação no backend"]
  EMAIL --> API
  WALLET --> API
  API --> SESSION["Cookie HttpOnly de sessão / JWT"]
  SESSION --> LOGIN["/login autenticado na Stellar Testnet"]
  LOGIN --> CPF["Validação de CPF sintético off-chain"]
  CPF --> KYC["KYC stub · documento e nome mantidos off-chain"]
  KYC --> VC["Credencial no vc_registry"]
  VC --> FEATURES["Recursos regulados liberados"]
  WEB["Navegador web"] -.->|"sem seed em localStorage"| PASSKEY["Passkey Wallet"]
  NATIVE["iOS / Android nativo"] --> SECURE["SecureStore WHEN_UNLOCKED_THIS_DEVICE_ONLY"]
```

### 3. Fluxo STLT-BRL, Anchor Stub PIX e Trilhos de Pagamento

```mermaid
flowchart TD
  U["Usuário"] --> PIX["/pix depósito ou saque"]
  PIX --> PIXSTUB["Provider PIX em stub"]
  PIXSTUB --> ANCHOR["Cotação e ordem Anchor stub"]
  ANCHOR --> MINT["stablecoin.mint_guarded"]
  MINT --> STLT["Saldo STLT-BRL na Testnet"]
  STLT --> USE["Transferência / pagamento / queima"]
  USE --> BURN["stablecoin.burn"]
  BURN --> REDEEM["Resgate BRL via Anchor stub"]
  PIX --> X402["Trilho de liquidação x402"]
  PIX --> ETHER["Trilho FX Etherfuse"]
  X402 --> STATUS["Relatório de modo disabled / stub / live"]
  ETHER --> STATUS
```

### 4. Fluxo de Crédito, Colateral e Alertas de Risco

```mermaid
flowchart TD
  L["Provedor deposita liquidez"] --> POOL["loans_pool.deposit"]
  B["Tomador solicita crédito"] --> GATE["kyc / vc_registry.has_valid_vc"]
  GATE --> PRICE["Preço Reflector · stub ou live"]
  PRICE --> COL["Valor de colateral + checagem de LTV"]
  COL --> POOL
  POOL --> DEBT["Posição de dívida + evento de empréstimo auditável"]
  DEBT --> MON["CollateralMonitorService"]
  MON --> GAUGE["Gauge Prometheus stellaro_stlt_collateral_ratio_bps"]
  GAUGE --> RATIO{"Razão de colateral"}
  RATIO -- ">= 130%" --> OK["Saudável"]
  RATIO -- "120% - 130%" --> WARN["Alerta preventivo"]
  RATIO -- "< 120%" --> CRIT["Alerta de emergência + congelar mint"]
```

### 5. Regra Determinística de Crédito On-Chain (loans_pool)

```mermaid
flowchart TD
  REQ["borrow(amount, collateral_value)"] --> AUTH["borrower.require_auth()"]
  AUTH --> VC{"has_valid_vc(borrower)?"}
  VC -- "false" --> REJECT["panic: compliance failed"]
  VC -- "true" --> SCORE["zk_verifier.is_creditworthy bônus +1000 bps limitado a 9500"]
  SCORE --> MAX["max_borrow = collateral_value * ltv_bps / 10000"]
  MAX --> SUM["cur = position(borrower); new_debt = cur + amount"]
  SUM --> LIMIT{"new_debt <= max_borrow?"}
  LIMIT -- "sim e amount == max_borrow" --> LIQ{"total_liquidity >= amount?"}
  LIMIT -- "não, max_borrow + 1" --> REJECT2["panic: exceeds ltv"]
  LIQ -- "true" --> APPROVE["grava position + publica BorrowEvent"]
  LIQ -- "false" --> REJECT3["panic: insufficient liquidity"]
```

### 6. Fluxo de Câmbio, Cotação, Ordem e Liquidação

```mermaid
flowchart TD
  Q["Usuário solicita cotação em /trading ou Trade Mobile"] --> QUOTE["Cotação de câmbio no backend · par e lado"]
  QUOTE --> ORDER["Criar ordem de câmbio"]
  ORDER --> ROUTE["Roteamento da ordem · interno / adapter do provedor"]
  ROUTE --> TRAVEL["Avaliação de travel rule"]
  TRAVEL --> STATUS{"Status da travel rule"}
  STATUS -- "CLEARED / NOT_REQUIRED" --> SETTLE["Criar liquidação"]
  STATUS -- "PENDING / MANUAL_REVIEW / BLOCKED" --> HOLD["Retenção ou alerta de compliance"]
  SETTLE --> BROADCAST["Transmitir liquidação"]
  BROADCAST --> CONFIRM["Confirmar on-chain"]
  CONFIRM --> HISTORY["Histórico unificado + linha do tempo"]
  HOLD --> SUPPORT["Thread de suporte determinístico"]
  SETTLE -.->|"retry de liquidação falha"| RETRY["API retrySettlement"]
```

### 7. Fluxo de SSI, Credenciais Verificáveis, RWA e Vault Institucional

```mermaid
flowchart LR
  CPF["CPF sintético / KYC stub"] --> VC["vc_registry"]
  VC --> ISSUER["Emissor registra / revoga VC"]
  VC --> SSI["Carteira SSI e apresentação"]
  VC --> RWA["rwa_tokenizer · RWA com allowlist"]
  RWA --> MKT["rwa_marketplace · leilões e lances"]
  RWA --> VAULT["institutional_vault"]
  VC --> ZK["zk_verifier · provas de score de crédito"]
  ZK --> LOANS["loans_pool"]
```

### 8. Fluxo de Governança, DAO, Pagamentos Recorrentes e Seguros

```mermaid
flowchart LR
  SSI["SSI / VC Registry"] --> GOV["governance"]
  GOV --> DAO["dao_governance"]
  GOV --> MULTI["multisig_adapter"]
  STLT["stablecoin STLT"] --> REC["recurring_payments"]
  STLT --> INS["insurance_pool"]
  REC --> TREASURY["Tesouraria / institutional_vault"]
  GOV --> VAULT["institutional_vault"]
  GOV --> INS
```

### 9. Fluxo de Navegação e Segurança do App Mobile

```mermaid
flowchart TD
  APP["App Mobile Expo"] --> DASH["Dashboard"]
  APP --> TRADE["Trade"]
  APP --> HIST["Histórico"]
  APP --> LEND["Lending"]
  APP --> MKT["Marketplace"]
  APP --> DAO["DAO"]
  APP --> SUPPORT["Suporte"]
  DASH --> BAL["Saldos Horizon Testnet + portfólio"]
  TRADE --> OPS["Cotações / ordens / liquidações"]
  HIST --> OPS
  LEND --> POOL["Leitura + escrita no loans_pool"]
  MKT --> RWA["rwa_marketplace"]
  DAO --> GOVERN["dao_governance"]
  SUPPORT --> DET["Contexto determinístico de suporte"]
  ANY["Operação segura"] --> BIO["Biometria via LocalAuthentication"]
  BIO --> SEED["Seed no SecureStore nativo"]
  WEB["Web mobile"] --> PASSKEY["Somente Passkey Wallet"]
```

### 10. Fluxo de Risco, Segurança, Monitoramento e Resposta a Incidentes

```mermaid
flowchart TD
  EVENTS["Eventos de contrato + métricas do backend"] --> PROM["Alertas Prometheus / Grafana"]
  PROM --> COLLAT["Alertas de limiar de colateral"]
  PROM --> TXFAIL["Alertas de falha de transação / latência de oráculo"]
  TXFAIL --> GUARD["Checagens mev_guard / batch_executor"]
  COLLAT --> LOCK["risklock.lock(account)"]
  GUARD --> REVIEW["Revisão manual / assinatura HSM stub"]
  LOCK --> FREEZE["Bloquear operações de risco"]
  REVIEW --> SUPPORT["Suporte e linha do tempo do incidente"]
  FREEZE --> SUPPORT
```

### 11. Fluxo de Deploy, CI, Evidências e Gate de Release

```mermaid
flowchart TD
  CODE["Alteração de código"] --> CONTRACT["cargo fmt · clippy · 133 testes (19 crates)"]
  CONTRACT --> BUILD["Build dos 19 WASMs (wasm32v1-none)"]
  BUILD --> DEPLOY["deploy-testnet.sh · identidade Stellar CLI"]
  DEPLOY --> MANIFEST["testnet-latest.json + manifesto da release (IDs + SHA-256)"]
  MANIFEST --> REGISTRY["Registro em docs · links Stellar Expert + hashes"]
  MANIFEST --> VERIFY["scripts/verify-instawards-deliverables.sh"]
  VERIFY --> EVIDENCE["INSTAWARDS_EVIDENCE.md / .pt-BR.md"]
  REGISTRY --> CI["Gates de CI · SBOM · paridade i18n · docs bilíngues · scanner hardcoded"]
  EVIDENCE --> CI
  CI --> AUDIT{"Auditoria externa independente"}
  AUDIT -- "Pendente" --> BLOCK["Produção condicionada a auditoria externa"]
```

## Novo Deploy na Testnet

Configure uma identidade financiada na Testnet com `stellar keys generate stellaro-testnet-deploy --network testnet --fund` (nunca versione chaves) e execute:

```bash
STELLAR_IDENTITY=stellaro-testnet-deploy ./01-setup/deploy-testnet.sh
```

Os Contract IDs e hashes SHA-256 dos WASMs são gravados automaticamente em `02-smart-contracts/contracts/deployments/testnet-latest.json` (e no manifesto datado da release). O manifesto mais recente já contém os 19 contratos da Testnet com os links do explorer documentados no registro. Contratos recém-implantados começam não inicializados: inicialize `stablecoin` e `loans_pool`, registre uma VC válida no `vc_registry` e deposite liquidez no pool antes de capturar evidências com `06-infra-devops/scripts/verify-instawards-deliverables.sh`.

## Documentação

- [Comece Aqui](./07-docs/docs/START_HERE.pt-BR.md)
- [Índice de Documentação](./07-docs/docs/DOCUMENTATION_INDEX.pt-BR.md)
- [Arquitetura Técnica (pt-BR)](./07-docs/docs/STELLARO%20ARQUITETURA%20T%C3%89CNICA%20COMPLETA.pt-BR.md) · [EN](./07-docs/docs/STELLARO%20ARQUITETURA%20T%C3%89CNICA%20COMPLETA.md)
- [Registro de Deploy de Smart Contracts](./07-docs/docs/SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md)
- [Guia de Deploy de Contratos](./07-docs/docs/CONTRACT_DEPLOYMENT_GUIDE.pt-BR.md)
- [Reflector e Interface de Oráculo do LoansPool](./07-docs/docs/REFLECTOR_SETUP.pt-BR.md)
- [Relatório de Auditoria de Segurança](./07-docs/docs/SECURITY_AUDIT_REPORT.pt-BR.md)
- [Manifesto Testnet](./02-smart-contracts/contracts/deployments/testnet-latest.json)

## Licença

Distribuído sob a [Licença MIT](./LICENSE).
