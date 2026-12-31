# Guia de Integração Etherfuse

Versão: 2026-05-11
Status: Ativo (integração base implementada em backend e frontend)

## Propósito

Este documento define a superfície canônica de integração Etherfuse atualmente implementada no Stellaro.

## Superfície de Arquitetura

Backend:

- Endpoint de status: `GET /payments/etherfuse/status`
- Endpoint de cotação: `POST /payments/etherfuse/quote`
- Endpoint de ordem: `POST /payments/etherfuse/order`
- Serviço: `../../03-backend/backend/src/payments/etherfuse.service.ts`
- Controlador: `../../03-backend/backend/src/payments/etherfuse.controller.ts`

Frontend:

- Cliente de API: `../../04-frontend/frontend/src/lib/etherfuse.ts`
- Superfície de UI: página Pix (`/pix`) com o cartão Etherfuse FX Rail

## Modos de Runtime

O Etherfuse suporta três modos por configuração de ambiente:

- `disabled`: endpoints rejeitam chamadas de integração
- `stub`: geração determinística de cotação/ordem para validação local e na CI
- `live`: criação de cotação e ordem via API contra o Etherfuse

Chave de seleção de modo:

```env
ETHERFUSE_MODE=disabled|stub|live
```

## Variáveis de Ambiente Obrigatórias

Defina na configuração de runtime do backend (`../../03-backend/backend/.env`):

```env
ETHERFUSE_MODE=live
ETHERFUSE_API_BASE_URL=https://api.sand.etherfuse.com
ETHERFUSE_API_KEY=replace-with-real-key
ETHERFUSE_CUSTOMER_ID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
```

Para criação de ordem em modo live, inclua padrões de conta bancária (ou passe no momento da requisição):

```env
ETHERFUSE_BANK_ACCOUNT_ID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
ETHERFUSE_WALLET_ADDRESS=GXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

Padrões opcionais de cotação:

```env
ETHERFUSE_BLOCKCHAIN=stellar
ETHERFUSE_DEFAULT_QUOTE_TYPE=onramp
ETHERFUSE_SOURCE_ASSET=MXN
ETHERFUSE_TARGET_ASSET=USDC:GA5ZSEJYB37JRC5AVCIA5MOP4RHTM335X2KGX3IHOJAPP5RE34K4KZVN
```

Ajuste opcional do stub:

```env
ETHERFUSE_STUB_EXCHANGE_RATE=0.19
ETHERFUSE_STUB_FEE_BPS=35
```

URL do backend no frontend:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## Contratos de API

### `GET /payments/etherfuse/status`

Retorna a postura do recurso e metadados da integração:

- `enabled`
- `mode`
- `apiBaseUrl`
- `blockchain`
- `defaultQuoteType`
- `defaultSourceAsset`
- `defaultTargetAsset`
- `customerIdConfigured`
- `walletAddressConfigured`
- `apiKeyConfigured`

### `POST /payments/etherfuse/quote`

Payload de entrada:

```json
{
  "amount": "150",
  "quoteType": "onramp",
  "sourceAsset": "MXN",
  "targetAsset": "USDC:GA5ZSEJYB37JRC5AVCIA5MOP4RHTM335X2KGX3IHOJAPP5RE34K4KZVN"
}
```

Formato da resposta:

- `ok`
- `quote.id`
- `quote.mode`
- `quote.quoteType`
- `quote.sourceAmount`
- `quote.destinationAmount`
- `quote.exchangeRate`
- `quote.expiresAt`
- `quote.guidance`

### `POST /payments/etherfuse/order`

Payload de entrada:

```json
{
  "quoteId": "<quote-id>",
  "bankAccountId": "<optional-uuid>",
  "walletAddress": "<optional-public-key>",
  "memo": "stellaro:deposit:order"
}
```

Formato da resposta:

- `ok`
- `order.id`
- `order.mode`
- `order.quoteId`
- `order.status`
- `order.direction`
- `order.guidance`

## Subida Local

1. Validar o ambiente local:

```bash
npm run doctor:local-dev
```

1. Iniciar a stack local oficial:

```bash
npm run dev:stack
```

1. Opcional: usar a chain local somente quando precisar de validação local de Horizon/Soroban:

```bash
npm run doctor:local-chain
npm run dev:stack:local-chain
```

## Checklist de Validação

1. O endpoint de status retorna o modo esperado:

```bash
curl -s http://localhost:3001/payments/etherfuse/status
```

1. O endpoint de cotação retorna um payload de cotação válido:

```bash
curl -s -X POST http://localhost:3001/payments/etherfuse/quote \
  -H 'Content-Type: application/json' \
  -d '{"amount":"150","quoteType":"onramp"}'
```

1. O endpoint de ordem cria uma ordem stub/live a partir do quoteId:

```bash
curl -s -X POST http://localhost:3001/payments/etherfuse/order \
  -H 'Content-Type: application/json' \
  -d '{"quoteId":"<quote-id>"}'
```

1. O `/pix` do frontend exibe o modo, a geração de cotação e as ações de criação de ordem.

## Notas e Proteções

- A autenticação do Etherfuse usa `Authorization: <api-key>` sem prefixo Bearer.
- No modo `live`, a criação de ordem exige um id de conta bancária no payload ou em `ETHERFUSE_BANK_ACCOUNT_ID`.
- Se `ETHERFUSE_MODE=live` mas as credenciais da API estiverem incompletas, o serviço recai para comportamento desabilitado seguro.
- Mantenha URLs base de API de sandbox e produção explícitas por perfil de ambiente.

---

Versão em inglês: [ETHERFUSE_INTEGRATION.md](ETHERFUSE_INTEGRATION.md)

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
