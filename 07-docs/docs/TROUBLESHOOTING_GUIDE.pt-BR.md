# Guia de Solução de Problemas

Versão: 2026-04-15  
Status: Alinhado ao repositório

Este guia foca em problemas realmente observados ou prováveis no código atual do Stellaro.

## 1. Testes de contrato falhando por causa do alvo wasm

Sintoma:

- `cargo test` falha com `panic_impl` ou erros de harness ao usar o alvo padrão do workspace.

Causa:

- `contracts/.cargo/config` pode forçar o alvo wasm.

Correção:

1. Execute os testes unitários no alvo do host.
2. Use:

```bash
cd ../../02-smart-contracts/contracts
cargo test -p batch_executor --target x86_64-unknown-linux-gnu
cargo test -p mev_guard --target x86_64-unknown-linux-gnu
```

## 2. Caminho real de pagamento em lote com Stablecoin

Sintoma:

- A chamada de pagamento falha mesmo com Stablecoin configurada como ativo.

Causa:

- Problema de integração ou configuração, como ID de contrato errado, contrato pausado, contas bloqueadas ou saldo insuficiente.
- Incompatibilidade de ABI não é mais a causa padrão, pois Stablecoin agora suporta:
  - `balance(owner) -> i128`
  - `transfer(from, to, amount) -> Result<(), Error>`

Correção:

1. Confirme `STABLECOIN_CONTRACT_ID` e `BATCH_EXECUTOR_CONTRACT_ID` no ambiente.
2. Verifique se o contrato não está pausado e se as contas não estão bloqueadas.
3. Verifique o saldo do pagador usando `balance` ou `balance_of` antes da execução do lote.

## 3. Soroban RPC indisponível no backend

Sintoma:

- Integrações de chain retornam `null` ou respostas degradadas.
- Logs mostram o Soroban rodando em modo degradado.

Causa:

- `SOROBAN_RPC_URL` está ausente ou inacessível.

Correção:

1. Defina `SOROBAN_RPC_URL` nas variáveis de ambiente do backend.
2. Verifique se a URL está acessível.
3. Reinicie o backend.

## 4. Incompatibilidade de passphrase na Testnet

Sintoma:

- Erros de simulação ou submissão ocorrem apesar de um RPC acessível.

Causa:

- A passphrase de rede errada está sendo usada no construtor de transações.

Contexto:

- Alguns caminhos de chamada atualmente assumem explicitamente a passphrase de testnet.
- As operações ativas são exclusivamente em Testnet (`Test SDF Network ; September 2015`).

Correção:

1. Garanta que `STELLAR_NETWORK` e as variáveis de passphrase estejam corretas.
2. Torne a seleção de passphrase dinâmica para todos os construtores.

## 5. Chamadas ao verificador ZK falhando

Sintoma:

- `verify` retorna `missing-contract-id` ou `simulation-failed`.

Causas comuns:

1. `ZK_VERIFIER_CONTRACT_ID` não está configurado.
2. Os tamanhos de `proof`, `public_inputs` ou `nonce` são inválidos.

Tamanhos esperados atualmente no serviço:

- `proof`: 256 bytes, decodificado de hex
- `publicInputs`: 128 bytes, decodificado de hex
- `nonce`: 16 bytes, decodificado de hex

Correção:

1. Defina `ZK_VERIFIER_CONTRACT_ID`.
2. Valide os tamanhos em bytes do payload antes da chamada.
3. Execute novamente com vetores conhecidos bons.

## 6. O monitoramento de reservas não consegue congelar a emissão

Sintoma:

- O tratamento de subcolateralização registra erros ao alternar o estado de emissão.

Causa:

- `STELLAR_SECRET_KEY` ausente ou RPC indisponível.

Correção:

1. Defina `STELLAR_SECRET_KEY` nas variáveis de ambiente de runtime.
2. Confirme que `STABLECOIN_CONTRACT_ID` está presente.
3. Garanta que o Soroban RPC está acessível.

## 7. Confusão no script de deploy

Sintoma:

- Os IDs esperados de `batch_executor` ou `mev_guard` não são produzidos pelo deploy automatizado.

Causa:

- As expectativas de deploy podem não corresponder ao conjunto automatizado atual.
- O deploy automatizado canônico atual em testnet cobre nove contratos centrais; módulos adicionais ainda podem exigir tratamento operacional separado.

Correção:

1. Compare as saídas esperadas com `docs/SMART_CONTRACT_DEPLOYMENT_REGISTRY.pt-BR.md`.
2. Confirme se a release alvo exige apenas o conjunto automatizado central ou módulos adicionais.
3. Estenda os scripts somente quando o escopo da release realmente exigir automação completa.

## 8. Endpoint de ação do backend retorna sucesso no estilo placeholder

Sintoma:

- `swap`, `liquidation` ou `hedge` parecem ter sucesso, mas nenhuma execução on-chain real aconteceu.

Causa:

- Alguns fluxos de `ActionsService` são scaffolds ou fallbacks.

Correção:

1. Confirme cada caminho de fluxo em `../../03-backend/backend/src/actions/actions.service.ts`.
2. Implemente o caminho `submitTxReal` para os métodos pretendidos.
3. Adicione testes de integração que assegurem a presença de `txHash` para fluxos de escrita.

## 9. Checklist de diagnóstico rápido

Contratos:

```bash
cd ../../02-smart-contracts/contracts
cargo test -p batch_executor --target x86_64-unknown-linux-gnu
cargo test -p mev_guard --target x86_64-unknown-linux-gnu
```

Ambiente do backend:

- `STELLAR_NETWORK`
- `SOROBAN_RPC_URL`
- `HORIZON_URL`
- IDs de contrato
- `WALLET_SECRET_DEV` ou `STELLAR_SECRET_KEY`, conforme necessário

Testes do backend:

```bash
cd ../../03-backend/backend
npm test
```

Sonda de runtime:

- `GET /chain/health`

## 10. Stack local falha com conflitos de porta

Sintoma:

- `npm run preflight:local-dev` ou `npm run doctor:local-dev` falha antes de `docker compose up`.
- As portas `3000` e `3001` aparecem ocupadas por `node` ou `next-server`.

Causa:

- Ambiente híbrido: o frontend ou o backend está rodando fora do Docker enquanto o Compose tenta ocupar as mesmas portas.

Correção:

1. Inspecione os conflitos com:
   - `npm run help:ports:local-dev`
   - `npm run help:ports:local-chain`
2. Se os processos forem sobras locais, encerre-os conscientemente.
3. Execute novamente:
   - `npm run preflight:local-dev`
   - `npm run dev:stack`

## 11. Backend não fica pronto imediatamente após `docker compose up`

Sintoma:

- `docker compose ps` mostra o container do backend como ativo, mas `GET /health` ainda falha por alguns segundos.

Causa:

- Atraso de prontidão da aplicação durante a inicialização do NestJS após o Compose concluir a inicialização do container.

Correção:

1. Aguarde alguns segundos.
2. Execute novamente:
   - `npm run status:local-dev`
   - `npm run doctor:local-dev`
3. Se ainda falhar, inspecione:
   - `docker compose logs backend --tail=200`

## 12. Alvos de escalação

Quando bloqueado:

1. Problemas de incompatibilidade de ABI: responsáveis pela camada de contratos
2. Problemas de simulação ou construtor de transações: responsáveis pelo serviço de chain
3. Lacunas no escopo dos scripts de deploy: responsáveis de infraestrutura
4. Placeholders em fluxos de negócio: responsáveis pelo serviço de actions

Manter essas fronteiras claras reduz significativamente o tempo de depuração.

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
