# Pontos de Integração do Backend

Versão: 2026-04-15
Status: Alinhado ao código do backend NestJS atual

Este documento mapeia os pontos reais de integração backend-Soroban atualmente implementados em apps/backend.

## 1) Serviços centrais de integração

### ChainService

Arquivo:
- ../../03-backend/backend/src/chain/chain.service.ts

Finalidade:
- Provedor central de configuração de rede.
- Auxiliares de simulação de chamadas a contratos.
- Auxiliar de submissão de transações assinadas.

Métodos principais:
- getConfig()
- simulateContractCall(...): stub leve (auxiliar de desenvolvimento sempre-ok)
- simulateContractCallReal(...): usa o caminho prepareTransaction do Soroban RPC
- submitTxReal(...): assina e envia tx usando WALLET_SECRET_DEV

Variáveis de ambiente usadas:
- STELLAR_NETWORK
- SOROBAN_RPC_URL
- HORIZON_URL
- SOROBAN_NETWORK_PASSPHRASE
- WALLET_SECRET_DEV


### SorobanService

Arquivo:
- ../../03-backend/backend/src/chain/soroban.service.ts

Finalidade:
- Leitura de eventos via JSON-RPC.
- Invocação genérica de view em contratos.
- Leitura dos parâmetros do LoansPool com fallback.
- Leitura do suprimento da Stablecoin.
- Fluxo de escrita set_mint_enabled.

Métodos principais:
- getEvents(contractId, startLedger?, endLedger?, paginationToken?)
- invokeContract(contractId, method, args?)
- getLoansPoolParams(contractId)
- getStablecoinSupply(contractId)
- setMintingEnabled(contractId, enabled, signerSecret)

Comportamento em tempo de execução:
- Se SOROBAN_RPC_URL estiver ausente, o serviço entra em modo degradado e evita chamadas RPC.

Nota importante de implementação:
- invokeContract atualmente assume a passphrase da rede Testnet no TransactionBuilder.
- O Stellaro v1 opera exclusivamente na Stellar Testnet (`Test SDF Network ; September 2015`); todas as operações ativas são exclusivamente em Testnet.


### ZkService

Arquivo:
- ../../03-backend/backend/src/zk/zk.service.ts

Finalidade:
- Simulação de verificação de prova ZK contra o contrato ZK Verifier.
- Simulação de consulta de score.
- Rate limit simples baseado em nonce via Redis.

Métodos principais:
- verify(dto)
- getScore(userAddress)

Métodos de contrato esperados:
- verify_proof(user, proof, public_inputs, nonce)
- get_score(user)

Variáveis de ambiente usadas:
- SOROBAN_RPC_URL
- STELLAR_NETWORK
- ZK_VERIFIER_CONTRACT_ID


## 2) Serviços de negócio que usam a integração com a chain

### ActionsService

Arquivo:
- ../../03-backend/backend/src/actions/actions.service.ts

Finalidade:
- Ações de negócio de alto nível e adaptadores.

Status atual por ação:
- swap: majoritariamente comportamento de placeholder/fallback, sem caminho final de execução no contrato
- partialLiquidation: valida a configuração e retorna um caminho de sucesso placeholder
- autoHedge: calcula e retorna estimativas
- stableMigration: fluxo estruturado como scaffold
- stablecoinMintGuarded/stablecoinBurn: implementados por meio dos auxiliares de simulação/submissão do ChainService

Dependências de ambiente usadas neste serviço:
- PORTFOLIO_CONTRACT_ID
- LOANS_POOL_CONTRACT_ID
- STABLECOIN_CONTRACT_ID

Endpoints do controller:
- POST /actions/stablecoin/mint
- POST /actions/stablecoin/burn


### BlendPositionsService

Arquivo:
- ../../03-backend/backend/src/defi/blend/positions.service.ts

Finalidade:
- Compõe saldos de conta a partir de Horizon + preços + parâmetros do LoansPool.

Pontos de integração:
- HorizonService para saldos de conta
- SorobanService.getLoansPoolParams para enriquecimento de APY/metadados do pool
- Cache em Redis

Dependências de ambiente:
- LOANS_POOL_CONTRACT_ID
- LOANSPOOL_INTEREST_BPS (fallback)
- BACKEND_PUBLIC_URL ou BACKEND_URL para endpoint de oráculo


### BlendPositionsController

Arquivo:
- ../../03-backend/backend/src/defi/blend/positions.controller.ts

Endpoints:
- GET /defi/blend/positions/status
- GET /defi/blend/positions/:address

Comportamento:
- Expõe uma visão geral leve de prontidão do Blend para operações de DEX.
- Delega consultas de posição ao vivo ao `BlendPositionsService` com validação de endereço Stellar e enriquecimento de conta em cache.


### ReserveManagerService

Arquivo:
- ../../03-backend/backend/src/compliance/reserve-manager.service.ts

Finalidade:
- Verificações de reserva/colateralização e controles de emergência.

Pontos de integração:
- SorobanService.getStablecoinSupply
- SorobanService.setMintingEnabled para o fluxo de congelar/descongelar
- Leituras de conta de reservas no Horizon
- Avaliação baseada em oráculo

Dependências de ambiente:
- STABLECOIN_CONTRACT_ID
- STELLAR_HORIZON
- RESERVE_ACCOUNT
- STELLAR_SECRET_KEY
- RESERVES_PUBLISH_DISABLED


## 3) Pontos de entrada de integração HTTP

### ChainController

Arquivo:
- ../../03-backend/backend/src/chain/chain.controller.ts

Endpoint:
- GET /chain/health

Comportamento:
- Relata a configuração da chain e verifica a disponibilidade real de simulação.


### HealthController

Arquivo:
- ../../03-backend/backend/src/health/health.controller.ts

Endpoints:
- GET /health
- GET /health/integrations/financial

Comportamento:
- Retorna a vivacidade básica do serviço em `/health`.
- Retorna a prontidão dos trilhos de pagamento em `/health/integrations/financial` com verificações explícitas para PIX, x402 e modos/credenciais do Etherfuse.
- Suporta modo de validação estrita via `FINANCIAL_INTEGRATIONS_REQUIRE_LIVE=true` para falhar a prontidão quando qualquer trilho não estiver no modo `live`.


### ActionsController

Arquivo:
- ../../03-backend/backend/src/actions/actions.controller.ts

Endpoints:
- POST /actions/stablecoin/mint
- POST /actions/stablecoin/burn
- POST /actions/stablecoin/transfer

Comportamento:
- Valida o corpo da requisição.
- Delega ao ActionsService.


### PaymentsController

Arquivo:
- ../../03-backend/backend/src/payments/payments.controller.ts

Endpoints:
- POST /payments/pix/send (stub)
- POST /payments/card/charge (stub)
- POST /payments/stablecoin/transfer

Comportamento:
- Mantém provedores PIX/Cartão como stubs protegidos por compliance.
- Delega transferências de liquidação STLT ao ActionsService.stablecoinTransfer.


### X402Controller

Arquivos:
- ../../03-backend/backend/src/payments/x402.controller.ts
- ../../03-backend/backend/src/payments/x402.service.ts

Endpoints:
- GET /payments/x402/status
- POST /payments/x402/quote

Comportamento:
- Expõe a postura da integração x402 (`disabled`, `stub`, `live`) e metadados de execução.
- Cria payloads de cotação orientados a facilitador com campos determinísticos do envelope de liquidação.
- Recorre ao modo `stub` quando `live` é solicitado, mas a configuração do facilitador está incompleta.

Chaves de ambiente usadas por esta integração:
- X402_MODE
- X402_FACILITATOR_URL
- FACILITATOR_PROVIDER_CONTRACT_ID
- FACILITATOR_API_KEY
- X402_NETWORK
- X402_ACCEPTED_ASSET
- X402_RESOURCE
- X402_RECIPIENT
- X402_FEE_BPS
- X402_TTL_SECONDS


### EtherfuseController

Arquivos:
- ../../03-backend/backend/src/payments/etherfuse.controller.ts
- ../../03-backend/backend/src/payments/etherfuse.service.ts

Endpoints:
- GET /payments/etherfuse/status
- POST /payments/etherfuse/quote
- POST /payments/etherfuse/order

Comportamento:
- Expõe a postura da integração Etherfuse (`disabled`, `stub`, `live`) e metadados de execução.
- Cria cotações de conversão (envelope onramp/offramp/swap) com fallback determinístico em stub.
- Cria payloads de pedido a partir de `quoteId` no modo stub e por meio da API Etherfuse no modo live.
- Impõe requisitos do modo live (`apiKey`, `customerId` e contexto de conta bancária para pedidos).

Chaves de ambiente usadas por esta integração:
- ETHERFUSE_MODE
- ETHERFUSE_API_BASE_URL
- ETHERFUSE_API_KEY
- ETHERFUSE_CUSTOMER_ID
- ETHERFUSE_BANK_ACCOUNT_ID
- ETHERFUSE_WALLET_ADDRESS
- ETHERFUSE_BLOCKCHAIN
- ETHERFUSE_DEFAULT_QUOTE_TYPE
- ETHERFUSE_SOURCE_ASSET
- ETHERFUSE_TARGET_ASSET
- ETHERFUSE_STUB_EXCHANGE_RATE
- ETHERFUSE_STUB_FEE_BPS


## 4) Ressalvas atuais de alinhamento contrato/API

1. O caminho real de pagamento do Batch Executor espera a ABI de token:
- balance(owner) -> i128
- transfer(from, to, amount) -> ()

1. A Stablecoin agora expõe métodos compatíveis para o caminho de pagamento:
- balance(owner) -> i128
- transfer(from, to, amount) -> Result<(), Error>

Resultado:
- O caminho direto do backend para pagamento via Batch Executor pode usar a ABI da Stablecoin sem adaptador.

1. SorobanService.invokeContract decodifica respostas do tipo map com suposições específicas para params().
- Se o tipo de retorno do contrato mudar, este parser precisa ser atualizado.

1. Alguns fluxos de ação são intencionalmente estruturados como scaffold e ainda retornam caminhos simulados ou placeholder.


## 5) Chaves de contrato de ambiente usadas no backend

Chaves comuns:
- STABLECOIN_CONTRACT_ID
- LOANS_POOL_CONTRACT_ID
- PORTFOLIO_CONTRACT_ID
- ZK_VERIFIER_CONTRACT_ID

Chaves de rede:
- STELLAR_NETWORK
- SOROBAN_RPC_URL
- HORIZON_URL
- SOROBAN_NETWORK_PASSPHRASE

Chaves de assinante:
- WALLET_SECRET_DEV
- STELLAR_SECRET_KEY


## 6) Checklist de endurecimento da integração

Antes de habilitar fluxos de produção não simulados:

1. Tornar a seleção da passphrase de rede dinâmica em todos os construtores de chamada a contratos.
2. Alinhar a ABI de token da Stablecoin e do Batch Executor para o caminho de pagamento.
3. Substituir caminhos de ação placeholder (swap/liquidation/migration) por chamadas reais a contratos.
4. Adicionar mapeamento estruturado de erros de resultXdr do Soroban para erros da API do backend.
5. Adicionar observabilidade por endpoint para latência de contrato, códigos de falha e contagens de retry.
6. Validar todas as variáveis de ambiente obrigatórias na inicialização e falhar rápido em ambientes estritos.


## 7) Caminho mínimo de integração ponta a ponta atualmente viável

1. Configurar IDs de contrato e variáveis de ambiente RPC.
2. Usar ChainService simulateContractCallReal para preflight.
3. Usar submitTxReal para escritas assinadas onde os métodos já são compatíveis.
4. Usar métodos de view do SorobanService para enriquecimento do lado de leitura e controles de segurança.

Esta é a linha de base mais segura atualmente sem introduzir suposições que quebrem a ABI.

---

Versão em inglês: [BACKEND_INTEGRATION_POINTS.md](BACKEND_INTEGRATION_POINTS.md)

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
