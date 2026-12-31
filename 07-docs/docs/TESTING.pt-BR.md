# Guia de Testes

## Escopo

Os testes do Stellaro incluem verificações de confiabilidade de aplicação, contratos e integração.

## Níveis de Teste

- Testes unitários: lógica de serviços e contratos
- Testes de integração: fronteiras de módulos e persistência
- Testes E2E: fluxos críticos para o usuário
- Testes de fumaça (smoke): verificação de ambiente e implantação

## Gates Mínimos de Qualidade

- Todos os fluxos críticos passam no CI
- Nenhuma falha de alta severidade não resolvida
- Verificações de regressão para auth, pagamentos e governança

## Comandos Recomendados

- `npm test`
- `npm run test:e2e`
- `npm run test:smoke`
- Comandos de teste específicos de contrato em `contracts/`

## Cobertura x402

O x402 possui um conjunto dedicado de documentação de integração e testes:

- Guia de integração: `docs/X402_INTEGRATION.md`
- Guia de testes: `docs/X402_TESTING.md`

Specs focados do backend:

- `cd ../../03-backend/backend && npm test -- src/payments/x402.service.spec.ts src/payments/x402.controller.spec.ts`

Verificações obrigatórias de release para x402:

- O endpoint de status retorna o modo esperado para o ambiente alvo.
- O endpoint de cotação retorna payload de liquidação e cabeçalhos x402 válidos.
- A UI de Pix renderiza a postura x402 e o fluxo de geração de cotação.

## Cobertura Etherfuse

A Etherfuse possui um conjunto dedicado de documentação de integração e testes:

- Guia de integração: `docs/ETHERFUSE_INTEGRATION.md`
- Guia de testes: `docs/ETHERFUSE_TESTING.md`

Specs focados do backend:

- `cd ../../03-backend/backend && npx jest src/payments/etherfuse.service.spec.ts src/payments/etherfuse.controller.spec.ts --runInBand`

Verificações obrigatórias de release para Etherfuse:

- O endpoint de status retorna o modo esperado para o ambiente alvo.
- O endpoint de cotação retorna payload de conversão válido.
- O endpoint de ordem cria payload de ordem válido a partir do quote id.
- A UI de Pix renderiza a postura Etherfuse, a geração de cotação e o fluxo de criação de ordem.

## Evidências

Todos os candidatos a release devem gerar artefatos de evidência de testes para trilhas de auditoria.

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
