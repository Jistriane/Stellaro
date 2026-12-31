**STELLARO ARQUITETURA DE REMEDIAÇÃO E ALINHAMENTO**
## **Baseada nos Achados da Análise Técnica do Repositório**
## **Premissa**
Esta arquitetura parte dos achados concretos do documento de análise técnica (gestão de segredos expostos, overclaiming de métricas, ausência de auditoria, inconsistência de rede nas alegações, trusted setup não documentado, ausência de licença, falta de i18n pt-BR, ausência de SBOM/load-tests expostos). O objetivo é corrigir o desalinhamento entre o que o README/documentação afirma e o que o repositório efetivamente demonstra, propondo uma arquitetura-alvo e um plano de correção priorizado por risco.
## **1. Mapa de Desalinhamentos Identificados → Componente Arquitetural Afetado**

|Desalinhamento (achado real)|Camada afetada|Severidade|
| :- | :- | :- |
|Arquivos de ambiente sensíveis versionados no Git|Gestão de Segredos|Crítica|
|README afirma "100%" em 6 pilares sem evidência pública|Governança de Documentação|Crítica (reputacional)|
|Contratos críticos (STLT-BRL, LoansPool, RiskLock, Vault) sem auditoria de terceiros|Smart Contracts / QA|Crítica|
|README indicava rede pública, mas manifesto era "Testnet V5 (legacy)"|Infraestrutura Blockchain|Crítica|
|Colateralização de 120% sem monitoramento on-chain ativo|Smart Contracts / DevOps|Alta|
|Trusted setup do Groth16 não documentado/verificável|Smart Contracts (ZK)|Alta|
|Ausência de arquivo LICENSE|Governança Jurídica|Alta|
|Ausência de badges de CI/cobertura de testes no README|QA / Documentação|Média|
|load-tests e monitoring existem mas sem resultados/SBOM expostos|QA / DevOps|Média|
|Único locale em inglês (next-intl), público-alvo brasileiro|Frontend/UX|Média|
|Baixa tração social do repositório|Comunicação/GTM|Contextual|

## **2. Arquitetura-Alvo Corrigida (Diagrama em Camadas)**

```text
┌──────────────────────────────────────────────────────────────────────┐
│ EXPERIENCE LAYER                                                     │
│  Web (Next.js 16 · next-intl pt-BR/en)  ·  Mobile (Expo 54 / RN)    │
│  Passkey / Session Keys  ·  LanguageSwitcher PT-BR | EN              │
└──────────────────────────────────┬───────────────────────────────────┘
                                   ▼
┌──────────────────────────────────────────────────────────────────────┐
│ APPLICATION LAYER (NestJS 11)                                        │
│  Auth (JWT / Passkey / Session) · KYC/CPF stub · Support deterministic│
│  Payments (PIX / x402 / Etherfuse — stub | live) · Exchange          │
│  Settlement · LoansPool service · CollateralMonitor (130% / 120%)    │
│  Notifications · Tax reporting · Metrics / Prometheus                │
└───────────────┬──────────────────────────────────┬───────────────────┘
                ▼                                  ▼
┌──────────────────────────────────────┐  ┌────────────────────────────┐
│ DATA & OBSERVABILITY                 │  │ STELLAR TESTNET / SOROBAN  │
│ PostgreSQL · Redis                   │  │ 19 contracts (release      │
│ Prometheus · Grafana · Alerts        │  │ 20261231T070029Z)          │
│ Structured logs · SBOM CycloneDX     │  │ Reflector oracle stub/live │
└──────────────────────────────────────┘  │ Stellar Expert + SHA-256   │
                                          └────────────────────────────┘
                │
                ▼
┌──────────────────────────────────────────────────────────────────────┐
│ SECURITY, QA & RELEASE GATES                                         │
│  Zero secrets tracked · .env.example only                           │
│  cargo fmt/clippy/test · 19 WASMs (wasm32v1-none)                   │
│  Backend 89 suites · Frontend 48 suites · Mobile 4 suites            │
│  i18n parity pt-BR/en · bilingual docs guardrail · deterministic    │
│  Production release gated by independent external audit              │
└──────────────────────────────────────────────────────────────────────┘
```

## **3. Plano de Correção por Prioridade**
### **Prioridade Crítica (bloqueia qualquer claim de produção)**

|Ação|Entregável|Critério de aceitação|
| :- | :- | :- |
|Remover arquivos de ambiente sensíveis do histórico|Histórico Git limpo via git filter-repo/BFG|Arquivos ausentes mesmo em commits antigos|
|Rotacionar todas as credenciais potencialmente expostas|Novas chaves de API, signer/mint|Chaves antigas revogadas e confirmadas inválidas|
|Migrar segredos para gerenciador dedicado|Vault/Secrets Manager integrado ao pipeline|Nenhum segredo em texto plano no repositório|
|Contratar auditoria externa dos contratos críticos|Relatório de auditoria independente (STLT-BRL, LoansPool, RiskLock, Vault)|Relatório público ou compartilhável com parceiros/reguladores|

### **Prioridade Alta (credibilidade e governança)**

|Ação|Entregável|Critério de aceitação|
| :- | :- | :- |
|Substituir indicadores "100%" por métricas verificáveis|README revisado com links para evidências reais|Cada claim rastreável a uma fonte pública|
|Documentar cerimônia de trusted setup do Groth16|Transcript público ou decisão de migração para Plonk/STARK|Documento técnico publicado ou ADR de migração|
|Monitoramento on-chain da colateralização STLT-BRL|Alertas automáticos abaixo de limite seguro (ex: 130%)|Dashboard ou script de alerta funcional e testado|

### **Prioridade Média (qualidade e UX)**

|Ação|Entregável|Critério de aceitação|
| :- | :- | :- |
|Adicionar locale pt-BR via next-intl|Interface traduzida, inglês como fallback|Testes de UI confirmando troca de idioma|
|Incluir LICENSE explícito|Arquivo LICENSE no repositório|Licença escolhida e documentada (ex: MIT, Apache 2.0)|
|Badges de CI/cobertura no README|Badges funcionais linkados ao pipeline real|Status refletindo build/cobertura atual|
|Expor resultados de load-tests e SBOM|Relatórios públicos ou documentados no repositório|Resultados reproduzíveis via pipeline de CI|

### **Oportunidade Técnica (roadmap, não corretiva)**

|Ação|Descrição|
| :- | :- |
|Avaliar trust() do Stellar Asset Contract (Protocol 26)|Reduzir fricção de onboarding via referral on-chain e mint/burn associados ao PIX, eliminando trustline manual|

## **4. Fluxo de Validação (release Testnet)**
1. Segredos removidos e credenciais sensíveis rotacionadas

↓

2. Testes, lint, clippy, build WASM e documentação bilíngue verdes

↓

3. Deploy em Stellar Testnet via `deploy-testnet.sh`

↓

4. Manifesto `contracts/deployments/testnet-latest.json` publicado com Contract IDs + SHA-256

↓

5. Registro em `docs/` atualizado com links Stellar Expert e hashes

## **5. Resumo de Maturidade Pós-Correção**

|Camada|Estado atual (achado)|Estado-alvo (corrigido)|
| :- | :- | :- |
|Segredos|Expostos no Git|Vault/Secrets Manager, zero exposição|
|Documentação|Overclaiming "100%"|Métricas rastreáveis e verificáveis|
|Contratos críticos|Sem auditoria|Auditoria externa concluída e publicada|
|Deploy|Registry de rede inconsistente|Manifesto Testnet único, verificado e versionado com links Stellar Expert + SHA-256|
|ZK Credit Scoring|Trusted setup não documentado|Transcript público ou migração sem trusted setup|
|Licenciamento|Ausente|LICENSE explícito|
|QA visível|load-tests/SBOM sem resultados expostos|Resultados públicos integrados ao CI|
|i18n|Apenas inglês|pt-BR + en|

*Arquitetura de Remediação e Alinhamento — Projeto Stellaro*\
`  `*github.com/Jistriane/Stellaro*
