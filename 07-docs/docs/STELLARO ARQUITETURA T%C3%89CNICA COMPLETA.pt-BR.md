**Data:** 2026-12-31 | **Status:** Release Testnet `20261231T070029Z` implantada (19/19 contratos)

> **Política de rede:** o Stellaro v1 opera **exclusivamente na Stellar Testnet** (`Test SDF Network ; September 2015`); todas as operações ativas são exclusivamente em Testnet.

## Arquitetura Testnet (2026-12-31)

Dados canônicos de deploy:
- Manifesto legível por máquina: [`contracts/deployments/testnet-latest.json`](../../02-smart-contracts/contracts/deployments/testnet-latest.json)
- Snapshot da release: `contracts/deployments/testnet-release-20261231T070029Z/manifest.json`
- Registro com links do Stellar Expert e hashes SHA-256 dos WASMs: [`SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md`](SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md)
- Guia de deploy: [`CONTRACT_DEPLOYMENT_GUIDE.pt-BR.md`](CONTRACT_DEPLOYMENT_GUIDE.pt-BR.md)
- Índice de documentação: [`START_HERE.pt-BR.md`](START_HERE.pt-BR.md)

O Stellaro v1 é um protocolo financeiro determinístico na Stellar Testnet composto por três camadas de serviços determinísticos, clientes web/mobile bilíngues e 19 contratos Soroban. Nenhum agente de IA autônomo é usado no caminho financeiro crítico.

## Diagrama de Visão do Sistema

```mermaid
flowchart TB
  subgraph Clientes
    W["Web · Next.js 16 · next-intl pt-BR/en"]
    M["Mobile · Expo 54 · React Native 0.81"]
  end

  W --> API["API Backend · NestJS 11"]
  M --> API

  API --> AUTH["Auth · Passkey / JWT / Session"]
  API --> RISK["Risco e Compliance Determinísticos"]
  API --> PAY["Pagamentos · PIX / x402 / Etherfuse (stub ou live)"]
  API --> CORE["Serviços de domínio · LoansPool · Exchange · Settlement · Support"]

  AUTH --> DB[("PostgreSQL")]
  RISK --> DB
  CORE --> DB
  API --> CACHE[("Redis")]
  API --> OBS["Prometheus · Grafana · Métricas"]

  CORE --> RPC["Soroban RPC · Stellar Testnet"]
  RPC --> SC["19 contratos Soroban · release 20261231T070029Z"]
  CORE --> ORACLE["Oráculo Reflector · stub ou live"]
```

## Diagramas de Fluxo Principais

### Onboarding e STLT-BRL

```mermaid
flowchart TD
  U["Usuário"] --> CPF["Validação sintática de CPF (off-chain)"]
  CPF --> PASS["Sessão Passkey + carteira"]
  PASS --> KYC["Gate de compliance KYC / VC"]
  KYC --> DEP["Depósito BRL via Anchor stub"]
  DEP --> MINT["Mint de STLT-BRL na Stellar Testnet"]
  MINT --> USE["Transferência / queima de STLT"]
  USE --> WD["Saque / resgate BRL via Anchor stub"]
```

### Crédito e Monitoramento de Colateral

```mermaid
flowchart TD
  L["Provedor deposita STLT"] --> POOL["LoansPool"]
  B["Tomador solicita crédito"] --> GATE["Gate KYC / VC"]
  GATE --> PRICE["Preço Reflector · stub ou live"]
  PRICE --> COL["Valor de colateral + checagem de LTV"]
  COL --> POOL
  POOL --> DEBT["Posição de dívida + evento LTV auditável"]
  DEBT --> MON["CollateralMonitorService"]
  MON --> GAUGE["Gauge Prometheus stellaro_stlt_collateral_ratio_bps"]
  GAUGE --> RATIO{"Razão de colateral"}
  RATIO -- ">= 130%" --> OK["Saudável"]
  RATIO -- "120% - 130%" --> WARN["Alerta preventivo"]
  RATIO -- "< 120%" --> CRIT["Alerta de emergência + congelar mint"]
```

### RWA, Governança e Pagamentos Recorrentes

```mermaid
flowchart LR
  SSI["SSI / VC Registry"] --> GOV["Governance"]
  GOV --> DAO["DAO Governance"]
  RWA["RWA Tokenizer"] --> MKT["RWA Marketplace"]
  STLT["Stablecoin STLT"] --> REC["Recurring Payments"]
  GOV --> VAULT["Institutional Vault"]
  GOV --> INS["Insurance Pool"]
```

### Deploy, Release e Gate de Auditoria

```mermaid
flowchart TD
  CODE["Alteração de código"] --> CONTRACT["cargo fmt · clippy · testes (19 crates)"]
  CONTRACT --> BUILD["Build dos 19 WASMs (wasm32v1-none)"]
  BUILD --> DEPLOY["deploy-testnet.sh · identidade Stellar CLI"]
  DEPLOY --> MANIFEST["testnet-latest.json + manifesto da release (IDs + SHA-256)"]
  MANIFEST --> REGISTRY["Registro em docs · links Stellar Expert + hashes"]
  REGISTRY --> CI["Gates de CI · SBOM · paridade i18n · docs bilíngues"]
  CI --> AUDIT{"Auditoria externa independente"}
  AUDIT -- "Pendente" --> BLOCK["Produção condicionada a auditoria externa"]
```

## Inventário de Contratos Soroban

Os 19 módulos Soroban implantados são:
`vc_registry`, `risklock`, `stablecoin`, `zk_verifier`, `loans_pool`, `portfolio`, `governance`, `batch_executor`, `mev_guard`, `rwa_tokenizer`, `institutional_vault`, `dao_governance`, `recurring_payments`, `insurance_pool`, `bridge_adapter`, `rwa_marketplace`, `liquid_staking`, `multisig_adapter`, `referral_system`.

Contract IDs, links do Stellar Expert Testnet e hashes SHA-256 dos WASMs são mantidos no registro e no manifesto listados acima.

## Serviços Determinísticos

- **Suporte:** `DeterministicSupportService` com contexto read-only de KYC, ordens e PIX.
- **Risco:** `DeterministicRiskGuard` e regras determinísticas de crédito/risco.
- **Colateral:** `CollateralMonitorService` expõe `stellaro_stlt_collateral_ratio_bps` e alerta nos limites preventivo de 130% e emergência de 120%.
- **Onboarding:** validação sintática de CPF off-chain e fluxo de sessão Passkey.
- **Pagamentos:** Anchor stub para depósito/saque STLT-BRL e rails PIX, x402 e Etherfuse em modo stub/live.
- **Crédito:** serviço determinístico de simulação/supply/borrow/repay/liquidate do `loans_pool` com adaptador de preço Reflector (stub/live).
- **Suporte Operacional:** helpers determinísticos de exchange, settlement, notificações e tax reporting.

## Segurança, Observabilidade e Gates de CI

- A CI executa formatação, clippy, testes e build WASM dos contratos, Jest do backend, typecheck/lint/Vitest/build do frontend, typecheck/lint/Jest do mobile, paridade i18n, docs bilíngues e guardrails do repositório.
- O Security Gate gera um SBOM CycloneDX e faz upload como artefato de CI.
- As regras Prometheus incluem saúde do backend, taxa de erro, latência, infraestrutura e alertas de colateralização STLT abaixo de 130% e abaixo de 120%.
- Nenhum segredo é commitado; `.env.example` é o único template de ambiente versionado.
- Todas as operações ativas permanecem exclusivamente em Testnet; auditoria externa independente é obrigatória antes de qualquer release em rede de produção.

## Deploy Atual em Testnet

- **Rede:** Stellar Testnet (`Test SDF Network ; September 2015`)
- **Release:** `20261231T070029Z`
- **Deployer (público):** `GDCYFDDGS3RKXCBVU4S3K7XPI3KNRSTV4F2YFJ7YN7DFKRMLP4MSAPX4`
- **Resultado:** 19/19 contratos implantados
- **Manifesto:** `contracts/deployments/testnet-latest.json`
- **Snapshot da release:** `contracts/deployments/testnet-release-20261231T070029Z/manifest.json`

## Histórico de Implementação

| Marco | Estado Atual |
| :--- | :--- |
| Identidade / SSI | Sessões Passkey, credenciais verificáveis e contratos de verificação ZK |
| RWA | Tokenizer, marketplace, allowlisting e vaults institucionais |
| Stablecoin | Mint/burn protegidos de STLT-BRL, risk lock e fluxo Anchor stub |
| Crédito | Loans pool determinístico com LTV, eventos auditáveis e adaptador de oráculo Reflector |
| Governança | Governance e DAO governance com multisig adapter |
| Recorrentes e Seguro | Contratos de pagamentos recorrentes e insurance pool |
| Cross-chain | Bridge adapter e MEV guard |
| Mobile e Web | Interfaces bilíngues pt-BR/en com linguagem visual compartilhada |
| Entrega | Release Testnet `20261231T070029Z`, 19 WASMs, manifesto e registro atualizados |

## Próximo Gate (Auditoria de Segurança Independente)

Um release em rede de produção não está aprovado. Antes de qualquer discussão de produção, o projeto exige auditoria independente de contratos inteligentes, revisão dos 19 contratos implantados e evidências operacionais. Até lá, o Stellaro v1 permanece exclusivamente em Testnet.

---

## Instantâneo do Deploy em Testnet (2026-12-31)

- **Rede:** Stellar Testnet (`Test SDF Network ; September 2015`), política exclusiva de Testnet.
- **Release mais recente:** `20261231T070029Z` — **19/19 contratos implantados**.
- **Deployer / chave pública admin:** `GDCYFDDGS3RKXCBVU4S3K7XPI3KNRSTV4F2YFJ7YN7DFKRMLP4MSAPX4`.
- **RPC:** `https://soroban-testnet.stellar.org`.
- **Manifesto legível por máquina:** [`contracts/deployments/testnet-latest.json`](../../02-smart-contracts/contracts/deployments/testnet-latest.json).
- **Snapshot da release:** `contracts/deployments/testnet-release-20261231T070029Z/manifest.json`.
- **Registro completo (19 contratos, links do Stellar Expert e WASM SHA-256):** [`SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md`](SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md).
- **Pacote de evidências Instawards:** [`INSTAWARDS_EVIDENCE.pt-BR.md`](INSTAWARDS_EVIDENCE.pt-BR.md).
- **Verificação reproduzível na Testnet:** [`scripts/verify-instawards-deliverables.sh`](../../06-infra-devops/scripts/verify-instawards-deliverables.sh).

| Contrato principal | Contract ID Testnet | Stellar Expert (Testnet) |
| :--- | :--- | :--- |
| `stablecoin` | `CBJXVDYXK3RXSVJXD6VSTD5COQDYWJWRZBT44KGVU7GZMGYMPI2NDTHP` | [Testnet](https://stellar.expert/explorer/testnet/contract/CBJXVDYXK3RXSVJXD6VSTD5COQDYWJWRZBT44KGVU7GZMGYMPI2NDTHP) |
| `loans_pool` | `CCYSWJAADYFZ2NBJS7QG6WZQ7TSAWNF4ISPVJYGWOQTT3E5DZARXSYVT` | [Testnet](https://stellar.expert/explorer/testnet/contract/CCYSWJAADYFZ2NBJS7QG6WZQ7TSAWNF4ISPVJYGWOQTT3E5DZARXSYVT) |
| `vc_registry` | `CAH5MOFVSL7JQD7H3HIPDWNLK4T73WQQJXE4ZFBCTE37UN3S6YNU62GI` | [Testnet](https://stellar.expert/explorer/testnet/contract/CAH5MOFVSL7JQD7H3HIPDWNLK4T73WQQJXE4ZFBCTE37UN3S6YNU62GI) |
| `risklock` | `CAFOZBOXKZP4MGS2OXPRFTKQZA4EKYOTW3SGZSRDIE6TJYO6TBNONQOW` | [Testnet](https://stellar.expert/explorer/testnet/contract/CAFOZBOXKZP4MGS2OXPRFTKQZA4EKYOTW3SGZSRDIE6TJYO6TBNONQOW) |
