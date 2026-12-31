# Guia de Integração x402

Versão: 2026-05-11
Status: Ativo (integração base implementada em backend e frontend)

## Propósito

Este documento define a superfície canônica de integração x402 atualmente implementada no Stellaro.

## Superfície de Arquitetura

Backend:

- Endpoint de status: `GET /payments/x402/status`
- Endpoint de cotação: `POST /payments/x402/quote`
- Serviço: `../../03-backend/backend/src/payments/x402.service.ts`
- Controller: `../../03-backend/backend/src/payments/x402.controller.ts`

Frontend:

- Cliente de API: `../../04-frontend/frontend/src/lib/x402.ts`
- Superfície de UI: página Pix (`/pix`) com o cartão x402 Settlement Rail

## Modos de Runtime

O x402 suporta três modos via configuração de ambiente:

- `disabled`: o endpoint responde com comportamento de x402 desabilitado
- `stub`: geração determinística de cotação para validação local e em CI
- `live`: geração de cotação orientada a facilitator para entrega real de liquidação

Chave de seleção de modo:

```env
X402_MODE=disabled|stub|live
```

## Variáveis de Ambiente Obrigatórias

Definidas na configuração de runtime do backend (`../../03-backend/backend/.env`):

```env
X402_MODE=live
X402_FACILITATOR_URL=https://your-facilitator.example.com
FACILITATOR_PROVIDER_CONTRACT_ID=CXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
FACILITATOR_API_KEY=replace-with-real-key
```

Chaves opcionais de ajuste:

```env
X402_NETWORK=stellar:testnet
X402_ACCEPTED_ASSET=STLT
X402_RESOURCE=/payments/x402/settle
X402_RECIPIENT=GC5LQLM7IOEC7IDE27CXOS2SH4ZXXNN7NJS3BJOZKAFSPAC2PZ34J4XX
X402_FEE_BPS=25
X402_TTL_SECONDS=900
```

URL do backend no frontend:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## Contratos de API

### `GET /payments/x402/status`

Retorna a postura da feature e metadados de integração:

- `enabled`
- `mode`
- `network`
- `acceptedAsset`
- `resource`
- `providerContractId`
- `facilitatorUrl`
- `recipient`

### `POST /payments/x402/quote`

Payload de entrada:

```json
{
  "amount": "25.00",
  "asset": "STLT",
  "intent": "deposit",
  "memo": "stellaro:deposit"
}
```

Formato da resposta:

- `ok`
- `quote.sessionId`
- `quote.settlement.total`
- `quote.settlement.asset`
- `quote.settlement.expiresAt`
- `quote.headers["x402-payment-url"]`
- `quote.guidance`

## Subida Local

1. Valide o ambiente local:

```bash
npm run doctor:local-dev
```

1. Inicie a stack local oficial:

```bash
npm run dev:stack
```

1. Opcional: use a chain local somente quando precisar de validação local de Horizon/Soroban:

```bash
npm run doctor:local-chain
npm run dev:stack:local-chain
```

## Checklist de Validação

1. O endpoint de status retorna o modo esperado:

```bash
curl -s http://localhost:3001/payments/x402/status
```

1. O endpoint de cotação retorna payload com `sessionId`, totais de liquidação e headers x402:

```bash
curl -s -X POST http://localhost:3001/payments/x402/quote \
  -H 'Content-Type: application/json' \
  -d '{"amount":"25.00","asset":"STLT","intent":"deposit","memo":"stellaro:deposit"}'
```

1. O frontend `/pix` renderiza modo, metadados e permite geração de cotação.

## Notas e Guardrails

- Se `X402_MODE=live` mas as configurações do facilitator estiverem incompletas, o serviço cai para o modo `stub`.
- Mantenha `FACILITATOR_PROVIDER_CONTRACT_ID` explícito no modo live.
- Para endurecimento de produção, valide as chaves de ambiente obrigatórias na inicialização e falhe rápido em perfis de deploy estritos.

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
