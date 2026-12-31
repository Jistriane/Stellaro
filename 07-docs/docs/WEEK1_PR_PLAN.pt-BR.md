# Plano de PRs da Semana 1 - Endurecimento de Segurança

Data de referência: 2026-05-30
Escopo: fechar todos os riscos de dependência de severidade alta com entrega controlada e segurança de rollback.

## Estratégia de Branches

- Branch base: master
- Padrão de trabalho: um PR por cluster de risco
- Convenção de nomes: chore/security-week1-<topic>

## PR-01 - Remediação central de severidade alta do npm

Responsável: Líder de Segurança
Revisores: Líder de Backend, Líder de Frontend

Escopo:
- Atualizar dependências diretas que resolvem os avisos atuais de severidade alta.
- Atualizar lockfiles de forma controlada.
- Sem mudanças de funcionalidade.

Arquivos esperados:
- package.json (raiz e workspaces afetados)
- package-lock.json (raiz e workspaces afetados)
- docs/SECURITY_AUDIT_REPORT.pt-BR.md

Critérios de aceite:
- Avisos de severidade alta reduzidos com evidências.
- Build e verificações de fumaça passando.
- Comando de rollback documentado na descrição do PR.

## PR-02 - Limpeza de risco de dependências transitivas e toolchain

Responsável: Líder de Segurança
Revisores: Líder de DevOps

Escopo:
- Resolver vulnerabilidades transitivas restantes (redução da meta de moderadas).
- Alinhar versões de ferramentas de lint/teste se necessário.

Arquivos esperados:
- package-lock.json
- configs opcionais de ferramentas (somente se exigido para compatibilidade)

Critérios de aceite:
- Nenhuma nova severidade alta introduzida.
- Verificações obrigatórias de CI verdes.

## PR-03 - Gates de segurança de CI e aplicação de políticas

Responsável: Líder de DevOps
Revisores: Líder de Segurança

Escopo:
- Adicionar/ajustar jobs de CI para relatórios de npm audit e pip audit.
- Aplicar gate de severidade para a branch de release.

Arquivos esperados:
- .github/workflows/*
- docs/SECURITY_AUDIT_REPORT.pt-BR.md
- docs/CI_MANDATORY_CHECKS.pt-BR.md

Critérios de aceite:
- O gate de segurança bloqueia merges quando severidade alta é detectada.
- Artefatos de CI incluem resumos de scan.

## PR-04 - Estabilização de regressões após upgrades

Responsável: Líder de Backend + Líder de Frontend
Revisores: Líder de QA

Escopo:
- Corrigir regressões decorrentes dos upgrades de segurança.
- Manter as mudanças mínimas e localizadas.

Arquivos esperados:
- Somente arquivos de app afetados
- Arquivos de teste/spec para o comportamento ajustado

Critérios de aceite:
- Fluxos críticos unitários e E2E passam.
- Nenhum bloqueador sem resolução no caminho do candidato a release.

## PR-05 - Relatório de encerramento da Semana 1

Responsável: Líder de Programa
Revisores: Todos os líderes

Escopo:
- Consolidar o status final de vulnerabilidades e links de evidência.
- Registrar a decisão do gate da Semana 1.

Arquivos esperados:
- docs/SECURITY_AUDIT_REPORT.pt-BR.md
- docs/DAILY_RISK_MATRIX.pt-BR.md
- docs/EXECUTION_PLAN.pt-BR.md (atualização opcional de status)

Critérios de aceite:
- Gate de saída da Semana 1 marcado como passou/não passou com justificativa.
- Riscos abertos incluem responsável e data de mitigação.

## Ordem de Execução dos PRs

1. PR-01
2. PR-02
3. PR-03
4. PR-04
5. PR-05

## Metas Iniciais de Remediação (a partir da linha de base de 2026-05-30)

- Metas da primeira onda no frontend: `next`, `axios`, `picomatch`, `minimatch`
- Metas da primeira onda no backend: `serialize-javascript`, `lodash`, `path-to-regexp`, `multer`, `axios`
- Metas entre workspaces a coordenar: `@nestjs/*`, `prisma`, `typeorm`

Justificativa:
- O frontend tem um conjunto menor e pode validar ganhos rápidos.
- O backend concentra a maior parte do volume de severidade alta e precisa de rollout controlado.

## Protocolo de Rollback Rápido

- Mantenha cada PR independente e pequeno.
- Se qualquer PR causar regressão bloqueadora de release, reverta esse PR imediatamente.
- Reabra um PR de correção com escopo reduzido.

## Evidências Obrigatórias por PR

- Link da execução de CI
- Resumo do scan de segurança
- Resumo dos testes
- Nota de rollback

## Snapshot de Execução (2026-05-30)

- Início da linha de base: raiz 22 altas, backend 21 altas, frontend 4 altas.
- Após a onda de remediação: raiz 1 alta, backend 1 alta, frontend 1 alta.
- Bloqueador residual: aviso transitivo de `picomatch` compartilhado por dependências de ferramentas.
- Totais mais recentes: raiz 15 no total (1 alta, 13 moderadas, 1 baixa).
- Validação: build do backend e build do frontend concluídos com sucesso; testes do frontend passaram (11/11).
- Verificações de regressão do backend após o endurecimento de dependências: auth unit (12/12), auth e2e (11/11), positions e2e (4/4), todas passando.
- Endurecimento de estabilidade aplicado: `RiskGuardianService` agora limpa o intervalo de monitoramento no destroy do módulo para evitar processos e2e pendurados.
- Gate completo de testes do backend agora validado: 80 suítes unitárias passaram e 9 suítes e2e passaram.
- Atualização da auditoria de produção (`--omit=dev`): raiz 13 no total (1 alta), backend 1 no total (1 alta), frontend 3 no total (1 alta).
- Auditoria de produção pós-correção (`--omit=dev`): raiz 12 no total (0 altas), backend 0 no total (0 altas), frontend 2 no total (0 altas).
- Auditoria de escopo completo (com dev): raiz 14 no total (0 altas), backend 1 no total (0 altas), frontend 2 no total (0 altas).
- Objetivo de severidade alta da Semana 1 alcançado (high=0); achados restantes são moderados/baixos e rastreados para remediação controlada.
- Ensaio de rollback executado em worktree isolado e validado via restore + `npm ci` (rollback reproduzível sem tocar o estado da branch ativa).
- Remediação de segurança em Rust aplicada: `time` atualizado para `0.3.47` no lockfile de contracts, removendo `RUSTSEC-2026-0009` do `cargo-audit`.
- Endurecimento do workflow de CI adicionado: `cargo audit` (avisos tolerados) mais novo job `security-agents` com upload de artefato do `pip-audit`.
- Artefato de segurança dos agents gerado localmente via `pip-audit` containerizado sem vulnerabilidades conhecidas (`docs/pip-audit-report.json`).
- Gate de segurança de CI confirmado na branch padrão via workflow dedicado `Security Gate`.
- Execução de evidência: execução do GitHub Actions `26676718227` (master) com todos os jobs verdes:
	- `NPM Audit High-Severity Gate`: sucesso
	- `Cargo Audit Vulnerability Gate`: sucesso
	- `Pip Audit Agents Gate`: sucesso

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
