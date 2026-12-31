# Stellaro — Documento de Status e Tração

**Estágio: Infraestrutura pronta em Stellar Testnet · Pré-tração**
DeFi Credit Infrastructure on Stellar (Soroban)

> **Natureza do documento.** Snapshot institucional em português. Para dados operacionais e registries correntes, use `README.md`, `README.pt-BR.md`, `docs/SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md` e `contracts/deployments/testnet-latest.json`.

---

## 1. Sumário Executivo

Stellaro é uma infraestrutura de crédito DeFi construída sobre Stellar/Soroban, abrangendo stablecoin, pool de empréstimos determinístico, governança progressiva (multisig → DAO), tokenização de RWA, identidade verificável e componentes determinísticos de risco e compliance.

**Estágio atual:** a infraestrutura está construída, testada e implantada **exclusivamente na Stellar Testnet** (`Test SDF Network ; September 2015`). Release atual: `20261231T034851Z`, com **19/19 contratos Soroban implantados**. A tração on-chain de usuários externos ainda é zero — o projeto está em fase de pré-lançamento de mercado.

- **Repositório:** [github.com/Jistriane/Stellaro](https://github.com/Jistriane/Stellaro)
- **Frontend:** [stellaro-frontend-qh1a.onrender.com](https://stellaro-frontend-qh1a.onrender.com/)
- **Rede ativa:** Stellar Testnet (Soroban)
- **Data deste relatório:** 2026-12-31

---

## 2. Estágio Atual (transparente)

| Dimensão | Status | Evidência |
| --- | --- | --- |
| Código / arquitetura | ✅ Construído | Repositório público |
| Contratos Soroban em Testnet | ✅ Implantado (19/19) | `contracts/deployments/testnet-latest.json`, `docs/SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md` |
| Monitor de colateralização STLT | ✅ Ativo | `CollateralMonitorService`, métrica `stellaro_stlt_collateral_ratio_bps`, alertas 130% / 120% |
| Integrações de pagamento (PIX/Etherfuse/x402/Anchor stub) | ✅ Construído (stub/live configurável) | Código no repositório |
| Web e Mobile bilíngues (pt-BR / en) | ✅ Implementado | next-intl + seletor de idioma nas 7 telas mobile |
| Tração de mercado (usuários, volume) | 🟡 Pré-lançamento | Metas na Seção 6 |

---

## 3. O Que Está Construído (verificável no código)

**Módulos principais** (todos presentes no monorepo):

- **Infraestrutura de crédito DeFi:** plataforma de lending/borrowing com regras determinísticas e eventos auditáveis.
- **Stablecoin (token contract):** STLT-BRL com emissão/queima controladas por admin, pause/lock e gating de risco.
- **Governança:** governança progressiva (multisig → DAO) com contratos `governance` e `dao_governance`.
- **Integração de carteiras:** Passkey, Freighter, Ledger e Albedo.
- **Integração PIX:** fluxo stub de Anchor para depósito/saque BRL e rails PIX/x402/Etherfuse.
- **KYC/AML:** validação sintática de CPF off-chain, credenciais verificáveis e gating de compliance.
- **Segurança:** autenticação por passkey, session keys, `DeterministicRiskGuard` e monitoramento de reservas/colateral.
- **Oráculos:** adaptador Reflector com modo `stub` local e modo `live` configurável.
- **Entrega:** CI com testes, clippy/formatação, build WASM, SBOM CycloneDX, paridade i18n e docs bilíngues.

**Stack:** Next.js 16 (frontend), NestJS 11 (backend), contratos Soroban em Rust, Expo 54 (mobile).

---

## 4. Evidência On-Chain (Stellar Testnet)

- **Manifesto canônico:** `contracts/deployments/testnet-latest.json`
- **Snapshot da release:** `contracts/deployments/testnet-release-20261231T034851Z/manifest.json`
- **Registro com links Stellar Expert e hashes SHA-256:** `docs/SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md`
- **Release:** `20261231T034851Z`
- **Deployer público:** `GDCYFDDGS3RKXCBVU4S3K7XPI3KNRSTV4F2YFJ7YN7DFKRMLP4MSAPX4`
- **Contratos implantados:** 19/19
- **Rede:** Stellar Testnet (`Test SDF Network ; September 2015`)

Todos os links de exploração, Contract IDs e hashes SHA-256 dos WASMs estão no registro de deploy em `docs/SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md` e no manifesto versionado.

---

## 5. Integrações Construídas

Construídas e presentes no código; o modo de operação (`stub`/`live`) depende de credenciais configuradas localmente.

| Integração | Função | Status |
| --- | --- | --- |
| PIX / Anchor stub | Mint/burn de STLT-BRL e on/off-ramp | Construído |
| Etherfuse | Rail de FX (onramp/offramp) | Construído (modo configurável) |
| x402 | Rail de settlement | Construído (stub/live por credencial) |
| Reflector Oracle | Oráculo de preço com modo stub/live | Construído |
| Passkey / CPF | Onboarding com CPF sintético e sessão Passkey | Construído |

---

## 6. Metas de Tração (mensuráveis e verificáveis)

Em vez de números atuais inexistentes, abaixo estão metas com critério de verificação on-chain idêntico ao da Seção 7. Cada meta será comprovável por qualquer terceiro.

| Horizonte | Meta | Como será verificado |
| --- | --- | --- |
| 30 dias pós-lançamento | A definir | contagem de `creator`/admin excluído e `source` únicos em eventos de contrato |
| 90 dias | A definir | contagem de eventos + indexação de invocações por tx hash |
| 90 dias | A definir | somatório de volumes (requer método/rail explícito e/ou indexação) |
| 180 dias | A definir | endereços institucionais ativos (whitelist + eventos) |

> As metas numéricas não foram definidas neste relatório para evitar qualquer estimativa sem base pública.

### 6.1 Sinais de mercado não-on-chain (preencher SOMENTE se reais e comprováveis)

- Parceiros / cartas de intenção: não divulgado
- Waitlist / inscritos: não divulgado
- Pilotos / provas de conceito com terceiros: não divulgado

---

## 7. Metodologia e Verificação (reproduzível)

Qualquer avaliador pode reproduzir os dados diretamente em `contracts/deployments/testnet-latest.json` e no Stellar Expert (Testnet).

```bash
# Manifesto canônico da release Testnet
cat contracts/deployments/testnet-latest.json | jq .

# Verificar existência e eventos dos contratos na Testnet
for ID in $(jq -r '.contracts[].id' contracts/deployments/testnet-latest.json); do
  curl -s "https://api.stellar.expert/explorer/testnet/contract/$ID" \
    | jq -r '[.contract, .creator, (.events // 0)] | @tsv'
done
```

---

## 8. Posicionamento Honesto para Captação

Stellaro deve ser apresentado pelo que é: **uma infraestrutura DeFi ampla e tecnicamente madura, em fase pré-tração e operando exclusivamente na Stellar Testnet.** Esse é um estágio financiável — há grants e programas (inclusive na Stellar Development Foundation) voltados a projetos de infraestrutura antes da tração de mercado. O diferencial competitivo aqui é a profundidade técnica e a verificabilidade, não números de usuários.

Apresentar a tração real (zero, hoje) com transparência, somada a metas mensuráveis e a uma base técnica comprovável, é mais forte e mais durável do que qualquer número inflado — porque resiste à primeira verificação que qualquer avaliador fará.

---

*Documento atualizado em 2026-12-31 para refletir exclusivamente a Stellar Testnet e a release `20261231T034851Z`.*

Versão em inglês: `README.md` · Registro: `docs/SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md`
