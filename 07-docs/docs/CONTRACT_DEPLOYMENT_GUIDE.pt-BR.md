# Guia de Deploy de Contratos

Versão: 2026-12-31
Status: Deploy em Testnet verificado

Este guia documenta o fluxo real de deploy atualmente implementado neste repositório.

Referência canônica de registro:
- `docs/SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md`
- Manifesto Testnet legível por máquina: `contracts/deployments/testnet-latest.json`

## 1) O que existe hoje

Script principal:
- deploy-testnet.sh

Script secundário:
- infra/deploy_soroban.sh

Escopo atual do deploy automatizado do `deploy-testnet.sh` (19 contratos):
- vc_registry
- risklock
- stablecoin
- zk_verifier
- loans_pool
- portfolio
- governance
- batch_executor
- mev_guard
- rwa_tokenizer
- institutional_vault
- dao_governance
- recurring_payments
- insurance_pool
- bridge_adapter
- rwa_marketplace
- liquid_staking
- multisig_adapter
- referral_system

Importante:
- os scripts agora incluem validações de preflight para presença do CLI soroban e arquivos WASM obrigatórios.
- ambos os scripts agora persistem BATCH_EXECUTOR_CONTRACT_ID e MEV_GUARD_CONTRACT_ID em arquivos de ambiente.


## 2) Pré-requisitos

1. Soroban CLI instalado.
2. Target Rust instalado:
- rustup target add wasm32v1-none
3. Chave de deploy configurada no Soroban CLI.
4. Conta Testnet com fundos.

Comandos úteis de verificação:
- soroban --version
- soroban keys list
- soroban keys show stellaro-testnet-deploy


## 3) Deploy recomendado em Testnet

A partir da raiz do repositório:
- ./deploy-testnet.sh

O que este script faz:
1. Valida o alias de chave stellaro-testnet-deploy.
2. Compila todos os 19 contratos com cargo build --release --target wasm32v1-none --workspace.
3. Faz deploy de todos os 19 contratos listados acima na Stellar Testnet.
4. Grava o manifesto da release em contracts/deployments/testnet-release-<UTC>/manifest.json.
5. Atualiza contracts/deployments/testnet-latest.json com os Contract IDs e hashes SHA-256 dos WASMs.

Campos gravados no manifesto:
- network = testnet
- rpc_url = https://soroban-testnet.stellar.org
- deployer = endereço público da identidade
- released_at_utc
- contracts.<module>.id e contracts.<module>.wasm_sha256 para todos os 19 módulos

Rede:
- STELLAR_NETWORK=testnet
- SOROBAN_RPC_URL=https://soroban-testnet.stellar.org
- HORIZON_URL=https://horizon-testnet.stellar.org


## 3.1) Instantâneo atual do deploy em Testnet (2026-12-31)

Chave pública do deployer:
- GDCYFDDGS3RKXCBVU4S3K7XPI3KNRSTV4F2YFJ7YN7DFKRMLP4MSAPX4

Release:
- 20261231T070029Z

Comando de deploy usado:
- STELLAR_IDENTITY=stellaro-testnet-deploy ./deploy-testnet.sh

Manifesto:
- `contracts/deployments/testnet-latest.json`
- `contracts/deployments/testnet-release-20261231T070029Z/manifest.json`

Contratos implantados, links do Stellar Expert e hashes SHA-256 dos WASMs:

| Módulo do Contrato | Contract ID | Stellar Expert (Testnet) | WASM SHA-256 |
| :--- | :--- | :--- | :--- |
| `vc_registry` | `CAH5MOFVSL7JQD7H3HIPDWNLK4T73WQQJXE4ZFBCTE37UN3S6YNU62GI` | [Testnet](https://stellar.expert/explorer/testnet/contract/CAH5MOFVSL7JQD7H3HIPDWNLK4T73WQQJXE4ZFBCTE37UN3S6YNU62GI) | `7cf0bad0936e1996ffd3b29c1edcb2ff4cd35e35b213781a3beef2ab68f8aef0` |
| `risklock` | `CAFOZBOXKZP4MGS2OXPRFTKQZA4EKYOTW3SGZSRDIE6TJYO6TBNONQOW` | [Testnet](https://stellar.expert/explorer/testnet/contract/CAFOZBOXKZP4MGS2OXPRFTKQZA4EKYOTW3SGZSRDIE6TJYO6TBNONQOW) | `f5c6ff9a44bfb5449fd8fe1a78b44675f8e5da25c2d950eb9f09c1564b7e538a` |
| `stablecoin` | `CBJXVDYXK3RXSVJXD6VSTD5COQDYWJWRZBT44KGVU7GZMGYMPI2NDTHP` | [Testnet](https://stellar.expert/explorer/testnet/contract/CBJXVDYXK3RXSVJXD6VSTD5COQDYWJWRZBT44KGVU7GZMGYMPI2NDTHP) | `b9ead7298b3b7c2542e913848967506d371f7b09fa4e2d434c38b2c6f1382f45` |
| `zk_verifier` | `CC6JUV6G6NBRKUKW2HG5FL2ENIZYFOKZVC763STQQM2TGLQGPSTHFEMC` | [Testnet](https://stellar.expert/explorer/testnet/contract/CC6JUV6G6NBRKUKW2HG5FL2ENIZYFOKZVC763STQQM2TGLQGPSTHFEMC) | `dbfbf66e9486dc5ffac995d675fb2d1e7c36721bb770d3ca8460405bb0b17c57` |
| `loans_pool` | `CCYSWJAADYFZ2NBJS7QG6WZQ7TSAWNF4ISPVJYGWOQTT3E5DZARXSYVT` | [Testnet](https://stellar.expert/explorer/testnet/contract/CCYSWJAADYFZ2NBJS7QG6WZQ7TSAWNF4ISPVJYGWOQTT3E5DZARXSYVT) | `4a417385b4478a94d4e4f88561e409c13e31ef12398f68e7ba10e13a9bcf2145` |
| `portfolio` | `CCHF3GZJIRKPHCE2UXWRB6SX4J3TNRUT4YBBPQZARIR7JGDRYOAKJ5RI` | [Testnet](https://stellar.expert/explorer/testnet/contract/CCHF3GZJIRKPHCE2UXWRB6SX4J3TNRUT4YBBPQZARIR7JGDRYOAKJ5RI) | `603d9499a568f45b62bbd2cada9afd073ce98837ef95b830cfcdc9b5c35cbb42` |
| `governance` | `CBCKGKXKET7VWKV73KBSLBSDM4SCTRWOYCBIOPV6CN5YKDEC5LLAUF57` | [Testnet](https://stellar.expert/explorer/testnet/contract/CBCKGKXKET7VWKV73KBSLBSDM4SCTRWOYCBIOPV6CN5YKDEC5LLAUF57) | `6eef3fa6f9edb0c603f8ee802fb13c2f5177ddb3aa02ab3793616296fa7ff32e` |
| `batch_executor` | `CBFMWJFX3TFTH25F7IRLOCGEIJONF2U7TFIS7X3W4ZMUN7XQDWRIZRRX` | [Testnet](https://stellar.expert/explorer/testnet/contract/CBFMWJFX3TFTH25F7IRLOCGEIJONF2U7TFIS7X3W4ZMUN7XQDWRIZRRX) | `0f5b701433f64793b8ebe1e8b890256d3a724ced329642134c60d2d41356ce99` |
| `mev_guard` | `CA2ICQSNRI56ZFHWM3HIEYIDCN46ZM3VS6V5LCXJ2DDPM2QPFHWBD4BY` | [Testnet](https://stellar.expert/explorer/testnet/contract/CA2ICQSNRI56ZFHWM3HIEYIDCN46ZM3VS6V5LCXJ2DDPM2QPFHWBD4BY) | `0d13413c34b5b3ce9ee7bb7d4d9161787bab744f6e896e63d5fd836ab413f120` |
| `rwa_tokenizer` | `CCS5LIBRQZUEI5IMD4X74SRZJDGQ7KIDYJKPUAFK2EK7SALH7JTUXM2T` | [Testnet](https://stellar.expert/explorer/testnet/contract/CCS5LIBRQZUEI5IMD4X74SRZJDGQ7KIDYJKPUAFK2EK7SALH7JTUXM2T) | `54af1c14f399ba964b3c2048824e5e6cdbc8224f126b91d7b740088942ce0e94` |
| `institutional_vault` | `CBX446YDT6DQV5E7KWGGVH7N2PZMOAKR2TZZ2WOGVSMPNV4CHAH4F4ZG` | [Testnet](https://stellar.expert/explorer/testnet/contract/CBX446YDT6DQV5E7KWGGVH7N2PZMOAKR2TZZ2WOGVSMPNV4CHAH4F4ZG) | `a1f078aca8d7279034978c44b4b30cba25676d3f1b70e193988f323ce31dd472` |
| `dao_governance` | `CB2JT7DXYWCRFF5AIID7ZI4FNLIWEDMMC56UPIUJIRCEVS66GSO43TQS` | [Testnet](https://stellar.expert/explorer/testnet/contract/CB2JT7DXYWCRFF5AIID7ZI4FNLIWEDMMC56UPIUJIRCEVS66GSO43TQS) | `e4f8e066ee736261bd77c0be5773844b18a1b12701cf519f300503edda360af4` |
| `recurring_payments` | `CCSLULUIJZ2WMBOLOYUISX22BX7LKS6VJ2J75U7S5CGNAUNQQ6M6BPFM` | [Testnet](https://stellar.expert/explorer/testnet/contract/CCSLULUIJZ2WMBOLOYUISX22BX7LKS6VJ2J75U7S5CGNAUNQQ6M6BPFM) | `c7a691e296b3de391b89642476d5ecca4fd7f4492d6f8a6beaf89e341fced3da` |
| `insurance_pool` | `CDFEJ4G67OQJ2VDXVP2UQX5VJPL3LZOU23K2WCMS7MKCLO3KFDXHHTKL` | [Testnet](https://stellar.expert/explorer/testnet/contract/CDFEJ4G67OQJ2VDXVP2UQX5VJPL3LZOU23K2WCMS7MKCLO3KFDXHHTKL) | `76bbc7f22da075152b3430f80803017a7c7ee0803125cf6b789e4631bdbdedda` |
| `bridge_adapter` | `CDSCZJSDFFU36CJZZE6JQW2D2MBJF5X5TTFOIU5JYEEDI7M6H74OMWLM` | [Testnet](https://stellar.expert/explorer/testnet/contract/CDSCZJSDFFU36CJZZE6JQW2D2MBJF5X5TTFOIU5JYEEDI7M6H74OMWLM) | `730b53c0ba157d03ed12278322532efc3282ba34ebdfa4bce95ab6370ff94a33` |
| `rwa_marketplace` | `CC24VPEFS3TAH4G4HD7GMOVN4Q3Q4RWICT54FTLMHRPVFD32KXXP3OSG` | [Testnet](https://stellar.expert/explorer/testnet/contract/CC24VPEFS3TAH4G4HD7GMOVN4Q3Q4RWICT54FTLMHRPVFD32KXXP3OSG) | `30a057d36855a9356f50883085076c86c7fea973985c1591a3e7d72fdf1b3d67` |
| `liquid_staking` | `CBTXR7JGDXSUADHCP2ZZQ6IH6GMGCWUOURVJMUNF6ORW3C26H2R2PBRN` | [Testnet](https://stellar.expert/explorer/testnet/contract/CBTXR7JGDXSUADHCP2ZZQ6IH6GMGCWUOURVJMUNF6ORW3C26H2R2PBRN) | `81c196fa78956e981c06c25c11bcd8388ff0e91e79c890ccb33365074ab3dffc` |
| `multisig_adapter` | `CC44PUOTH5MYW32AYRPLMMKF6353OJ47M4ET4X53GSTOWGU7A5OCNSQO` | [Testnet](https://stellar.expert/explorer/testnet/contract/CC44PUOTH5MYW32AYRPLMMKF6353OJ47M4ET4X53GSTOWGU7A5OCNSQO) | `ec1466e1f73a1755e8c687219b508ab79f70081346925e9adf6bd0482a402ebb` |
| `referral_system` | `CDCMZLHPGWNTYXYQW4JQRLBKQ7NP7LDIVLZ3LAQGVMPR7RE3T3RNUTTK` | [Testnet](https://stellar.expert/explorer/testnet/contract/CDCMZLHPGWNTYXYQW4JQRLBKQ7NP7LDIVLZ3LAQGVMPR7RE3T3RNUTTK) | `44282ec6b8b82ea4cdecc3660431b80781745c754b2be7cd5d84822e1848158d` |


## 4) Script alternativo

A partir da raiz do repositório:
- ./infra/deploy_soroban.sh <ALIAS_DA_CONTA> [ADMIN_PUBKEY] [RISK_BPS] [LTV_BPS] [INTEREST_BPS] [MAX_SLIPPAGE_BPS] [MIN_BLOCK_DELAY]

Exemplo:
- ./infra/deploy_soroban.sh deploy

Comportamento:
- compila os contratos
- faz deploy do mesmo conjunto de 9 contratos
- executa verificações de inicialização idempotentes
- persiste IDs em .env-dev e ../../03-backend/backend/.env-dev


## 5) Deploy manual (opcional / fallback)

Use esta seção apenas se precisar de deploys isolados ou parciais fora dos scripts automatizados.

Compilar todos os contratos:
- cd ../../02-smart-contracts/contracts
- soroban contract build --profile release

Deploy do batch_executor:
- soroban contract deploy \
  --rpc-url https://soroban-testnet.stellar.org \
  --network-passphrase "Test SDF Network ; September 2015" \
  --source-account stellaro-testnet-deploy \
  --wasm contracts/target/wasm32v1-none/release/batch_executor.wasm

Deploy do mev_guard:
- soroban contract deploy \
  --rpc-url https://soroban-testnet.stellar.org \
  --network-passphrase "Test SDF Network ; September 2015" \
  --source-account stellaro-testnet-deploy \
  --wasm contracts/target/wasm32v1-none/release/mev_guard.wasm

Depois persista os IDs manualmente nos arquivos de ambiente:
- .env-testnet
- ../../03-backend/backend/.env-testnet

Chaves sugeridas:
- BATCH_EXECUTOR_CONTRACT_ID=<id>
- MEV_GUARD_CONTRACT_ID=<id>


## 6) Checklist de verificação pós-deploy

1. Verifique se cada contrato é chamável.
2. Verifique o estado de inicialização onde aplicável:
- stablecoin risk_threshold
- loans_pool params
- governance get_admin
3. Execute os testes locais de contrato no target nativo:
- cd ../../02-smart-contracts/contracts
- cargo test -p batch_executor --target x86_64-unknown-linux-gnu
- cargo test -p mev_guard --target x86_64-unknown-linux-gnu
4. Confirme que os arquivos de ambiente do backend contêm os IDs atualizados.


## 7) Lacunas conhecidas dos scripts

1. O ZK verifier pode exigir configuração manual adicional de material de chave dependendo do fluxo de execução.
2. Provedores RPC podem ser instáveis sob carga; retry/backoff é necessário e múltiplos provedores podem ser necessários.

## 8) Política de rede (exclusivamente Stellar Testnet)

O Stellaro v1 opera **exclusivamente na Stellar Testnet** (`Test SDF Network ; September 2015`); todas as operações ativas são exclusivamente em Testnet.

Registro canônico de deploy em Testnet:
- `contracts/deployments/testnet-latest.json`

Registro canônico de IDs de contrato:
- `docs/SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md` (seção "Contratos Implantados em Testnet")

Rede ativa:
- Apenas Stellar Testnet (`Test SDF Network ; September 2015`)


## 9) Plano de extensão segura para automação

Extensão atual já implementada em ambos os scripts.

Tópicos futuros de extensão segura:
1. Adicionar modo opcional de dry-run para prévia de comandos sem escritas on-chain.
2. Adicionar gate explícito de versão do Soroban CLI (versão mínima testada).
3. Adicionar saída JSON estruturada para parsing de IDs de contrato na CI.


## 10) Notas rápidas de solução de problemas

Chave de deploy não encontrada:
- soroban keys generate stellaro-testnet-deploy --network testnet

Sem fundos:
- funde a conta na Testnet e repita o deploy

Rede errada:
- confirme que a URL RPC e a passphrase correspondem à Testnet

Arquivo wasm ausente:
- reexecute o build no workspace contracts e verifique o caminho do arquivo


## 11) Fonte de verdade

Scripts usados como fonte:
- deploy-testnet.sh
- infra/deploy_soroban.sh

Manifesto Testnet atual e snapshot da release:
- `contracts/deployments/testnet-latest.json`
- `contracts/deployments/testnet-release-20261231T070029Z/manifest.json`

Workspace de contratos:
- contracts/Cargo.toml
- contracts/*/src/lib.rs

## 12) Nota de compatibilidade de ABI

O atual `loans_pool.init` exige:
- admin
- ltv_bps
- interest_bps
- zk_verifier
- vc_registry

Ambos os scripts de deploy passam todos os argumentos obrigatórios.

---

Versão em inglês: [CONTRACT_DEPLOYMENT_GUIDE.md](CONTRACT_DEPLOYMENT_GUIDE.md)
