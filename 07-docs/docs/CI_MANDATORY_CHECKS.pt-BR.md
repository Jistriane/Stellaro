# Verificações Obrigatórias de CI - Gating de Release

Data de referência: 2026-05-30
Propósito: definir os gates de merge e release necessários para prontidão de produção.

## Gate de Merge (Todos os PRs)

Verificações obrigatórias:
- [ ] Instalação e validação do lock de dependências
- [ ] Verificações de lint e tipos
- [ ] Testes unitários do backend
- [ ] Testes de fumaça E2E do backend
- [ ] Suíte de testes do frontend
- [ ] Validação de build (frontend/backend)

Política de falha:
- Qualquer verificação obrigatória com falha bloqueia o merge.
- Sobrescrita manual permitida apenas com aprovação do Líder do Programa e do Líder de Segurança.

## Gate de Segurança (Semana 1 e Contínuo)

Verificações obrigatórias:
- [x] Resumo do npm audit gerado
- [x] Contagem de severidade alta deve ser 0 para a branch de release
- [x] Relatório do pip audit gerado para a stack de agentes
- [x] Relatório do Cargo audit gerado para a stack de contratos

Instantâneo de evidências atual (2026-05-30):
- `npm audit` (escopo completo): raiz high=0, backend high=0, frontend high=0.
- `cargo audit` (contratos): 0 vulnerabilidades, avisos acompanhados como dívida técnica.
- `pip-audit` (agentes): nenhuma vulnerabilidade conhecida; artefato local gerado em `docs/pip-audit-report.json` via Python containerizado.
- Confirmação remota de CI: workflow `Security Gate` execução `26676718227` concluída com sucesso em todos os jobs de segurança.

Política de falha:
- Qualquer severidade alta na branch de release bloqueia merge e release.
- Qualquer artefato de segurança ausente bloqueia a marcação de release.

## Gate de Cobertura

Verificações obrigatórias:
- [ ] Tendência de cobertura do backend gerada
- [ ] Tendência de cobertura do frontend gerada
- [ ] Suíte E2E de fluxos críticos verde

Política de falha:
- Cobertura abaixo do limiar de release aciona estado de aviso.
- Release bloqueado se o E2E de fluxos críticos falhar.

## Gate de Prontidão de Deploy

Verificações obrigatórias:
- [ ] Evidência de fumaça de deploy de contratos anexada
- [ ] Links de evidência de deploy em Testnet presentes no registro da release Testnet
- [x] Relatório de ensaio de rollback anexado
- [ ] Alertas de observabilidade validados

Evidência de ensaio de rollback (2026-05-30):
- Executado em worktree destacado `/tmp/stellaro-rollback-rehearsal`.
- Remedição de dependências simulada + rollback usando:
	- `npm audit fix --omit=dev` (simulação de mudança)
	- `git restore package-lock.json package.json ../../03-backend/backend/package.json ../../04-frontend/frontend/package.json` (rollback)
	- `npm ci` (validação de restauração de estado)
- Contagens de auditoria de linha de base e pós-rollback coincidiram exatamente (`48|19|25|4|0`).

Política de falha:
- Evidência de deploy ausente bloqueia aprovação go/no-go.

## Regras de Retenção de Artefatos

- Manter artefatos de CI por pelo menos 30 dias.
- Manter artefatos de release candidate por pelo menos 180 dias.
- Relatórios de segurança devem ter timestamp e ser imutáveis depois de anexados a uma decisão de release.

## Uso Operacional Diário

- Líder de QA verifica verificações de teste e cobertura.
- Líder de Segurança verifica verificações de segurança.
- Líder de DevOps verifica verificações de deploy/prontidão.
- Líder do Programa confirma a decisão do gate no log de release.

---

Versão em inglês: [CI_MANDATORY_CHECKS.md](CI_MANDATORY_CHECKS.md)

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
