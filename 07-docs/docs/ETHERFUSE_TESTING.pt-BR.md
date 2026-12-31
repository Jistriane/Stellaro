# Guia de Testes Etherfuse

Versão: 2026-05-11
Status: Ativo

## Escopo

Este guia cobre a superfície atual de testes do Etherfuse no Stellaro:

- Testes unitários de backend para comportamento de serviço/controlador
- Validação manual em nível de API para endpoints de status, cotação e ordem
- Verificações funcionais de frontend na UI do Etherfuse na página Pix

## Testes Automatizados

Último registro de validação (2026-05-11):

- Comando: `cd ../../03-backend/backend && npx jest src/payments/etherfuse.service.spec.ts src/payments/etherfuse.controller.spec.ts --runInBand`
- Resultado: `2 passed suites`, `9 passed tests`, `0 failed`

### Testes unitários de backend

Execute specs focadas do Etherfuse a partir do workspace do backend:

```bash
cd ../../03-backend/backend
npx jest src/payments/etherfuse.service.spec.ts src/payments/etherfuse.controller.spec.ts --runInBand
```

O que essas specs validam:

- resolução de modo (comportamento de fallback `disabled`, `stub`, `live`)
- geração de cotação nos modos stub/live
- geração de ordem nos modos stub/live
- delegação do controlador para handlers de status, cotação e ordem
- tratamento de payload inválido (`amount`, `quoteId`)

## Testes de Fumaça de API

### Verificação de status

```bash
curl -s http://localhost:3001/payments/etherfuse/status
```

Esperado:

- `enabled=true` para `stub` e `live`
- `mode=stub` quando credenciais live estão incompletas
- `mode=live` quando credenciais de API estão completas

### Verificação de cotação

```bash
curl -s -X POST http://localhost:3001/payments/etherfuse/quote \
  -H 'Content-Type: application/json' \
  -d '{"amount":"150","quoteType":"onramp"}'
```

Esperado:

- HTTP 200 com `ok=true`
- `quote.id` presente
- `quote.sourceAmount` e `quote.destinationAmount` presentes
- `quote.expiresAt` presente

### Verificação de ordem

```bash
curl -s -X POST http://localhost:3001/payments/etherfuse/order \
  -H 'Content-Type: application/json' \
  -d '{"quoteId":"<quote-id>"}'
```

Esperado:

- HTTP 200 com `ok=true`
- `order.id` presente
- `order.quoteId` corresponde à requisição
- `order.status` e `order.direction` presentes

Verificações de caminho negativo:

- Com `quoteId` ausente, o endpoint de ordem deve retornar erro de validação controlado.
- Com `ETHERFUSE_MODE=disabled`, a geração de cotação e ordem deve rejeitar com comportamento de erro controlado.

## Validação de Frontend

Verificações manuais de UI em `/pix`:

1. O badge de status do Etherfuse mostra o modo atual.
2. Os campos de metadados do Etherfuse são exibidos (`blockchain`, `quote type`, ativos de origem/destino).
3. Comportamento do botão Generate Quote:
- desabilitado quando o Etherfuse está desabilitado
- habilitado nos modos stub/live
4. O painel de cotação gerada exibe:
- id da cotação
- valores de origem/destino
- taxa de câmbio
- carimbo de expiração
5. Comportamento do botão Create Order from Quote:
- desabilitado antes da geração da cotação
- habilitado após gerar uma cotação válida
6. O painel de ordem exibe:
- id da ordem
- status da ordem
- direção da ordem
- texto de orientação

## Checklist de Release (Etherfuse)

1. Testes unitários focados passam.
2. Verificações de fumaça de status, cotação e ordem da API passam.
3. Ações de cotação e ordem na página Pix funcionam no modo alvo.
4. Segredos do modo live e padrões de conta bancária validados no ambiente alvo.
5. Evidência anexada às notas de release (comandos + saídas).

## Recomendação de CI

Adicione uma etapa focada de testes de backend do Etherfuse para evitar regressões:

```bash
cd ../../03-backend/backend && npx jest src/payments/etherfuse.service.spec.ts src/payments/etherfuse.controller.spec.ts --runInBand
```

Para ambientes de integração, inclua verificações de fumaça de API para:

- `/payments/etherfuse/status`
- `/payments/etherfuse/quote`
- `/payments/etherfuse/order`

---

Versão em inglês: [ETHERFUSE_TESTING.md](ETHERFUSE_TESTING.md)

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
