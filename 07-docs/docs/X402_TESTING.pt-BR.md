# Guia de Testes x402

Versão: 2026-05-11
Status: Ativo

## Escopo

Este guia cobre a superfície atual de testes x402 no Stellaro:

- Testes unitários de backend para comportamento de serviço/controller
- Validação manual em nível de API para os endpoints de status e cotação
- Verificações funcionais de frontend na UI x402 da página Pix

## Testes Automatizados

Snapshot de validação mais recente (2026-05-11):

- Comando: `cd ../../03-backend/backend && npm test -- src/payments/x402.service.spec.ts src/payments/x402.controller.spec.ts`
- Resultado: `2 suítes passaram`, `7 testes passaram`, `0 falharam`

### Testes unitários de backend

Execute os specs focados de x402 a partir do workspace do backend:

```bash
cd ../../03-backend/backend
npm test -- src/payments/x402.service.spec.ts src/payments/x402.controller.spec.ts
```

O que estes specs validam:

- resolução de modo (comportamento de fallback de `disabled`, `stub`, `live`)
- estrutura de geração de cotação e campos determinísticos
- delegação do controller e tratamento de requisições
- formato do contrato do endpoint de status

## Testes de Fumaça de API

### Verificação de status

```bash
curl -s http://localhost:3001/payments/x402/status
```

Esperado:

- `enabled=true` para `stub` e `live`
- `mode=stub` quando as credenciais live estão incompletas
- `mode=live` quando as credenciais do facilitator estão completas

### Verificação de cotação

```bash
curl -s -X POST http://localhost:3001/payments/x402/quote \
  -H 'Content-Type: application/json' \
  -d '{"amount":"25.00","asset":"STLT","intent":"deposit","memo":"stellaro:deposit"}'
```

Esperado:

- HTTP 200 com `ok=true`
- `quote.sessionId` presente
- `quote.headers["x402-payment-url"]` presente
- `quote.settlement.expiresAt` presente

Verificação de caminho negativo:

- Com `X402_MODE=disabled`, o endpoint de cotação deve rejeitar a geração de cotação com comportamento de erro controlado.

## Validação de Frontend

Verificações manuais de UI em `/pix`:

1. O selo de status x402 mostra o modo atual
2. Os campos de metadados x402 renderizam (`network`, `asset`, `resource`, `provider`, `facilitator`)
3. Comportamento do botão Generate Quote:
- desabilitado quando o x402 está desabilitado
- habilitado nos modos stub/live
4. O painel de cotação gerada renderiza:
- id da cotação
- total e ativo
- timestamp de expiração
- URL de pagamento e memo

## Checklist de Release (x402)

1. Testes unitários focados passam.
2. Verificações de fumaça de status e cotação da API passam.
3. A geração de cotação na página Pix funciona no modo alvo atual.
4. Segredos do modo live validados no ambiente alvo.
5. Evidência anexada às notas de release (comandos + saídas).

## Recomendação de CI

Adicione um estágio focado de testes de backend x402 para evitar regressões:

```bash
cd ../../03-backend/backend && npm test -- src/payments/x402.service.spec.ts src/payments/x402.controller.spec.ts
```

Para ambientes de integração, inclua um passo de fumaça de API contra `/payments/x402/status` e `/payments/x402/quote`.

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
