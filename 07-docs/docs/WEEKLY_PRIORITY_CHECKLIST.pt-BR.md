<!-- markdownlint-disable-file MD025 MD032 MD012 -->

# Checklist Semanal de Prioridades - Prontidão para Produção

Data de referência: 2026-05-30
Escopo: Fechar todos os bloqueadores de release atuais e alcançar o gate de qualidade go/no-go da release em Testnet. As operações ativas são exclusivamente em Testnet (`Test SDF Network ; September 2015`).

## Modelo de Responsabilidades

- Líder de Programa: acompanha dependências entre times e prontidão go/no-go.
- Líder de Segurança: responsável pelo endurecimento de segurança de dependências e runtime.
- Líder de Backend: responsável por integrações financeiras, confiabilidade da API e cobertura de testes do backend.
- Líder de Frontend: responsável pelos fluxos críticos de UI e cobertura de regressão do frontend.
- Líder de Contratos Inteligentes: responsável pela integração DEX, paridade de interface de contratos e evidências de deploy.
- Líder de QA: responsável pela cobertura E2E e qualidade das evidências de release.
- Líder de DevOps: responsável pela confiabilidade de CI, observabilidade e ensaios de rollback.

## Semana 1 - Bloqueadores de Segurança

Conjunto de responsáveis: Líder de Segurança, Líder de Backend, Líder de DevOps

- [x] Fechar todas as vulnerabilidades npm de severidade alta.
- [x] Executar novamente os scans de dependências na linha de base local e publicar o snapshot atualizado do relatório.
- [x] Validar que não há atualizações de pacotes que quebrem produção.
- [x] Rodar verificações de fumaça de build do backend e frontend após os upgrades.
- [ ] Publicar o changelog aprovado de atualização de dependências.

Gate de saída da Semana 1:
- [x] Vulnerabilidades de severidade alta = 0.
- [x] Jobs de segurança da CI verdes na branch padrão.
- [x] Procedimento de rollback testado para rollback de dependências.

## Semana 2 - Integrações ao Vivo (Substituir Stubs)

Conjunto de responsáveis: Líder de Backend, Líder de Segurança, Líder de QA

- [ ] Mover o fluxo crítico de PIX para o caminho de integração pronto para live em staging.
- [ ] Mover o fluxo x402 para o modo live em staging com credenciais validadas.
- [ ] Mover o fluxo Etherfuse para o modo live em staging com credenciais validadas.
- [x] Aplicar comportamento explícito de fallback e telemetria para todos os estados de integração.
- [ ] Validar caminhos de liquidação ponta a ponta com evidências assinadas.

Gate de saída da Semana 2:
- [ ] Três fluxos financeiros E2E concluídos em staging.
- [ ] Existem alertas de monitoramento para os modos de falha das integrações.
- [x] Nenhum fallback silencioso de live para stub sem alerta.

Evidências de progresso da Semana 2 (2026-05-30):
- Telemetria de fallback de Pagamentos validada via testes automatizados (serviços + controllers).
- Endpoint de prontidão financeira adicionado (`/health/integrations/financial`) com toggle de validação estrita de modo live (`FINANCIAL_INTEGRATIONS_REQUIRE_LIVE=true`).
- Workflow manual de CI adicionado para captura de provas em staging: `.github/workflows/financial-readiness-gate.yml`.
- Runbook operacional para execução do gate de staging: `docs/WEEK2_STAGING_FINANCIAL_GATE.pt-BR.md`.
- Resultado automatizado atual: 7 suítes passaram, 61 testes passaram.

## Semana 3 - DEX e Conclusão de Contratos

Conjunto de responsáveis: Líder de Contratos Inteligentes, Líder de Backend, Líder de QA

- [ ] Concluir o caminho real de integração DEX.
- [ ] Expor e validar métodos ausentes de admin/adapter necessários para operações.
- [ ] Validar compatibilidade de ABI para todos os scripts de mutação.
- [ ] Registrar todos os IDs de contrato no registro canônico de deploy.
- [ ] Gerar um pacote novo de evidências de deploy.

Gate de saída da Semana 3:
- [ ] Registro de contratos atualizado e revisado.
- [ ] Testes de fumaça de leitura e mutação verdes.
- [ ] Nenhum placeholder pendente de DEX em referências canônicas.

Evidências de progresso da Semana 3 (2026-05-30):
- Adicionado endpoint de prontidão do Blend em `GET /defi/blend/positions/status` em `../../03-backend/backend/src/defi/blend/positions.controller.ts`.
- Adicionada cobertura focada de controller para prontidão do Blend e caminho de posições reais.
- Adicionado auxiliar de evidência de contrato one-shot: `../../02-smart-contracts/contracts/scripts/testnet_week3_evidence.sh`.
- Adicionada cobertura real do controller de posições do Blend em `../../03-backend/backend/src/defi/blend/positions.controller.spec.ts`.
- Resultado atual do teste focado: 2 suítes passaram, 4 testes passaram.

## Semana 4 - Expansão de Cobertura de Testes

Conjunto de responsáveis: Líder de Frontend, Líder de Backend, Líder de QA

- [ ] Adicionar testes de frontend para fluxos de auth, wallet, pagamentos, governança e perfil.
- [ ] Expandir specs do backend para guards/controllers listados como alvos de baixa cobertura.
- [ ] Adicionar gate de qualidade de CI para cobertura mínima de frontend e backend.
- [ ] Estabilizar testes instáveis e publicar a política de quarentena.

Gate de saída da Semana 4:
- [ ] A cobertura atinge o limiar de release acordado.
- [ ] Jornadas críticas do usuário possuem testes E2E determinísticos.
- [ ] O tempo de execução do pipeline de testes permanece dentro do SLA do time.

Evidências de progresso da Semana 4 (2026-05-30):
- Adicionada cobertura do status de emissão de VC Soroban em `../../03-backend/backend/src/chain/soroban.service.spec.ts`.
- Resultado atual do teste focado: 1 suíte passou, 13 testes passaram.
- Adicionada cobertura de detecção de wallet em `../../04-frontend/frontend/src/__tests__/wallet-detection-enforcer.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 2 testes passaram.
- Adicionada cobertura de voto de governança em `../../04-frontend/frontend/src/__tests__/voting-panel.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 2 testes passaram.
- Adicionada cobertura de validação de e-mail no login em `../../04-frontend/frontend/src/__tests__/login-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 2 testes passaram.
- Adicionada cobertura de sessão de passkey em `../../04-frontend/frontend/src/__tests__/use-passkey-session.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 3 testes passaram.
- Adicionada cobertura de carregamento/renderização do dashboard em `../../04-frontend/frontend/src/__tests__/dashboard-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de stablecoin em `../../04-frontend/frontend/src/__tests__/stablecoin-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura do estado de autenticação do perfil em `../../04-frontend/frontend/src/__tests__/profile-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura de fallback de login com wallet em `../../04-frontend/frontend/src/__tests__/wallet-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de empréstimos em `../../04-frontend/frontend/src/__tests__/loans-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de portfólio em `../../04-frontend/frontend/src/__tests__/portfolio-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de governança em `../../04-frontend/frontend/src/__tests__/governance-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de negociação em `../../04-frontend/frontend/src/__tests__/trading-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de chat em `../../04-frontend/frontend/src/__tests__/chat-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página Pix em `../../04-frontend/frontend/src/__tests__/pix-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de notificações em `../../04-frontend/frontend/src/__tests__/notifications-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de documentação em `../../04-frontend/frontend/src/__tests__/docs-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página inicial em `../../04-frontend/frontend/src/__tests__/home-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de ajuda em `../../04-frontend/frontend/src/__tests__/help-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de aprendizado em `../../04-frontend/frontend/src/__tests__/learn-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de pagamentos recorrentes em `../../04-frontend/frontend/src/__tests__/recurring-payments-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de configurações em `../../04-frontend/frontend/src/__tests__/settings-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página DAO em `../../04-frontend/frontend/src/__tests__/dao-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de seguros em `../../04-frontend/frontend/src/__tests__/insurance-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de bridge em `../../04-frontend/frontend/src/__tests__/bridge-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página RWA em `../../04-frontend/frontend/src/__tests__/rwa-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página SSI em `../../04-frontend/frontend/src/__tests__/ssi-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de cartões em `../../04-frontend/frontend/src/__tests__/cards-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página v4 em `../../04-frontend/frontend/src/__tests__/v4-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de risco em `../../04-frontend/frontend/src/__tests__/risk-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de histórico de transações em `../../04-frontend/frontend/src/__tests__/transactions-history-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de análise de risco em `../../04-frontend/frontend/src/__tests__/risk-analysis-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de analytics do dashboard em `../../04-frontend/frontend/src/__tests__/dashboard-analytics-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de analytics de admin em `../../04-frontend/frontend/src/__tests__/admin-analytics-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página avançada de configurações em `../../04-frontend/frontend/src/__tests__/settings-advanced-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de pools de liquidez em `../../04-frontend/frontend/src/__tests__/liquidity-pools-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de gestão de liquidez em `../../04-frontend/frontend/src/__tests__/liquidity-manage-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de voto de governança em `../../04-frontend/frontend/src/__tests__/governance-vote-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de exemplos em `../../04-frontend/frontend/src/__tests__/examples-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.
- Adicionada cobertura da página de estatísticas DeFi em `../../04-frontend/frontend/src/__tests__/defi-stats-page.test.tsx`.
- Resultado atual do teste focado de frontend: 1 suíte passou, 1 teste passou.

## Semana 5 - Endurecimento de Agents e Operações

Conjunto de responsáveis: Líder de Backend, Líder de QA, Líder de DevOps

- [ ] Adicionar testes automatizados para orquestração e tratamento de falhas dos agents em Python.
- [ ] Rodar pip audit na CI e remediar problemas bloqueadores.
- [ ] Executar testes de carga integrados e capturar resultados de SLO.
- [ ] Validar dashboards de observabilidade e rotas de alerta.

Gate de saída da Semana 5:
- [ ] Suíte de testes de agents na CI com taxa de aprovação estável.
- [ ] Relatório de teste de carga aprovado pelo Líder de Programa.
- [ ] Playbooks de incidente validados por simulação.

## Semana 6 - Go/No-Go de Release em Testnet

Conjunto de responsáveis: Líder de Programa, Líder de DevOps, todos os líderes

- [ ] Preencher o checklist de release em Testnet com links de evidência reais e o registro de deploy.
- [ ] Executar ensaio completo do candidato a release (deploy e rollback).
- [ ] Verificar a completude do pacote de evidências legais/compliance.
- [ ] Conduzir reunião final de revisão go/no-go e registrar a decisão.

Gate de saída da Semana 6:
- [ ] Checklist de Testnet concluído e assinado.
- [ ] Ensaio do candidato a release bem-sucedido.
- [ ] Decisão go/no-go documentada.

## Cadência Semanal

- Segunda-feira: travamento do plano e revisão de dependências.
- Terça a quinta-feira: execução e coleta de evidências de teste.
- Sexta-feira: revisão de release, atualização do registro de riscos e travamento da próxima semana.

## Regras de Escalação

- Qualquer bloqueador com mais de 48h escala para o Líder de Programa.
- Qualquer regressão de segurança reabre imediatamente o gate da Semana 1.
- Qualquer E2E crítico com falha bloqueia a progressão do release.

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
