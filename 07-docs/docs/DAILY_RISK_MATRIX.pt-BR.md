# Matriz Diária de Riscos - Prontidão para Produção

> O Stellaro v1 roda exclusivamente na Stellar Testnet (`Test SDF Network ; September 2015`); todas as operações ativas são exclusivamente em Testnet.

Data-base: 2026-05-30
Propósito: acompanhar riscos ativos com responsável, severidade, mitigação e prazo.

## Modelo de Severidade

- Crítico: bloqueia release ou cria risco inaceitável para produção.
- Alto: risco importante que exige mitigação imediata na sprint ativa.
- Médio: importante, mas pode ser agendado com plano de controle.
- Baixo: monitorar e tratar como parte do backlog normal.

## Registro de Riscos Ativos

| ID | Risco | Severidade | Responsável | Plano de Mitigação | Prazo | Status | Evidência |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| R-001 | Vulnerabilidades npm de severidade alta | Alto | Líder de Segurança | Vulnerabilidades altas encerradas após remediação; manter backlog moderado/baixo rastreado e gate de segurança na CI ativo | 2026-06-03 | Mitigado | docs/SECURITY_AUDIT_REPORT.pt-BR.md |
| R-001A | Travamento do processo e2e do backend por temporizador de guardião de longa duração | Alto | Líder de Backend | Controle de ciclo de vida do temporizador adicionado em RiskGuardianService (`onModuleDestroy` + clearInterval + unref) e specs afetadas revalidadas | 2026-05-30 | Mitigado | ../../03-backend/backend/src/v5/risk-guardian.service.ts |
| R-002 | Fluxos financeiros ainda operando em modo stub | Crítico | Líder de Backend | Observabilidade de fallback implementada (modo explícito + logs de fallback estruturados) e gate de prontidão adicionado (`/health/integrations/financial`) para validação estrita de credenciais reais. Pendente: evidência de liquidação E2E em staging para PIX/x402/Etherfuse | 2026-06-07 | Em Andamento | ../../03-backend/backend/src/health/health.controller.ts |
| R-003 | Integração DEX pendente | Alto | Líder de Smart Contracts | Endpoint de prontidão do Blend adicionado (`/defi/blend/positions/status`) e cobertura focada de controlador validada; trabalho restante é integração de runtime e compatibilidade de ABI | 2026-06-10 | Em Andamento | ../../03-backend/backend/src/defi/blend/positions.controller.ts |
| R-004 | Testes automatizados de frontend insuficientes para fluxos críticos | Alto | Líder de Frontend | Adicionar testes de auth/payments/governance/wallet e rodar na CI; cobertura adicionada como primeiras fatias de frontend da Semana 4: detecção de carteira, votação de governança, validação de login, sessão de passkey, dashboard, stablecoin, auth de perfil, fallback de carteira, empréstimos, portfólio, página de governança, trading, chat, Pix, notificações, docs, home, help, learn, página de pagamentos recorrentes, configurações, configurações avançadas, DAO, seguros, bridge, RWA, SSI, cartões, v4, risco, histórico de transações, análise de risco, analytics do dashboard, analytics de admin, pools de liquidez, gestão de liquidez, exemplos e estatísticas DeFi | 2026-06-14 | Em Andamento | ../../04-frontend/frontend/src/__tests__/defi-stats-page.test.tsx |
| R-005 | Módulos de backend com baixa cobertura em guards/controllers | Alto | Líder de Backend | Expandir specs e impor monitoramento de tendência de cobertura; cobertura de status de emissão de VC Soroban adicionada como primeira fatia da Semana 4 | 2026-06-14 | Em Andamento | ../../03-backend/backend/src/chain/soroban.service.spec.ts |
| R-006 | Stack de agentes sem validação automatizada e pip audit na CI | Alto | Líder de QA | Adicionar testes de agentes e etapa de pip audit na CI | 2026-06-17 | Aberto | agents/requirements.txt |
| R-008 | Avisos da auditoria Rust permanecem na cadeia de dependências dos contratos (transitivas unmaintained/unsound/yanked) | Médio | Líder de Smart Contracts | Manter lista de observação de dependências, avaliar upgrades upstream e tratar avisos como dívida rastreada, bloqueando apenas vulnerabilidades confirmadas | 2026-06-10 | Em Andamento | contracts/Cargo.lock |
| R-007 | Evidências da release Testnet não totalmente vinculadas no registro de deploy | Crítico | Líder do Programa | Anexar links de evidência reais e executar ensaio do release candidate em Testnet | 2026-06-20 | Aberto | docs/SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md |

## Rotina Diária de Atualização

1. Atualizar o status de cada risco aberto.
2. Adicionar caminho de evidência para qualquer mudança de status.
3. Escalar qualquer risco Crítico sem movimentação por 24h.
4. Escalar qualquer risco Alto sem movimentação por 48h.

## Valores de Status

- Aberto
- Em Andamento
- Mitigado
- Aceito (requer aprovação do Líder do Programa)
- Encerrado

## Regra de Escalonamento

- Se o prazo de um risco for perdido, ele é escalado na mesma revisão de release do dia.
- Se um risco Crítico permanecer Aberto após o prazo, a progressão de release é pausada.

---

Versão em inglês: [DAILY_RISK_MATRIX.md](DAILY_RISK_MATRIX.md)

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
