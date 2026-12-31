# Registros de Decisão de Arquitetura (ADRs)

## ADR-001: PostgreSQL em vez de SQLite

**Status**: Aceita  
**Data**: 2025-12-02  
**Responsáveis pela decisão**: Equipe Principal

### Contexto

A arquitetura inicial usava SQLite por simplicidade, mas isso não escala para cargas de produção com alta concorrência e metas de alta disponibilidade.

### Decisão

Adotar PostgreSQL 15+ com implantação Multi-AZ no AWS RDS.

### Consequências

**Positivas**:
- Suporta alto volume de conexões concorrentes
- Replicação nativa para HA
- Backup/restauração pontual (point-in-time)
- Forte compatibilidade com Prisma

**Negativas**:
- Custo adicional de infraestrutura
- Maior complexidade de configuração (mitigada com Terraform)

---

## ADR-002: Reflector Network como Oráculo Principal

**Status**: Aceita  
**Data**: 2025-12-02

### Contexto

Operações críticas exigem dados de preço confiáveis e de baixa latência.

### Decisão

Usar a Reflector Network como oráculo principal, com Stellar DEX e Chainlink como fontes de fallback.

### Justificativa

| Fonte | Latência | Custo / 1 mil chamadas | Confiabilidade |
|---|---|---|---|
| Reflector | <500ms | $0.01 | Alta |
| Stellar DEX | <1s | Gratuito | Média |
| Chainlink | <10s | $0.10 | Alta |

### Nota de implementação

Usar agregação multi-fonte com filtragem por mediana ponderada e janelas curtas de cache no Redis.

---

## ADR-003: Chaves de Sessão por Passkey para UX

**Status**: Aceita  
**Data**: 2025-12-02

### Contexto

Reautenticar com biometria em cada operação degrada a UX.

### Decisão

Usar chaves de sessão de curta duração após a autenticação inicial por passkey para permitir ações em lote.

### Modelo de segurança

- Duração da sessão: 1 hora (configurável)
- Limites de valor por sessão
- Renovação biométrica para operações de alto valor
- Capacidade de revogação imediata

---

## ADR-004: Colateralização Mínima de 120%

**Status**: Aceita  
**Data**: 2025-12-02

### Contexto

Stablecoins subcolateralizadas podem perder a paridade (peg) e a confiança dos usuários.

### Decisão

Exigir taxa mínima de colateralização de 120%, com 150% como meta saudável.

### Política de monitoramento

- Verificações periódicas da taxa
- Alertas no limiar de aviso
- Congelamento emergencial abaixo do limiar mínimo
- Processo regular de publicação de reservas

---

## ADR-005: Descentralização Progressiva

**Status**: Aceita  
**Data**: 2025-12-02

### Contexto

Lançar com governança totalmente autônoma desde o primeiro dia aumenta o risco de exploração e operacional.

### Decisão

Usar um roteiro de descentralização em etapas:

- **Fase 1**: Multisig + timelocks + controles administrativos de emergência
- **Fase 2**: Multisig ampliado + timelocks mais longos + fluxo de propostas da comunidade
- **Fase 3**: Governança DAO on-chain com autoridade administrativa reduzida

### Por que não uma DAO completa no dia zero

- Necessidade de resposta mais rápida em incidentes na fase inicial
- Parâmetros centrais do protocolo ainda precisam de ajustes operacionais
- Intervenções de compliance podem ser necessárias em casos extremos

---

## ADR-006: MVP Exclusivamente Stellar

**Status**: Aceita  
**Data**: 2025-12-02

### Contexto

Multi-chain desde o primeiro dia adiciona complexidade e risco relacionado a bridges.

### Decisão

Manter o MVP totalmente em Stellar/Soroban. Avaliar expansão cross-chain em fases posteriores.

### Justificativa

- Custos de transação mais baixos
- Finalização mais rápida
- Menor complexidade arquitetural
- Superfície de ataque menor no ciclo de vida inicial

---

Este arquivo é o conjunto canônico de ADRs em inglês do Stellaro.

---

Versão em inglês: [ADRs.md](ADRs.md)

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
