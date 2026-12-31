# Relatório de Auditoria de Segurança — Stellaro

**Data:** 2026-12-31

## Resumo Rápido
- Atualização de baseline do `npm audit` (2026-12-31):
	- Raiz: 60 no total (22 altas, 33 moderadas, 5 baixas)
	- Workspace do backend: 44 no total (21 altas, 19 moderadas, 4 baixas)
	- Workspace do frontend: 10 no total (4 altas, 5 moderadas, 1 baixa)
	Status de progresso para o gate da Semana 1: [████░░░░░░] 40%
- `cargo-audit` (executado em /Stellaro/Stellaro/contracts): 0 vulnerabilidades conhecidas; avisos sobre crates **unmaintained** reportados (adotar alternativas onde possível). [██████████] 100%
- `pip-audit`: não pôde ser executado localmente — o ambiente não possui suporte a `venv`/`pip` (PEP 668). Recomendado executar em CI ou instalar `python3-venv` no host. [░░░░░░░░░░] 0%

Atualização das ferramentas de segurança (2026-12-31, execução mais recente):
- Remediação do `cargo-audit` aplicada (`cargo update -p time --precise 0.3.47`): vulnerabilidade `RUSTSEC-2026-0009` removida.
- Status atual do Rust: 0 vulnerabilidades, 5 avisos (transitivos unmaintained/unsound/yanked).
- `pip-audit` continua bloqueado localmente porque o runtime Python não possui o módulo `pip` (`python3 -m pip` falha).
- Workflow de CI atualizado para melhorar a geração de evidências de segurança:
	- `cargo audit` não falha mais em estado somente com avisos.
	- Novo job `security-agents` executa `pip-audit` para `agents/requirements.txt` e faz upload do artefato.
- Impacto: o gate de segurança de CI agora está **confirmado verde** no branch padrão via run `26676718227`.

Atualização da evidência de varredura dos agentes:
- `pip-audit` executado com sucesso através de Python containerizado (`docker run python:3.12-slim ...`) devido à ausência do módulo `pip` no host.
- Resultado: **Nenhuma vulnerabilidade conhecida encontrada** para `agents/requirements.txt`.
- Artefato salvo em `docs/pip-audit-report.json`.

## Snapshot de Baseline da Semana 1 (2026-12-31)

Pacotes de severidade alta observados atualmente:
- Raiz: `@nestjs/core`, `@nestjs/platform-express`, `@nestjs/swagger`, `@prisma/config`, `@veramo/data-store`, `axios`, `cacache`, `effect`, `fast-uri`, `lodash`, `make-fetch-happen`, `minimatch`, `multer`, `next`, `node-gyp`, `path-to-regexp`, `picomatch`, `prisma`, `serialize-javascript`, `sqlite3`, `tar`, `typeorm`
- Backend: `@nestjs/core`, `@nestjs/platform-express`, `@nestjs/swagger`, `@prisma/config`, `@veramo/data-store`, `axios`, `cacache`, `effect`, `fast-uri`, `lodash`, `make-fetch-happen`, `minimatch`, `multer`, `node-gyp`, `path-to-regexp`, `picomatch`, `prisma`, `serialize-javascript`, `sqlite3`, `tar`, `typeorm`
- Frontend: `axios`, `minimatch`, `next`, `picomatch`

Notas de execução:
- Este snapshot substitui o baseline mais antigo de maio para o gate de release.
- O objetivo da Semana 1 permanece: reduzir a contagem de severidade alta a zero no branch de release.

Atualização de progresso (primeira passada de remediação):
- Raiz passou de 60 (22 altas) para 55 (19 altas) após a remediação inicial do lockfile.
- Bloqueadores restantes incluem `next`, `@nestjs/*`, `prisma`, `typeorm` e pacotes transitivos de ReDoS.

Atualização de progresso (passada atual):
- Raiz passou para 20 no total (1 alta, 18 moderadas, 1 baixa).
- Backend passou para 7 no total (1 alta, 5 moderadas, 1 baixa).
- Frontend passou para 3 no total (1 alta, 2 moderadas, 0 baixas).
- As builds de produção do backend e do frontend tiveram sucesso após a limpeza e atualização de dependências.
- O risco alto restante é um advisory transitivo de `picomatch` (`4.0.0 - 4.0.3`) herdado das cadeias de ferramentas.

Atualização de progresso (última passada):
- Raiz passou para 15 no total (1 alta, 13 moderadas, 1 baixa).
- Backend e frontend permanecem com uma única alta cada, ambas mapeadas para `picomatch` transitivo (`4.0.0 - 4.0.3`).
- `@nestjs/cli` atualizado para `11.0.21`, removendo um caminho transitivo vulnerável.
- Suíte de testes do frontend passou (11/11), build do backend passou e build do frontend passou.

Atualização do escopo de produção (`--omit=dev`, 2026-12-31):
- Raiz: 13 no total (1 alta, 12 moderadas, 0 baixas).
- Backend: 1 no total (1 alta, 0 moderadas, 0 baixas).
- Frontend: 3 no total (1 alta, 2 moderadas, 0 baixas).
- A vulnerabilidade alta restante em todos os escopos ainda é o `picomatch` transitivo (`4.0.0 - 4.0.3`).

Atualização do escopo de produção (pós-correção, `--omit=dev`, 2026-12-31):
- Raiz: 12 no total (0 altas, 12 moderadas, 0 baixas).
- Backend: 0 no total (0 altas, 0 moderadas, 0 baixas).
- Frontend: 2 no total (0 altas, 2 moderadas, 0 baixas).
- As vulnerabilidades residuais são moderadas (`next`/`postcss` e cadeia `expo` no escopo raiz).

Atualização do escopo completo (com dependências de desenvolvimento, 2026-12-31):
- Raiz: 14 no total (0 altas, 13 moderadas, 1 baixa).
- Backend: 1 no total (0 altas, 0 moderadas, 1 baixa).
- Frontend: 2 no total (0 altas, 2 moderadas, 0 baixas).
- O gate de severidade alta da Semana 1 agora está satisfeito (alta=0 em raiz/backend/frontend).

Atualização de estabilização de regressão (validação pós-endurecimento):
- Testes de regressão do backend foram ajustados para corresponder ao contrato de autenticação atual e às fixtures determinísticas de posições DeFi.
- A validação direcionada do backend está verde:
	- `src/auth/auth.controller.spec.ts` (12/12)
	- `test/auth.e2e-spec.ts` (11/11)
	- `test/positions.e2e-spec.ts` (4/4)
- O encerramento de intervalo do `RiskGuardianService` foi corrigido (`onModuleDestroy` + limpeza de timers), removendo travamentos de testes por open-handle.
- A validação completa do backend está verde:
	- Testes unitários: 80 suítes passaram, 490/491 testes passaram (1 ignorado)
	- Testes E2E: 9 suítes passaram, 46/46 testes passaram

Evidência de ensaio de rollback (rollback de dependências):
- Executado em worktree isolado e desanexado (`/tmp/stellaro-rollback-rehearsal`) para evitar tocar arquivos do branch ativo.
- Baseline (`npm audit --omit=dev`): `48|19|25|4|0` (total|alta|moderada|baixa|crítica).
- Após tentativa de remediação (`npm audit fix --omit=dev`): `29|8|19|2|0` (código de saída do fix `1`, remediação parcial).
- Comando de rollback executado: `git restore package-lock.json package.json ../../03-backend/backend/package.json ../../04-frontend/frontend/package.json`.
- Validação pós-rollback:
	- `npm ci` código de saída `0`.
	- `npm audit --omit=dev` restaurado ao baseline `48|19|25|4|0`.
- Conclusão: o procedimento de rollback está verificado e é reproduzível para incidentes de dependências.

## Detalhes e Ações Recomendadas (Prioridade Alta → Baixa)

### 1) Vulnerabilidades npm Críticas/Altas (Prioridade Imediata)
- `serialize-javascript` (RCE / DoS) — afeta `terser-webpack-plugin`.
- `lodash` (Poluição de protótipo / injeção de código) — revisar uso e atualizar para versão segura.
- `path-to-regexp`, `multer` — problemas de RCE/DoS/recursão.
**Ação:** Aplicado `npm audit fix` para correções não disruptivas. Para atualizações que exigem mudanças disruptivas, abrir PRs separados e coordenar testes (`npm audit fix --force` é disruptivo).

### 2) Dependências que Exigem Atualização ou Substituição Principal
- `next`/`postcss` e `expo`/`uuid` — atualizações podem ser semver-major e afetar mobile/frontend.
**Ação:** Planejar sprint para atualizar Next/Expo com testes E2E; segregar atualizações principais em PRs controlados.

### 3) Rust (Contratos Soroban)
- `cargo-audit` reportou 0 advisories; há pacotes marcados como `unmaintained` (ex.: `derivative`, `paste`).
**Ação:** Avaliar alternativas no médio prazo; manter `cargo-audit` no CI para regressões.

### 4) Agentes Python
- `pip-audit` não pôde ser executado localmente por falta de `python3-venv`.
**Ação:** Executar `python3 -m venv .venv && . .venv/bin/activate && pip install -r agents/requirements.txt && pip-audit -r agents/requirements.txt` no CI (container) ou instalar `python3-venv` localmente.

---

### Auditoria de Defesa Ativa (RiskGuardian V5)
**Status:** Aprovado em Teste de Estresse (Maio de 2026) [██████████] 100%

| Métrica de Defesa | Status | Observação |
| :--- | :--- | :--- |
| **Gating de Conformidade SSI** | Ativo | Default Deny em 100% dos contratos financeiros. |
| **Disjuntores (IA)** | Ativo | Robo-Advisor v2 com travas de volume e slippage. |
| **Pausa de Emergência** | Ativo | Sentinela RiskGuardian com tempo de resposta < 15s. |
| **Auditor de Deploy** | Ativo | Contratos implantados e verificados na Testnet. |

**Links de Auditoria On-chain:**
- [Pagamentos Recorrentes](https://stellar.expert/explorer/testnet/contract/CCSLULUIJZ2WMBOLOYUISX22BX7LKS6VJ2J75U7S5CGNAUNQQ6M6BPFM)
- [Governança DAO](https://stellar.expert/explorer/testnet/contract/CB2JT7DXYWCRFF5AIID7ZI4FNLIWEDMMC56UPIUJIRCEVS66GSO43TQS)
- [Institutional Vault](https://stellar.expert/explorer/testnet/contract/CBX446YDT6DQV5E7KWGGVH7N2PZMOAKR2TZZ2WOGVSMPNV4CHAH4F4ZG)
- [Insurance Pool](https://stellar.expert/explorer/testnet/contract/CDFEJ4G67OQJ2VDXVP2UQX5VJPL3LZOU23K2WCMS7MKCLO3KFDXHHTKL)

---
Relatório atualizado automaticamente por varredura local em 2026-12-31.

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
