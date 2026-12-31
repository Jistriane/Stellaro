# Índice de Documentação

Site oficial: [stellaro.com.br](https://www.stellaro.com.br/)

> Política de rede: o Stellaro v1 opera exclusivamente na **Stellar Testnet** (`Test SDF Network ; September 2015`); todas as operações ativas são exclusivamente em Testnet.

## Documentos Centrais

- [START_HERE.pt-BR.md](START_HERE.pt-BR.md)
- [DEV_ENVIRONMENT_SETUP.pt-BR.md](DEV_ENVIRONMENT_SETUP.pt-BR.md)
- [LOCAL_DEV_MODES.pt-BR.md](LOCAL_DEV_MODES.pt-BR.md)
- [TROUBLESHOOTING_GUIDE.pt-BR.md](TROUBLESHOOTING_GUIDE.pt-BR.md)

## Arquitetura e Design

- [ADRs.pt-BR.md](ADRs.pt-BR.md)
- [API_SDK_SPEC.pt-BR.md](API_SDK_SPEC.pt-BR.md)
- [BACKEND_INTEGRATION_POINTS.pt-BR.md](BACKEND_INTEGRATION_POINTS.pt-BR.md)
- [X402_INTEGRATION.pt-BR.md](X402_INTEGRATION.pt-BR.md)
- [ETHERFUSE_INTEGRATION.pt-BR.md](ETHERFUSE_INTEGRATION.pt-BR.md)
- [STELLARO ARQUITETURA T%C3%89CNICA COMPLETA.pt-BR.md](STELLARO%20ARQUITETURA%20T%C3%89CNICA%20COMPLETA.pt-BR.md)

## Testes e Qualidade

- [TESTING.pt-BR.md](TESTING.pt-BR.md)
- [TESTING_STRATEGY_EXAMPLES.pt-BR.md](TESTING_STRATEGY_EXAMPLES.pt-BR.md)
- [E2E_TESTING.pt-BR.md](E2E_TESTING.pt-BR.md)
- [TESTING_SUMMARY.pt-BR.md](TESTING_SUMMARY.pt-BR.md)
- [TEST_COVERAGE_REPORT.pt-BR.md](TEST_COVERAGE_REPORT.pt-BR.md)
- [X402_TESTING.pt-BR.md](X402_TESTING.pt-BR.md)
- [ETHERFUSE_TESTING.pt-BR.md](ETHERFUSE_TESTING.pt-BR.md)

## Deploy e Operações

- [SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md](SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md)
- [INSTAWARDS_EVIDENCE.pt-BR.md](INSTAWARDS_EVIDENCE.pt-BR.md) — pacote de evidências Testnet e links do Stellar Expert
- [CONTRACT_DEPLOYMENT_GUIDE.pt-BR.md](CONTRACT_DEPLOYMENT_GUIDE.pt-BR.md)
- [QUICK_DEPLOY_GUIDE.pt-BR.md](QUICK_DEPLOY_GUIDE.pt-BR.md)
- [KUBERNETES_DEPLOY.pt-BR.md](KUBERNETES_DEPLOY.pt-BR.md)
- [POST_LAUNCH_OPERATIONS.pt-BR.md](POST_LAUNCH_OPERATIONS.pt-BR.md)
- [EXECUTION_PLAN.pt-BR.md](EXECUTION_PLAN.pt-BR.md)
- [WEEKLY_PRIORITY_CHECKLIST.pt-BR.md](WEEKLY_PRIORITY_CHECKLIST.pt-BR.md)
- [DAILY_ACCEPTANCE_CRITERIA.pt-BR.md](DAILY_ACCEPTANCE_CRITERIA.pt-BR.md)
- [WEEK1_PR_PLAN.pt-BR.md](WEEK1_PR_PLAN.pt-BR.md)
- [WEEK2_STAGING_FINANCIAL_GATE.pt-BR.md](WEEK2_STAGING_FINANCIAL_GATE.pt-BR.md)
- [CI_MANDATORY_CHECKS.pt-BR.md](CI_MANDATORY_CHECKS.pt-BR.md)
- [DAILY_RISK_MATRIX.pt-BR.md](DAILY_RISK_MATRIX.pt-BR.md)

## Operação de Desenvolvimento Local

- [LOCAL_DEV_MODES.pt-BR.md](LOCAL_DEV_MODES.pt-BR.md)
- [DEV_ENVIRONMENT_SETUP.pt-BR.md](DEV_ENVIRONMENT_SETUP.pt-BR.md)
- [TROUBLESHOOTING_GUIDE.pt-BR.md](TROUBLESHOOTING_GUIDE.pt-BR.md)

Fluxo local oficial:

- `npm run doctor:local-dev` antes de subir o ambiente
- `npm run dev:stack` para desenvolvimento diário
- `npm run dev:stack:local-chain` apenas quando validação local de Horizon/Soroban for necessária

## Performance e Monitoramento

- [PERFORMANCE_GUIDE.pt-BR.md](PERFORMANCE_GUIDE.pt-BR.md)
- [PERFORMANCE_ANALYSIS_REPORT.pt-BR.md](PERFORMANCE_ANALYSIS_REPORT.pt-BR.md)
- [REFLECTOR_SETUP.pt-BR.md](REFLECTOR_SETUP.pt-BR.md)
- [SECURITY_AUDIT_REPORT.pt-BR.md](SECURITY_AUDIT_REPORT.pt-BR.md)
- [SECURITY_UPGRADE_SPRINT_MAY_2026.pt-BR.md](SECURITY_UPGRADE_SPRINT_MAY_2026.pt-BR.md)
- [ANALYSIS_SUMMARY_FINAL.pt-BR.md](ANALYSIS_SUMMARY_FINAL.pt-BR.md)

## Documentação de Contratos e Chain

- [CONTRACT_DEPLOYMENT_GUIDE.pt-BR.md](CONTRACT_DEPLOYMENT_GUIDE.pt-BR.md)
- [SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md](SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md)
- [SMART_CONTRACT_API_REFERENCE.pt-BR.md](SMART_CONTRACT_API_REFERENCE.pt-BR.md)
- Fonte única versionada da Testnet: [contracts/deployments/testnet-latest.json](../../02-smart-contracts/contracts/deployments/testnet-latest.json)

## Política Bilíngue

Todo documento ativo em `docs/` possui par completo inglês/português (`.md` + `.pt-BR.md`). O script `scripts/check-docs-bilingual.py` valida paridade de arquivos, ausência de placeholders e paridade estrutural (cabeçalhos e links relativos).

## Observações

Este índice é o catálogo canônico em inglês da documentação do projeto.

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
