# STELLARO — RELATORIO DE AUDITORIA DO REPOSITORIO GITHUB E PLANO DE AJUSTES

**Versao:** 4.0 (Inspecao Direta do Repositorio — Release `20261231T070029Z`) **Data:** 31/12/2026

**Repositorio Analisado:** `https://github.com/Jistriane/Stellaro` **Rede Ativa:** Stellar Testnet (`Test SDF Network ; September 2015`)

**Public Key de Deploy (Testnet):** `GDCYFDDGS3RKXCB-` `VU4S3K7XPI3KNRSTV4F2YFJ7YN7DFKRMLP4MSAPX4`

**Responsaveis:** Jistriane Brunielli Silva de Oliveira (CEO, Founder & Senior Blockchain Architect) \| Victor Brusco (CGO)

# 1. Sumario Executivo

A inspecao direta ao estado atual do repositorio `Jistriane/Stellaro` em 31/12/2026 comprova que **a quase totalidade das vulnerabilidades criticas apontadas na auditoria inicial ja foi saneada no codigo-fonte, na infraestrutura de testes e na documentacao principal**. Os 19 contratos inteligentes Soroban encontram-se compilados em Rust 1.92 (`wasm32v1-none`), testados e implantados na Stellar Testnet sob o release `20261231T070029Z`, com hashes SHA-256 e links verificaveis no Stellar Expert.

Entretanto, para blindar integralmente a nova submissao do **Instaward (Stellar Community Fund)** contra falsos positivos ou questionamentos de escopo, foram identificados **5 pontos residuais** na arvore de arquivos e nos diagramas que exigem ajuste cirurgico antes da avaliacao final:

1. Presenca residual da pasta `agents/` na raiz do repositorio e uso do termo _"deprecated"_ em vez de _"removed"_ no README.
2. Acoplamento visual e contratual do `zk_verifier` (`bonus +1000 bps`) dentro do Diagrama 5 da regra de credito deterministica (`loans_pool`).
3. Presenca do arquivo avulso `Links Stellar.md` na raiz do projeto.
4. Necessidade de separar visualmente, na tabela de 19 contratos, os **4 contratos do Escopo Core do Instaward** dos demais **15 contratos experimentais** e inicializar o estado on-chain na Testnet (`initialize`, registro de VC e liquidez inicial).
5. Existencia de 1 Pull Request aberto (`PR #1`) pendente de consolidacao.

# 2. O Que Esta CERTO no Repositorio Atual (Validado no GitHub)

## 2.1 Governanca de Rede e Manifesto Testnet

- **Escopo Testnet Explicito:** O topo do `README.md` e do `README.pt-BR.md` declara sem ambiguidade: `Active network: Stellar Testnet only (Test SDF Network ; September 2015)`.
- **Rastreabilidade Completa de Deploy:** Manifesto ativo em `contracts/deployments/test-` `net-latest.json`, snapshot imutavel em `contracts/deployments/testnet-re-` `lease-20261231T070029Z/manifest.json` e registro detalhado em `docs/SMART_CON-` `TRACT_DEPLOYMENT_REGISTRY.md`.
- **Gate de Seguranca Pré-produção:** Aviso expresso de que testes automatizados nao substituem auditoria externa independente e que qualquer lancamento em rede de producao esta bloqueado ate auditoria formal (`Production gated by external audit`).

## 2.2 Higiene de Segredos, Licenciamento e Internacionalizacao

- **Expurgo de Segredos e Historico Limpo:** Os antigos arquivos `.env-dev`, `.env-prod` e `manifest-producao-FINAL.env` foram eliminados da arvore; apenas `.env.example` permanece versionado e o historico foi consolidado em commit limpo.
- **Licenca Open-Source:** Arquivo `LICENSE` (MIT License) presente na raiz do repositorio.
- **Paridade Bilingue (pt-BR e en):** Documentacao espelhada (`README.md` e `README.pt-BR.md-` ) validada automaticamente por `scripts/check-docs-bilingual.py`, alem de paridade de chaves i18n no Frontend (`scripts/check-i18n-parity.mjs`) e suporte bilingue nas 7 telas do aplicativo Mobile.

## 2.3 Isolamento de Custos Operacionais (Conformidade com Regra BUDGET)

- **Execucao em Modo Stub/Disabled:** Todos os provedores externos (PIX, KYC, Cartoes, x402 e Etherfuse) estao configurados em modo `stub` ou `disabled` para execucao local e na Stellar Testnet, garantindo custo zero com APIs pagas de terceiros.

## 2.4 Engenharia, Monitoramento e Suite de Testes Automatizados

- **Smart Contracts (Soroban / Rust 1.92):** 19 crates compilando para `wasm32v1-none` com **133 testes passando**.
- **Backend API (NestJS 11 / Prisma 7.8 / PostgreSQL / Redis):** Compilacao limpa com **92 suites e 545 testes passando**. Inclui o servico `CollateralMonitorService` que exporta a metrica Prometheus `stellaro_stlt_collateral_ratio_bps` com alerta preventivo (`120% - 130%`) e alerta critico com bloqueio de emissao (`< 120%`).
- **Web Frontend (Next.js 16 / React 19 / Vitest):** Typecheck, lint, build e **49 suites / 68 testes passando**, com onboarding via Passkey (WebAuthn) sem armazenamento de seed em `localStorage`.
- **Mobile App (Expo 54 / React Native 0.81):** Typecheck, lint (0 avisos) e **5 suites / 20 testes passando**, utilizando `SecureStore` nativo e biometria (`LocalAuthentication`).
- **Automacao de Evidencias do Instaward:** Script dedicado `scripts/verify-instawards-de-` `liverables.sh` conectado aos documentos `INSTAWARDS_EVIDENCE.md` e `INSTAWARDS_EVI-` `DENCE.pt-BR.md`.

# 3. Registro Oficial dos 19 Contratos Implantados na Stellar Testnet

Todos os contratos abaixo foram verificados no release `20261231T070029Z`:

Modulo do Contrato Papel no Escopo In- Contract ID (Stellar Test- Hash SHA-256 do WASM staward net)

vc\_registry Core (Entregavel 1 — CAH5MOFVSL7JQD7H3HIPDWN-7-Onboarding/VC) LK4T73WQQJXE4ZF- cf0bad0936e1996ffd3b29c1edcb2ff4cd3

BCTE37UN3S6YNU62GI

stablecoin Core (Entregavel 2 — CB- b9ead7298b3b7c2542e913848967506d STLT-BRL) JXVDYXK3RXSVJXD6VSTD5CO-

QDY-WJWRZBT44KGVU7GZM-GYMPI2NDTHP

loans\_pool Core (Entregavel 3 — CCYSW- 4-Credito On-Chain) JAADYFZ2NBJS7QG6WZQ7TSAWNF4IS-a417385b4478a94d4e4f88561e409c13e

PVJYG-WOQTT3E5DZARXSYVT

risklock Core ( Apoio de Segu- CAFOZBOXKZP4MGS2OX-f5c6ff9a44bfb5449fd8fe1a78b44675f8e5 ranca/Risco) PRFTKQZA4EKY-

OTW3SGZS-RDIE6TJYO6TBNON-QOW

zk\_verifier Auxiliar / Fora do Escopo dbf-Core bf66e9486dc5ffac995d675fb2d1e7c3672

portfolio

governance

batch\_executor

mev\_guard

rwa\_tokenizer

institutional\_vault

dao\_governance

recurring\_payments

insurance\_pool

bridge\_adapter

rwa\_marketplace

liquid\_staking

multisig\_adapter

CC6JUV6G6NBRKUKW2HG5FL2ENIZY-

FOKZVC763STQQM2TGLQG-PSTHFEMC

Modulo Estendido (Fora CCHF3GZJIRKPHCE2UXWRB6SX4J3TNRUT4YBBPQZARIR7JGD603-do Instaward) d9499a568f45b62bbd2cada9afd073ce9

Modulo Estendido (Fora CBCK- 6-do Instaward) GKXKET7VWKV73KB- eef3fa6f9edb0c603f8ee802fb13c2f5177

SLBSDM4SCTRWOY-CBIOPV6CN5YKDEC5LLAUF57

Modulo Estendido (Fora CBFMWJFX3TFTH25F7IR-0-do Instaward) LOCGEI- f5b701433f64793b8ebe1e8b890256d3a

JONF2U7TFIS7X3W4ZMUN7XQD-WRIZRRX

Modulo Estendido (Fora CA2ICQSNRI56ZFH- 0-do Instaward) WM3HIEYID- d13413c34b5b3ce9ee7bb7d4d9161787

CN46ZM3VS6V5LCXJ2DDPM2QPFH-

WBD4BY

Modulo Estendido (Fora CCS5LI- 54-do Instaward) BRQZUEI5IMD4X74SRZJDGQ7KIDYJKPUAFK2EK7SALH7JTUXMaf1c14f399ba964b3c2048824e5e6cdbc8

Modulo Estendido (Fora CBX446YDT6DQV5E7KWG-a1f078aca8d7279034978c44b4b30cba2 do Instaward) GVH7N2PZ-

MOAKR2TZZ2WOGVSMP-NV4CHAH4F4ZG

Modulo Estendido (Fora CB2JT7DXYW- e4f8e066ee736261bd77c0be5773844b1 do Instaward) CRFF5AIID7ZI4FNLI-

WEDMMC56UPIU-JIRCEVS66GSO43TQS

Modulo Estendido (Fora CCSLULUIJZ2WM- c7a691e296b3de391b89642476d5ecca do Instaward) BOLOYUISX22BX7LKS6VJ2J75U7S5CG-

NAUNQQ6M6BPFM

Modulo Estendido (Fora CD- 76-do Instaward) FEJ4G67OQJ2VDXVP2UQX5VJPL3LZOU23K2WCMS7MK-bbc7f22da075152b3430f80803017a7c7

CLO3KFDXHHTKL da

Modulo Estendido (Fora CDSCZJSDF- 730-do Instaward) FU36CJZZE6JQW2D2MBJF5X5TTFOIU5JY-b53c0ba157d03ed12278322532efc3282

EEDI7M6H74OMWLM fa4bce95ab6370ff94a33

Modulo Estendido (Fora CC24VPEFS3TAH4G4HD7GMOVN4Q3Q4RWICT54FTLMHRPVFD30-do Instaward) a057d36855a9356f50883085076c86c7f

Modulo Estendido (Fora CBTXR7JGDXSUAD- 81-do Instaward) HCP2ZZQ6IH6GMGCWU- c196fa78956e981c06c25c11bcd8388ff0

OURVJ-MUNF6ORW3C26H2R2PBRN

ec1466e1f73a1755e8c687219b508ab79

Modulo Estendido (Fora CC44PUOTH5MYW32AYR-

do Instaward) PLMMKF6353OJ47M4ET4X53GSTOWGU7A5OC-NSQO

referral\_system Modulo Estendido (Fora CDCMZLHPGWN- 44282-do Instaward) TYXYQW4JQRL- ec6b8b82ea4cdecc3660431b80781745c

BKQ7NP7LDIVLZ3LAQGVM-PR7RE3T3RNUTTK

4\. **O Que Ainda Esta ERRADO ou Inconsistente no GitHub (Riscos Residuais)**

## 4.1 Presenca da Pasta `agents/` na Raiz e Termo "Deprecated"

- **Onde ocorre:** Na listagem de pastas da raiz do repositorio (`agents/`) e na secao _Current Environment & Scope_ do README (`"External autonomous AI agents are deprecated and blocked from critical financial decision paths"`).
- **Risco:** Como o parecer anterior rejeitou o projeto especificamente por causa do agente de IA `ElizaOS` (`Rule Reference: SECURITY`), manter um diretorio chamado `agents/` e usar a palavra _"deprecated"_ (depreciado) sugere que o codigo de IA ainda existe no repositorio.
- **Correcao Necessaria:** Excluir completamente o diretorio `agents/` do repositorio e alterar a frase no `README.md` e `README.pt-BR.md` para declarar que agentes externos de IA foram **completamente removidos** do repositorio e da arquitetura.

## 4.2 Acoplamento do `zk_verifier` no Fluxo de Emprestimo (Diagrama 5)

- **Onde ocorre:** No Diagrama 5 (_Deterministic On-Chain Credit Rule — loans\_pool_), o passo imediatamente posterior a `has_valid_vc(borrower)` exibe: `zk_verifier.is_creditworthy bonus +1000 bps capped at 9500`. Alem disso, a pasta `circuits/` permanece na raiz.
- **Risco:** Na SOW do Instaward, declaramos que _Zero-Knowledge Credit Scoring_ esta fora do escopo para focar 100% em regras deterministicas transparentes e evitar questionamentos sobre a cerimonia de _trusted setup_ do Groth16.
- **Correcao Necessaria:** Documentar explicitamente no README e na SOW que, no escopo do Instaward, o calculo de LTV baseia-se em regras deterministicas fixas no `loans_pool`, e que o `zk_verifier` opera apenas como contrato stub/opcional de Testnet sem inferencia off-chain.

## 4.3 Arquivo Legado `Links Stellar.md` na Raiz

- **Onde ocorre:** Arquivo `Links Stellar.md` localizado na raiz do repositorio.
- **Risco:** Duplicidade documental com `docs/SMART_CONTRACT_DEPLOYMENT_REGISTRY.md` e risco de conter enderecos de deploys antigos.
- **Correcao Necessaria:** Remover `Links Stellar.md` da raiz e manter `docs/SMART_CON-` `TRACT_DEPLOYMENT_REGISTRY.md` como fonte unica da verdade.

## 4.4 Enquadramento dos 19 Contratos Ja Implantados vs. Sprint de 30 Dias

- **Onde ocorre:** Tabela de contratos do README e narrativa da SOW.
- **Risco:** Um avaliador pode questionar por que existem 19 contratos (incluindo RWA, Vaults e DAO) se a SOW pede financiamento para 3 entregaveis, ou o que sera feito nos 30 dias se o deploy base ja ocorreu em `2026-12-31`.
- **Correcao Necessaria:**

1. Separar visualmente no README a tabela em **Contratos Core do Instaward** (`vc_registry`, `stablecoin`, `loans_pool`, `risklock`) e **Modulos Estendidos de Arquitetura (Scaffolding Experimental de Testnet — Fora do Escopo do Instaward)**.
2. Executar a inicializacao on-chain descrita no proprio README (`initialize` de `stablecoin` e `loans_pool`, registro de credencial no `vc_registry` e aporte de liquidez inicial) para gravar os hashes de transacao de execucao funcional (`mint`, `burn`, `borrow` aprovado e `borrow` negado) no pacote `INSTAWARDS_EVIDENCE.md`.

## 4.5 Pull Request Aberto (`PR #1`) e Badges Visuais

- **Onde ocorre:** Aba `Pull requests (1)` do GitHub e cabecalho do `README.md`.
- **Correcao Necessaria:** Fazer merge ou encerrar o Pull Request aberto para manter a branch `main` consolidada, e adicionar os badges de status do GitHub Actions no topo do README.

# 5. Checklist de Alteracoes Obrigatorias (Passo a Passo)

Ordem Alvo Acao Exata a Executar Resultado Esperado

1 Raiz do GitHub git rm -r agents/ "Links Eliminacao de qual-Stellar.md" quer vestigio visual de 

agentes de IA e de arquivos de links legados.

2 README.md e Substituir "deprecated Alinhamento total com a README.pt-BR.md and blocked" por "com- exigencia do parecer SE-

pletely removed from the CURITY do Instaward.

repository and architec-

ture".

3 README.md e Dividir a tabela de 19 Clareza imediata para o README.pt-BR.md contratos em Core In- avaliador sobre o foco 

staward Scope (4 con- enxuto dos 3 entregaveis.

tratos) e Extended Testnet Modules (15 con-

tratos).

4 Testnet + Inicializar stablecoin e Hashes reais de execu-INSTAWARDS\_EVI- loans\_pool, registrar VC cao (mint, burn, credito DENCE.md em vc\_registry, depositar aprovado e credito ne-

liquidez e rodar gado) gravados e verifi- ./scripts/verify-in- caveis no Stellar Expert.

stawards-deliverables.sh.

| 5 | GitHub PRs | Consolidar (merge) ou  | Branch main limpa e  |
| --- | --- | --- | --- |
|  |  | fechar o PR #1 aberto. | unica para auditoria do  |
|  |  |  | Chapter Lead. |
| 6 | Documentos Word/PDF  | Substituir as versoes  | Consistencia absoluta  |
|  | Internos | antigas da SOW e da  | entre o texto submetido  |
|  |  | Arquitetura de Remedi- | ao Instaward e o codigo  |
|  |  | acao pelas versoes sin- | vivo no GitHub. |

cronizadas com o release 20261231T070029Z.
