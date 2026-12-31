# Changelog — Rules consolidadas v7 (CHAINWITNESS) → v8 (STELLARO)

Data: 31/12/2026. Base do Stellaro: revisão v2 com o patch v2 aplicado. As linhas citadas referem-se ao arquivo v7 original.

## Cabeçalho e instalação (linhas 1–8)

1. Título atualizado de v7 · CHAINWITNESS para v8 · STELLARO.
2. A descrição agora diz que a revisão parte da v7 para o STELLARO e aponta para `CHANGELOG-RULES-v8.md` em vez de `CHANGELOG-RULES-v7.md`.
3. Removida a nota histórica sobre a versão corrigida da v5 para projetos Web3.
4. Instrução de instalação alterada: instalar o arquivo completo como `CLAUDE.md` na raiz do STELLARO. A divisão em `.claude/rules/*.md` continua opcional e mantém no `CLAUDE.md` o Núcleo, as regras do STELLARO e o escopo do sprint Instawards.
5. Removida a instrução de preservar as regras próprias do `CLAUDE.md` do CHAINWITNESS (orquestrador/executor, `memoria/plano.md` e skills). O texto informa que o zip da revisão v2 não tinha `CLAUDE.md` e orienta fazer backup se existir um local.

## Núcleo (L0) e regras gerais (linhas 12–214)

6. Preservados sem mudança de sentido: identidade, limites operacionais (sem segredos; não sobrescrever `.env` sem confirmação; push, merge, deploy, upgrade e transação on-chain só pela Jistriane, com entrega de comandos de uma linha; segurança defensiva), modos de operação, tabela MVP vs. Produção e prioridade de conflitos.
7. Linha 109 (AppSec): gerenciador de pacotes mantido como npm; trocado apenas o nome do projeto para STELLARO.
8. Linha 127 (Testes): adicionada uma exceção explícita para as integrações externas do sprint Stellaro (PIX, KYC, cartões e Anchor), que rodam em `stub` ou `disabled`, com aviso na interface e na documentação. Isso evita conflito com o escopo do sprint.
9. Linha 210 (DevOps): removida a referência ao `Makefile` e ao `[VERIFICAR]`; o Stellaro usa `docker-compose.yml` na raiz, com `npm run dev:stack`.
10. Removidas todas as ocorrências do nome técnico da rede pública da Stellar. `scripts/check-docs-bilingual.py` reprova qualquer Markdown do repositório que contenha essa palavra, mesmo numa proibição; manter o texto literal faria o `CLAUDE.md` derrubar o gate. O sentido das regras não mudou:
    - Linha 37 (L0): coluna da tabela → `Produção / rede pública`.
    - Linha 39 (L0): auditoria externa humana → `antes de produção`.
    - Linha 145 (Web3): duas menções → `produção`.
    - Linha 164 (Rust/Soroban): deploy → `Testnet ou em produção`.
    - Linha 185 (Frontend): rede da carteira → `Testnet vs. rede pública de produção`.
    - Linha 269 (entrega do projeto): auditoria → `antes de produção`.
11. Removidos os prefixos de numeração de linha que acompanhavam o texto da v7 recebido.

## Regras do projeto (linhas 217–269)

12. Seção renomeada para `STELLARO — regras do projeto`. Sua precedência sobre regras genéricas foi estendida à nova seção do sprint, mantendo os limites do Núcleo acima das duas.
13. Estado e stack agora apontam para a revisão v2 de 31/12/2026. Adicionados repositório `Jistriane/Stellaro.git` e caminho local `/home/jistriane/Stellaro` `[VERIFICAR]`, que substitui `/home/jistriane/CHAINWITNESS` também na parte de entrega.
14. Stack substituído pelo monorepo npm workspaces + Turborepo: backend NestJS 11 + Prisma 7.8, frontend Next.js 16 + React 19 + next-intl, mobile Expo 54 e `packages/ui`.
15. Contratos: os 14 contratos Soroban + `common-ttl` do CHAINWITNESS foram substituídos pelos 19 crates do Stellaro, Rust 1.92.0, `wasm32v1-none` e `stellar-cli 30.x`. O build é `cargo build --release --target wasm32v1-none --workspace`; removida a nota de que esse build falhava sem a CLI.
16. Registro de deploy atualizado para o deploy do Stellaro de 31/12/2026 00:48:51 BRT e para a comparação de hashes da v2 (12 de 19 iguais). Removido o veredito antigo de não fazer novo deploy.
17. Upgrade: listados os cinco contratos do Stellaro que chamam `update_current_contract_wasm`.
18. Removidos o BFF, o middleware e as rotas `/on-chain` e `/api/app/soroban/simulate` do CHAINWITNESS, que não existem no Stellaro.
19. Removidos as 8 APIs FastAPI, os pacotes antigos, `pytest` e o fluxo de testes pelo `Makefile`.
20. Scripts: o diretório passou de `scripts/ops/` para `scripts/` na raiz e `apps/frontend/scripts/`.
21. Git: removida a regra específica de `/reports/`; incluídas as regras de `.gitignore` para arquivos de ambiente e a orientação de não versionar patches na raiz.
22. Leitura inicial: `memoria/plano.md` foi substituído por `README.pt-BR.md`, `docs/START_HERE.pt-BR.md` e `docs/EXECUTION_PLAN.pt-BR.md`; a evidência final vai para `docs/INSTAWARDS_EVIDENCE.md` e seu par em português.
23. Simulação antes de assinar: registrados o RPC da Stellar Testnet e as versões reais de `@stellar/stellar-sdk` no frontend e no mobile. A assinatura deixou de citar só Freighter e passou a citar Passkey, Freighter, Ledger, Albedo e a carteira mobile.
24. LGPD: removida a regra de commitment do `evidence-anchor-v1`; incluídas validação de CPF sintético off-chain e armazenamento apenas do hash da credencial no `vc_registry`.
25. Adicionada a seção **Contratos do Stellaro**: `require_auth` de todo caller privilegiado, `amount > 0`, `extend_ttl` em todos os contratos, proteção contra replay, aritmética `checked_*` e teste de regressão para toda correção.
26. Adicionada a seção **Mobile do Stellaro**: TESTNET padrão, SecureStore com `WHEN_UNLOCKED_THIS_DEVICE_ONLY`, biometria em `getSecretSeed()`, nenhuma seed em `localStorage` no web, URL do backend pela configuração do Expo e as 7 telas bilíngues.
27. i18n: removidos os arquivos de i18n antigos, o cookie `otc_locale` e o idioma `es`. Agora são somente pt-BR e inglês, em `apps/frontend/messages/pt.json` e `en.json`, com os checks de paridade e de strings fixas e a baseline de hardcoded strings.
28. Documentação bilíngue: registrada a convenção do Stellaro (`docs/NOME.md` em inglês e `docs/NOME.pt-BR.md` em português) e o escopo real de `python3 scripts/check-docs-bilingual.py`, substituindo a menção aos 11 pares principais. Adicionada a restrição de vocabulário do check.
29. Gates obrigatórios: substituídos pelo comando de validação da v2, separado por área (documentação, contratos, backend, frontend e mobile). Removidos `check_workflow_hygiene.py`, `check_security_baseline.py`, `test:bff`, `test:middleware`, `stellar contract build` como gate e os checks opcionais de `pytest` e das rotas antigas.
30. Adicionados checks condicionais: modo `--strict` das strings fixas, `ignoreBuildErrors: false` e teste e2e do backend após mudança de migrations.
31. Baseline de lint: frontend passou de 0 erros e 47 warnings para **0 erros e 0 warnings**; adicionado mobile com **0 erros e 195 warnings**, sem permitir aumento.
32. Push: `git push origin main` trocado por `git push origin HEAD:main`, mantendo `gh auth setup-git && git add -A && git commit`.
33. Adicionado o deploy na Testnet com `STELLAR_IDENTITY` e `./deploy-testnet.sh`, o registro em `contracts/deployments/testnet-release-<UTC>/manifest.json` e `contracts/deployments/testnet-latest.json`, e a atualização do registro de contratos.

## Nova seção, governança e entregáveis

34. Adicionada a seção **Stellaro — escopo do sprint Instawards**: somente Testnet, sem fundos reais; proibição de ElizaOS com o guardrail de CI; integrações externas em stub/disabled; crédito determinístico on-chain com parâmetros e eventos; README com afirmações verificáveis; os 3 entregáveis e suas evidências em `docs/INSTAWARDS_EVIDENCE.md`; exclusão de ZK, RWA, vaults, liquid staking e DAO; parâmetros econômicos como 120% e 130% marcados `[VERIFICAR]`. Incluída a pendência da chamada atual de `loans_pool::borrow` para `zk_verifier::is_creditworthy`.
35. **Governança do sistema de rules** (linhas 273–280): mantida integralmente.
36. Criada a tradução completa em inglês, `RULES-STELLARO-v8.en.md`. A resposta do Claude Code continua em português do Brasil nas duas versões.

## Instalação

O repositório da revisão v2 não tem `CLAUDE.md`. O comando faz backup somente se o arquivo existir localmente, preserva um backup anterior com esse nome e instala a versão em português:

```bash
cd /home/jistriane/Stellaro && if [ -f CLAUDE.md ]; then cp -n CLAUDE.md CLAUDE.md.bak-v7; fi && cp ~/Downloads/RULES-STELLARO-v8.md CLAUDE.md
```
