<!-- markdownlint-disable-file MD025 MD032 -->

# Registro de Deploy de Smart Contracts (pt-BR)

Versão: 2026-12-31
Status: Ativo (exclusivamente Stellar Testnet)

Este documento é a referência canônica em português para os deploys dos smart contracts do Stellaro. O Stellaro v1 opera **exclusivamente na Stellar Testnet** (`Test SDF Network ; September 2015`).

## Fonte Única da Verdade

- Manifesto legível por máquina: [`contracts/deployments/testnet-latest.json`](../../02-smart-contracts/contracts/deployments/testnet-latest.json)
- Snapshot da release: `contracts/deployments/testnet-release-20261231T070029Z/manifest.json`
- Script de deploy: [`deploy-testnet.sh`](../deploy-testnet.sh)
- Rede: Stellar Testnet
- RPC: `https://soroban-testnet.stellar.org`
- Passphrase da rede: `Test SDF Network ; September 2015`
- Última release de deploy: `20261231T070029Z`
- Endereço público do deployer: `GDCYFDDGS3RKXCBVU4S3K7XPI3KNRSTV4F2YFJ7YN7DFKRMLP4MSAPX4`
- Resultado: **19/19 contratos implantados**

Após qualquer redeploy em Testnet, execute o comando abaixo, atualize o manifesto e mantenha a tabela sincronizada:

```bash
STELLAR_IDENTITY=stellaro-testnet-deploy ./deploy-testnet.sh
cat contracts/deployments/testnet-latest.json
```

## Contratos Implantados em Testnet

Todos os 19 contratos abaixo foram implantados na Stellar Testnet na release `20261231T070029Z`. Contract IDs, links do Stellar Expert Testnet e hashes SHA-256 dos WASMs são autoritativos em `contracts/deployments/testnet-latest.json`.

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

URL base do explorador Stellar Expert:

`https://stellar.expert/explorer/testnet/contract/<CONTRACT_ID>`

## Inventário Completo de Módulos de Contrato

- batch_executor
- bridge_adapter
- dao_governance
- governance
- institutional_vault
- insurance_pool
- liquid_staking
- loans_pool
- mev_guard
- multisig_adapter
- portfolio
- recurring_payments
- referral_system
- risklock
- rwa_marketplace
- rwa_tokenizer
- stablecoin
- vc_registry
- zk_verifier

## Transações de Deploy (release `20261231T070029Z`)

Links do Stellar Expert Testnet para as 19 transações de deploy dos contratos:

| Contrato | TX de Deploy |
| :--- | :--- |
| `vc_registry` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/5d73ca18e80a2b7fef512a3ac01e35bb008d831d6fc3b1cd7a5570841d6f526f) |
| `risklock` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/49de856b1e226080d4e24f6bb263288f89b9b7357460b7414086a568dff309d7) |
| `stablecoin` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/5f2ceea134771cd66661aba316da918a8d509dc018cfc56ae8bb19e9823772b4) |
| `zk_verifier` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/807d503fc73bf810c19c83d0c67de58e754bc32992ac8b80c435dfc26a6a9818) |
| `loans_pool` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/fbdc14e6b0c57cf50d6b444c18963ea9f87ec7836938dcf873181a3c53c622c2) |
| `portfolio` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/09515b278ce3183ee380ae2182be91db24d78ec0799b8ae8861814d4e143791a) |
| `governance` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/7d68c1bc28c1c99fb94f7e4e3a27b488a34d1964e702c05d7e6c25ba0d0f0c2a) |
| `batch_executor` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/2dd2a9be8f228e4e3d238c5da601fe11a1a44a30957b5b167cf98886b3e171f2) |
| `mev_guard` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/3fc9fc2326078eb99bc4ac0e1c6a12b3a0283fcd10f1b6178ceb51f8236677fd) |
| `rwa_tokenizer` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/934e62dc02f7d67e52901ecf0f6a85bc00f2fd26b8b5cc6245ea574c95179dc2) |
| `institutional_vault` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/6d54ac71ee7a3cfbf5797702fefd29cb1fb084b7950de59dbc8418a242abc2c2) |
| `dao_governance` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/78fd71a5fdaf6eff7df6d150d35db05021b56d35914d8858db9355676e298292) |
| `recurring_payments` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/b968caf94ac6fe665bb6508c2ec399f636b72118399ca87d9d75597b2fb6b283) |
| `insurance_pool` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/d35d6ae1dd26d91ee4b1aa596dd48d7f124a236e9c0664d2d249bd882c7d2f61) |
| `bridge_adapter` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/2809920f3af6b03f3d0c5fdea49d65c71b2d97f22e6f8374dee4334f31e111f4) |
| `rwa_marketplace` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/95d1104cb2b1c0cdb1344d5f555baa6ae20ed0d779f3c00d4dbf1171845599ce) |
| `liquid_staking` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/d22d3e2da9686305f34c5053b32134cc2d137abaf6fadff624a70e515110a3a5) |
| `multisig_adapter` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/1482330eb05d7ece006736240eccad317c10fd0845a49a09f467f0a84d5e26fc) |
| `referral_system` | [Stellar Expert](https://stellar.expert/explorer/testnet/tx/539977e8f00a2b2a5eefa04d544dcfd25f960457c3a78af0dd8ea8b0c8b8655a) |

## Referências

- [CONTRACT_DEPLOYMENT_GUIDE.pt-BR.md](CONTRACT_DEPLOYMENT_GUIDE.pt-BR.md)
- [SMART_CONTRACT_API_REFERENCE.pt-BR.md](SMART_CONTRACT_API_REFERENCE.pt-BR.md)
- [START_HERE.pt-BR.md](START_HERE.pt-BR.md)
