# Plano de Execução de Prontidão para Produção - Stellaro

Data-base: 2026-05-30
Horizonte do plano: 6 semanas
Objetivo: encerrar todos os bloqueadores de release e alcançar prontidão auditável para o release v1 exclusivamente em Testnet (Stellar Testnet `Test SDF Network ; September 2015`).

## Linha de Base Atual

- Maturidade estimada: 60% (realidade de execução).
- Principais bloqueadores: vulnerabilidades de segurança, completude de integrações reais, trabalho DEX pendente, profundidade de testes e evidências operacionais.
- Meta de decisão: aprovação de go/no-go após evidência completa do checklist.

## Trilhas Prioritárias

1. Endurecimento de segurança e fechamento de risco de dependências.
2. Integrações financeiras reais (remover stubs críticos em staging).
3. Conclusão de DEX e runtime de smart contracts.
4. Expansão de cobertura de testes de frontend e backend.
5. Agentes, testes de carga e endurecimento operacional.
6. Evidências finais da release Testnet e decisão final de governança go/no-go.

## Plano de Entrega de Seis Semanas

### Semana 1 - Bloqueadores de Segurança

Metas:
- Encerrar todas as vulnerabilidades npm de severidade alta.
- Executar novamente varreduras de segurança na CI e publicar relatório assinado.
- Validar segurança de rollback para mudanças de dependências.

Entregáveis:
- Relatório de segurança atualizado.
- Registro de mudanças de dependências com notas de risco.
- Jobs de segurança verdes na CI.

Critérios de saída:
- Vulnerabilidades de severidade alta = 0.
- Nenhuma regressão crítica em testes de fumaça de backend/frontend.

### Semana 2 - Integrações Reais em Staging

Metas:
- Validar PIX, x402 e Etherfuse em modo live em staging.
- Impor telemetria e alertas explícitos de fallback.

Entregáveis:
- Evidência E2E em staging para cada integração.
- Regras de alerta e anotações de dashboard.

Critérios de saída:
- Três jornadas financeiras críticas concluídas em staging.
- Nenhum fallback silencioso de live para stub.

### Semana 3 - Conclusão de DEX e Contratos

Metas:
- Concluir o caminho real de integração DEX.
- Validar métodos de contrato obrigatórios e compatibilidade de ABI.
- Atualizar registro de contratos e evidências de implantação.

Entregáveis:
- Registro de implantação de contratos atualizado.
- Pacotes de evidência de fumaça de mutação/leitura.

Critérios de saída:
- Caminho DEX operacional em ambiente de teste.
- Nenhum bloqueador pendente de interface de contrato para o escopo do release.

### Semana 4 - Expansão de Testes e Estabilidade

Metas:
- Expandir testes de frontend para auth, carteira, pagamentos e governança.
- Expandir cobertura de backend para guards/controllers e módulos de baixa cobertura.
- Estabelecer limiares de cobertura na CI.

Entregáveis:
- Novos testes automatizados e relatório de tendência.
- Lista de triagem de flakes com responsáveis.

Critérios de saída:
- Cobertura atinge o limiar de release.
- Jornadas críticas do usuário protegidas por testes determinísticos.

### Semana 5 - Agentes e Endurecimento Operacional

Metas:
- Adicionar testes automatizados para agentes Python.
- Executar pip audit na CI.
- Executar testes de carga integrados e validação de SLO.

Entregáveis:
- Suíte de testes de agentes na CI.
- Relatório de testes de carga e evidência de simulação de incidente.

Critérios de saída:
- Suíte de agentes estável na CI.
- Evidências de prontidão operacional aprovadas.

### Semana 6 - Prontidão para a Release em Testnet e Decisão

> O Stellaro v1 roda exclusivamente na Stellar Testnet (`Test SDF Network ; September 2015`); todas as operações ativas são exclusivamente em Testnet.

Metas:
- Completar as evidências da release Testnet com links reais no registro de deploy.
- Ensaia a implantação e o rollback do release candidate em Testnet.
- Conduzir revisão final de governança de go/no-go para o release v1 exclusivamente em Testnet.

Entregáveis:
- Checklist assinado.
- Registro de decisão com justificativa.

Critérios de saída:
- Todos os portões de prontidão satisfeitos.
- Decisão de go/no-go formalmente registrada.

## Papéis e Governança

- Líder do Programa: cronograma, arbitragem de dependências, facilitação de decisões.
- Líder de Segurança: fechamento de vulnerabilidades e políticas.
- Líder de Backend: correção e confiabilidade das integrações.
- Líder de Frontend: confiabilidade das jornadas do usuário e qualidade de testes.
- Líder de Smart Contracts: interfaces on-chain e evidências de implantação.
- Líder de QA: qualidade E2E e consistência de evidências.
- Líder de DevOps: CI, observabilidade, ensaio de release/rollback.

## Métricas de Acompanhamento

- Segurança: tendência de vulnerabilidades altas/moderadas.
- Confiabilidade: taxa de aprovação de suítes E2E críticas.
- Entrega: aprovação/falha semanal de portões por trilha.
- Desempenho: aderência a SLO dos testes de carga.
- Prontidão: percentual de conclusão das evidências da release Testnet.

## Documentos de Execução Relacionados

- Checklist semanal de responsabilidades: WEEKLY_PRIORITY_CHECKLIST.pt-BR.md
- Critérios diários de aceite: DAILY_ACCEPTANCE_CRITERIA.pt-BR.md
- Plano de PR da Semana 1: WEEK1_PR_PLAN.pt-BR.md
- Verificações obrigatórias de CI: CI_MANDATORY_CHECKS.pt-BR.md
- Matriz diária de riscos: DAILY_RISK_MATRIX.pt-BR.md

## Regras de Controle de Mudanças

- Qualquer novo achado de severidade alta reabre o portão da Semana 1.
- Qualquer E2E crítico com falha bloqueia a progressão de release.
- Qualquer mudança que quebre ABI de contrato exige nota de migração explícita e revisão.

---

Versão em inglês: [EXECUTION_PLAN.md](EXECUTION_PLAN.md)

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
