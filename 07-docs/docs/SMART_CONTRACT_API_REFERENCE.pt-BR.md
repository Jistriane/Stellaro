# Referência da API de Contratos Inteligentes

Versão: 2026-04-15
Status: Referência alinhada ao código atual

Este documento reflete a interface pública real atualmente implementada nos contratos Soroban.

Escopo:
- Batch Executor
- MEV Guard
- Stablecoin

Notas:
- As assinaturas e o comportamento se baseiam no código Rust atual em contracts.
- Quaisquer mudanças futuras de interface devem atualizar este arquivo no mesmo PR.

## 1) Batch Executor

Arquivo:
- contracts/batch_executor/src/lib.rs

Nome do contrato:
- BatchExecutor

### Tipos de Dados

OperationType:
- Payment
- Swap
- Supply
- Borrow
- Repay
- Withdraw

Operation:
- op_type: OperationType
- target: Address
- amount: i128
- params: BytesN<128>
- asset: Option<Address>

OperationResult:
- success: bool
- return_value: i128
- gas_used: u64

Códigos de erro (BatchExecutor::Error):
- 1 AlreadyInitialized
- 2 NotInitialized
- 3 Unauthorized
- 4 ReentrancyDetected
- 5 EmptyBatch
- 6 InvalidOperation
- 7 ExecutionFailed
- 8 InsufficientBalance
- 9 AmountMustBePositive

### Métodos Públicos

init(env: Env, admin: Address) -> Result<(), Error>
- Inicializa o admin e os contadores.
- Falha com AlreadyInitialized se já estiver definido.
- Requer autorização do admin.

execute_batch(env: Env, operations: Vec<Operation>, signer: Address) -> Result<Vec<OperationResult>, Error>
- Requer contrato inicializado.
- Protegido contra reentrância.
- Requer autorização do signer.
- O lote deve ter 1..=50 operações.
- Comportamento atômico no nível do contrato: se uma operação falhar, o método retorna erro e a chamada atual é revertida.

get_admin(env: Env) -> Result<Address, Error>
get_execution_count(env: Env) -> u64
get_total_gas_saved(env: Env) -> u64

### Status do Tratamento de Operações

Payment:
- Se asset for Some(token_contract):
  - Chama balance(signer) no contrato de token
  - Valida saldo do signer >= amount
  - Chama transfer(signer, target, amount) no contrato de token
- Se asset for None:
  - Retorna amount sem transferência externa de token (fallback de compatibilidade)

Nota importante de compatibilidade:
- O contrato Stablecoin atual não expõe métodos balance e transfer com esta ABI.
- Portanto, a transferência real de Payment atualmente exige um contrato de token que implemente:
  - balance(owner: Address) -> i128
  - transfer(from: Address, to: Address, amount: i128) -> ()

Swap:
- Atualmente simulado com modelo de taxa de 0,3%: amount_out = amount * 997 / 1000.
- Inclui validação signer != target.

Supply:
- Atualmente simulado como cotas 1:1.

Borrow:
- Atualmente simulado como 80% de amount.

Repay:
- Atualmente simulado como passthrough.

Withdraw:
- Atualmente simulado com buffer de 0,2%: amount_out = amount * 998 / 1000.

### Testes Presentes

- verificações de init e admin
- caminho feliz do lote (pagamentos)
- falha de lote vazio
- falha de valor inválido
- falha de não inicializado
- caminho de transferência real de token usando contrato de token mock e asset Some(...)


## 2) MEV Guard

Arquivo:
- contracts/mev_guard/src/lib.rs

Nome do contrato:
- MEVGuard

### Tipos de Dados

SwapPath:
- Vec<Address>

ProtectedOrder:
- trader: Address
- path: SwapPath
- amount_in: i128
- min_amount_out: i128
- deadline: u64
- nonce: BytesN<32>
- created_at: u64
- filled: bool

SwapResult:
- amount_out: i128
- effective_price: i128
- slippage_bps: u32

Códigos de erro (MEVGuard::Error):
- 1 AlreadyInitialized
- 2 NotInitialized
- 3 Unauthorized
- 4 DeadlineExpired
- 5 SlippageExceeded
- 6 InvalidPath
- 7 InsufficientOutput
- 8 ReentrancyDetected
- 9 OrderAlreadyFilled
- 10 InvalidAmount
- 11 DeadlineTooSoon

### Métodos Públicos

init(env: Env, admin: Address, max_slippage_bps: u32, min_block_delay: u32) -> Result<(), Error>
- Inicialização única.
- Armazena admin e parâmetros de guarda.

create_protected_order(env: Env, trader: Address, path: SwapPath, amount_in: i128, min_amount_out: i128, deadline: u64) -> Result<BytesN<32>, Error>
- Requer auth do trader.
- O comprimento de path deve ser >= 2.
- amount_in e min_amount_out devem ser > 0.
- min_amount_out deve ser <= amount_in.
- deadline deve ser maior que o timestamp atual + min_block_delay.
- Persiste a ordem sob o nonce.

execute_protected_swap(env: Env, nonce: BytesN<32>) -> Result<SwapResult, Error>
- Protegido contra reentrância.
- Carrega a ordem pelo nonce.
- Requer auth do trader.
- Rejeita ordens preenchidas/expiradas.
- Executa simulação atômica interna do swap.
- Aplica min_amount_out e max_slippage_bps.
- Marca a ordem como preenchida.

cancel_order(env: Env, nonce: BytesN<32>) -> Result<(), Error>
- Requer auth do trader da ordem.
- Remove ordem não preenchida.

get_order(env: Env, nonce: BytesN<32>) -> Result<ProtectedOrder, Error>
get_max_slippage_bps(env: Env) -> u32
get_admin(env: Env) -> Result<Address, Error>

### Status de Execução

- execute_atomic_swap atualmente é simulado salto a salto com taxa de 0,3% por salto.
- Integração real com DEX ainda está pendente.

### Testes Presentes

- init
- criação de ordem protegida
- execução de swap protegido
- rejeição de deadline curto
- rejeição de ordem expirada


## 3) Stablecoin

Arquivo:
- contracts/stablecoin/src/lib.rs

Nome do contrato:
- StablecoinContract

### Métodos Públicos

init(env: Env, admin: Address, risk_threshold_bps: u32) -> Result<(), Error>
set_risk_threshold(env: Env, caller: Address, risk_threshold_bps: u32) -> Result<(), Error>
risk_threshold(env: Env) -> u32
balance_of(env: Env, owner: Address) -> u128
balance(env: Env, owner: Address) -> i128
total_supply(env: Env) -> u128
is_locked(env: Env, owner: Address) -> bool
paused(env: Env) -> bool
set_pause(env: Env, caller: Address, flag: bool) -> Result<(), Error>
set_mint_enabled(env: Env, caller: Address, flag: bool) -> Result<(), Error>
set_burn_enabled(env: Env, caller: Address, flag: bool) -> Result<(), Error>
lock(env: Env, caller: Address, owner: Address) -> Result<(), Error>
unlock(env: Env, caller: Address, owner: Address) -> Result<(), Error>
mint_guarded(env: Env, caller: Address, to: Address, amount: u128, current_risk_bps: u32) -> Result<(), Error>
burn(env: Env, caller: Address, from: Address, amount: u128) -> Result<(), Error>
transfer(env: Env, from: Address, to: Address, amount: i128) -> Result<(), Error>
clawback(env: Env, caller: Address, from: Address, amount: u128) -> Result<(), Error>
symbol(env: Env) -> Symbol

### Nota Importante

- O Stablecoin agora expõe `balance(owner) -> i128` e `transfer(from, to, amount) -> Result<(), Error>` para compatibilidade com os fluxos de pagamento do Batch Executor.


## 4) Checklist de Integração

Antes da integração do backend ou de contrato para contrato:

1. Confirmar os nomes exatos dos métodos e tipos de argumento nos arquivos-fonte.
2. Confirmar larguras numéricas e sinalização:
- Batch/MEV majoritariamente i128
- balance/mint/burn do Stablecoin usam u128
3. Confirmar os caminhos de autorização exigidos (uso de require_auth).
4. Confirmar cobertura de testes para o caminho de chamada específico.
5. Para integrações de Payment, preferir `balance`/`transfer` ao interoperar com o Batch Executor.


## 5) Lacunas Conhecidas

- Swap/Supply/Borrow/Repay/Withdraw do Batch Executor ainda são lógica de simulação/provisória.
- A execução de swap do MEV Guard ainda é simulação.
- O caminho real de pagamento agora é compatível em ABI entre Stablecoin e Batch Executor (`balance` + `transfer`).

Estes pontos devem ser resolvidos antes de fluxos inter-contratos de nível de produção.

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
