<!-- markdownlint-disable-file MD025 MD032 MD007 MD010 MD033 -->

# Critérios Diários de Aceite - Fechamento de Prioridades

Data-base: 2026-05-30
Propósito: definir verificações objetivas de aceite para o acompanhamento diário da execução.

## Conjunto de Regras

- Todo item concluído deve apontar para evidência (saída de teste, relatório, commit ou log).
- Todo item crítico deve incluir verificação de rollback.
- Nenhum item é aceito quando existe apenas sucesso local sem confirmação da CI.

## Prioridade 1 - Endurecimento de Segurança

Aceite diário:
- [ ] Atualizações de dependências são commitadas com diff explícito de pacotes.
- [ ] Resultados de varredura de segurança são anexados e revisados.
- [ ] Nenhum novo problema de severidade alta é introduzido.
- [ ] Testes de fumaça passam após cada lote de dependências.

Definição de pronto:
- [ ] Contagem de severidade alta é zero na branch padrão.
- [ ] Relatório de segurança atualizado com carimbo de data/hora e comando de varredura.

## Prioridade 2 - Integrações Financeiras Reais

Aceite diário:
- [x] O modo de integração é rastreado explicitamente (disabled/stub/live) nos endpoints de status.
- [ ] A validação de credenciais reais é testada em staging.
- [x] Caminho de falha emite logs estruturados e alertas.
- [ ] Pelo menos um fluxo ponta a ponta é revalidado após mudanças.

Definição de pronto:
- [ ] Caminhos reais de PIX, x402 e Etherfuse validados em staging.
- [ ] Nenhum caminho crítico faz fallback silencioso sem alerta.

Retrato de evidências (2026-05-30):
- Observabilidade de fallback de pagamento implementada nos serviços de backend e endpoints de status.
- Endpoint de prontidão financeira implementado: `GET /health/integrations/financial` com modo estrito via `FINANCIAL_INTEGRATIONS_REQUIRE_LIVE=true`.
- Execução de testes direcionados concluída: 7 suítes, 61 testes aprovados (serviços/controladores de health + payments).
- Comando de validação de staging (pronto para executar):
	- `FINANCIAL_INTEGRATIONS_REQUIRE_LIVE=true curl -sS http://<staging-backend>/health/integrations/financial | jq .`
	- `scripts/financial-integrations-readiness-check.sh https://<staging-backend> true`
- Caminho opcional de evidência na CI:
	- Executar workflow dispatch: `.github/workflows/financial-readiness-gate.yml` com `staging_base_url` + `require_live=true`.
- Auxiliar de dispatch operacional:
	- `scripts/financial-readiness-dispatch.sh https://<staging-backend> true`
- Auxiliar de busca de artefato:
	- `scripts/financial-readiness-fetch-artifact.sh`
- Auxiliar de evidência em uma etapa:
	- `scripts/financial-readiness-evidence.sh https://<staging-backend> true`
- Formatador de evidências:
	- `scripts/financial-evidence-format.sh financial-readiness.json <staging-backend> <run-id> <timestamp-utc>`
- Procedimento operacional completo: `docs/WEEK2_STAGING_FINANCIAL_GATE.pt-BR.md`.

## Prioridade 3 - DEX e Runtime de Smart Contracts

Aceite diário:
- [ ] Verificações de compatibilidade de ABI executadas para contratos alterados.
- [ ] Testes de fumaça de leitura e mutação executados para módulos tocados.
- [ ] Registro de contratos atualizado para cada novo ID implantado.
- [ ] Saídas de scripts arquivadas no relatório de evidências.

Retrato de evidências (2026-05-30):
- Auxiliar de evidências da Semana 3 adicionado: `../../02-smart-contracts/contracts/scripts/testnet_week3_evidence.sh`.
- Endpoint de prontidão do Blend adicionado para postura operacional de DEX: `GET /defi/blend/positions/status`.

Definição de pronto:
- [ ] Fluxo DEX operacional em ambiente de teste.
- [ ] Métodos de contrato obrigatórios são chamáveis e verificados.

## Prioridade 4 - Cobertura de Testes e Estabilidade

Aceite diário:
- [ ] Novos testes de fluxo crítico adicionados com asserções determinísticas.
- [ ] Testes instáveis corrigidos ou colocados em quarentena com referência a issue.
- [ ] Tendência de cobertura publicada para backend e frontend.
- [ ] Taxa de aprovação da CI dentro da meta acordada.

Definição de pronto:
- [ ] Metas de cobertura atingidas para o limiar de release.
- [ ] Jornadas críticas do usuário protegidas por testes automatizados.

## Prioridade 5 - Agentes e Prontidão Operacional

Aceite diário:
- [ ] Suíte de testes de agentes roda na CI e reporta aprovação/falha por cenário.
- [ ] Status do pip audit atualizado no relatório do pipeline.
- [ ] Execução de testes de carga e deltas de SLO publicados.
- [ ] Alertas, runbooks e caminhos de escalonamento validados.

Definição de pronto:
- [ ] Automação de agentes tem cobertura confiável de testes e auditoria.
- [ ] Evidências de prontidão operacional completas para a revisão de release.

## Prioridade 6 - Go/No-Go da Release em Testnet

> O Stellaro v1 roda exclusivamente na Stellar Testnet (`Test SDF Network ; September 2015`) e todas as operações ativas são exclusivamente em Testnet.

Aceite diário:
- [ ] Entradas de evidência de release em Testnet são marcadas somente com evidência de suporte.
- [ ] Logs de ensaio do release candidate são anexados.
- [ ] Riscos abertos incluem responsável e prazo de mitigação.

Definição de pronto:
- [ ] Checklist totalmente preenchido e assinado pelas lideranças.
- [ ] Resultado de go/no-go documentado com justificativa da decisão.

## Modelo de Standup Diário

- Ontem concluído:
- Hoje planejado:
- Bloqueios:
- Links de evidência:
- Mudança de risco (subiu/caiu/sem mudança):

---

Versão em inglês: [DAILY_ACCEPTANCE_CRITERIA.md](DAILY_ACCEPTANCE_CRITERIA.md)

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
