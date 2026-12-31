# Configuração do Ambiente de Desenvolvimento

## Pré-requisitos

- Node.js LTS
- Python 3.10+
- Docker e Docker Compose

## Configuração Rápida

1. Clonar o repositório:
   `git clone https://github.com/Jistriane/Stellaro.git`
2. Entrar na raiz do monorepo:
   `cd Stellaro`
3. Instalar dependências:
   `npm install`
4. Validar o ambiente local antes do boot:
   `npm run doctor:local-dev`
5. Iniciar a stack padrão:
   `npm run dev:stack`

## Modos Locais Oficiais

- Modo diário padrão: `public-testnet`
- Modo de integração opcional: `local-chain`
- Fonte da verdade: [LOCAL_DEV_MODES.pt-BR.md](LOCAL_DEV_MODES.pt-BR.md)

Comandos úteis:

```bash
npm run doctor:local-dev
npm run dev:stack
npm run doctor:local-chain
npm run dev:stack:local-chain
```

Principais URLs locais:

- Frontend: `http://localhost:3000`
- API de backend: `http://localhost:3001`
- Swagger: `http://localhost:3001/docs`
- Grafana: `http://localhost:3003`
- Prometheus: `http://localhost:9090`

## Testes

Execute comandos cientes do workspace a partir da raiz do repositório sempre que possível:

```bash
npm test
npm run lint
npm run build
```

Para fluxos específicos de serviço, siga os guias dedicados em `docs/`, `apps/`, `agents/` e `contracts/`.

---

Versão em inglês: [DEV_ENVIRONMENT_SETUP.md](DEV_ENVIRONMENT_SETUP.md)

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
