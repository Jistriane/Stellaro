# Guia de Configuração do Reflector

## Visão Geral

Os serviços Reflector sincronizam e expõem os dados de chain e operacionais necessários para os componentes do Stellaro.

## Requisitos de Configuração

- Configuração válida de endpoint de rede
- Acesso às credenciais/secrets necessários
- Caminho de armazenamento para snapshots e estado de checkpoint

## Configuração

Defina:
- endpoints de rede e do provedor
- intervalos de polling e limites de timeout
- comportamento de retry e limites de backoff
- canais de saída para serviços downstream

## Procedimento de Inicialização

1. Carregar o perfil de environment.
2. Validar a conectividade dos endpoints.
3. Iniciar o processo do reflector.
4. Confirmar a conclusão da sincronização inicial.

## Observabilidade

Monitore:
- atraso de sincronização (sync lag)
- erros de ingestão
- throughput de processamento
- consistência de checkpoint

## Tratamento de Falhas

- Repetir falhas transitórias com tentativas limitadas.
- Escalar falhas persistentes pelo canal de alertas.
- Preservar o último checkpoint válido para recuperação segura.

## Interface de Oráculo de Colateral do LoansPool

O contrato determinístico `loans_pool` mantém `borrow(borrower, amount, collateral_value)` para simulações em Testnet. Em produção, `collateral_value` não pode ser auto-declarado pelo tomador.

Interface de leitura preparada via Reflector (adaptador de oráculo / backend):

- Ler o feed de preços do Reflector para o ativo de colateral (`REFLECTOR_URL`, `REFLECTOR_MODE=stub` para local/Testnet sem APIs pagas).
- Normalizar os decimais do preço do oráculo e calcular `collateral_value = collateral_amount * price / 10^decimals` off-chain antes de montar a invocação Soroban.
- Rejeitar qualquer requisição de empréstimo em produção cujo valor de colateral tenha sido fornecido pelo cliente em vez de resolvido pelo oráculo.
- Alvo de integração on-chain: adicionar o endereço do contrato do oráculo ao storage do `loans_pool` e ler `get_price(asset)` do Reflector antes de aplicar `ltv_bps`.
- O caminho stub determinístico retorna preços fixos para XLM, USDC, USDT, BRL, BTC, ETH e STLT, sem dependência de rede externa.

---

English version: [REFLECTOR_SETUP.md](REFLECTOR_SETUP.md)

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
