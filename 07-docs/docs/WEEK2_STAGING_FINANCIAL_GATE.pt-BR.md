<!-- markdownlint-disable-file MD025 MD032 MD007 MD010 MD033 -->

# Runbook do Gate Financeiro de Staging da Semana 2

Data de referência: 2026-05-30
Propósito: executar e evidenciar o gate de integração ao vivo da Semana 2 para PIX, x402 e Etherfuse.

## Escopo

Este runbook valida:
- Status explícito do modo de integração por trilho.
- Prontidão estrita de credenciais no modo live.
- Coleta de evidências para a documentação de release.

## Pré-requisitos

- A URL do backend de staging está disponível e acessível.
- As variáveis de ambiente de staging estão configuradas para os trilhos esperados em modo live.
- O GitHub CLI está autenticado se você quiser evidências por workflow-dispatch.

## Passo 1 - Snapshot rápido de status

Comando:

curl -sS https://<staging-backend>/payments/pix/status | jq .
curl -sS https://<staging-backend>/payments/x402/status | jq .
curl -sS https://<staging-backend>/payments/etherfuse/status | jq .

Esperado:
- Cada endpoint retorna metadados de modo.
- Qualquer modo não-live possui motivo explícito de fallback.

## Passo 2 - Gate estrito de prontidão

Comando (shell local):

scripts/financial-integrations-readiness-check.sh https://<staging-backend> true

Esperado:
- Código de saída 0.
- Status da resposta é ok.
- summary.liveRails é igual a 3.

Tratamento de falha:
- Se o status for failed, inspecione os códigos em checks[] e corrija credenciais ausentes/desvio de modo.

## Passo 3 - Artefato de evidência de CI (opcional, mas recomendado)

Executar workflow dispatch:

scripts/financial-readiness-evidence.sh https://<staging-backend> true

Esperado:
- Job do workflow conclui com sucesso.
- O artefato financial-readiness.json existe e mostra status ok.
- Use `scripts/financial-evidence-format.sh financial-readiness.json <staging-backend> <run-id> <timestamp-utc>` para gerar texto de evidência pronto para colar.
- Fluxo preferido: `scripts/financial-readiness-evidence.sh https://<staging-backend> true` já imprime o bloco de evidência pronto para colar quando o formatador está presente.

## Passo 4 - Atualização da evidência na documentação

Atualize estes documentos com IDs de execução/timestamps reais:
- docs/DAILY_ACCEPTANCE_CRITERIA.pt-BR.md
- docs/WEEKLY_PRIORITY_CHECKLIST.pt-BR.md
- docs/DAILY_RISK_MATRIX.pt-BR.md

Entradas obrigatórias:
- URL de staging usada (mascarada se necessário).
- Timestamp da execução (UTC).
- Status de prontidão e summary.liveRails.
- ID da execução do workflow (se o caminho de CI foi executado).

## Critérios de Saída

O gate da Semana 2 é considerado encerrado quando:
- A verificação estrita de prontidão passa em staging.
- A evidência do artefato está anexada (saída manual ou artefato de workflow).
- Os itens restantes do checklist da Semana 2 estão atualizados com links/evidências.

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
