# Guia de Operações Pós-Lançamento - Stellaro DeFi (Somente Testnet)

> **Status:** O Stellaro v1 roda exclusivamente na Stellar Testnet (`Test SDF Network ; September 2015`); todas as operações ativas são exclusivamente em Testnet.

Este guia descreve as tarefas operacionais críticas, os requisitos de monitoramento e os procedimentos de emergência para manter a plataforma Stellaro DeFi durante as operações na Testnet.

---

## 1. MONITORAMENTO E ALERTAS

### Métricas Críticas (Prometheus/Grafana)
- **Total Value Locked (TVL):** Monitore quedas súbitas (>10% em 1h).
- **Utilização do Pool:** Alerte se >90% (indica aperto de liquidez).
- **Latência do Oráculo:** Alerte se os preços do Reflector estiverem desatualizados (>5 minutos).
- **Taxa de Sucesso de Transações:** Alerte se >5% das transações Soroban falharem.
- **Verificação de Provas ZK:** Monitore altas taxas de falha (potencial problema no circuito).

### Alertas (Slack/PagerDuty)
- **Security Lock Acionado:** Notificação imediata se o `RiskLock` congelar uma conta.
- **Falha de Liquidação:** Alerte se o LTV de uma posição for violado mas a liquidação falhar.
- **Desvio de Tesouraria:** Alerte se a alocação da tesouraria desviar >5% da meta.

---

## 2. GESTÃO DE CHAVES (HSM E ROTAÇÃO)

### Chaves de Admin
- **Chave Admin da Testnet:** Deve ser armazenada em um hardware security module (HSM) ou multi-sig.
- **Política de Rotação:**
  - Rotacionar API Keys (PIX/Card) a cada 90 dias.
  - Rotacionar secrets JWT de infraestrutura a cada 180 dias.
  - Realizar uma rotação "Fire Drill" da chave Admin Soroban anualmente.

---

## 3. COMPLIANCE E AML

### Tarefas Diárias
- Revisar transações PIX/Card sinalizadas no Admin Dashboard.
- Auditar os logs de AML Screening em busca de falsos positivos.
- Atualizar a "Internal Blocklist" com base nos últimos relatórios de segurança do setor.

### Tarefas Semanais
- Relatório de conciliação: STLT emitidos na Stellar vs. Reservas bancárias (PIX/Cards).
- Auditoria de verificação KYC: Garantir que os dados do sumsub correspondam aos perfis internos.

---

## 4. PROCEDIMENTOS DE EMERGÊNCIA (Resposta a Incidentes)

### Nível 1: Bug em Smart Contract
1. **Congelar:** Use `risklock` para congelar todas as interações críticas com contratos.
2. **Corrigir:** Desenvolver e testar a correção na Testnet.
3. **Atualizar:** Use `governance` (DAO) para atualizar o WASM do contrato.
4. **Descongelar:** Restaurar as operações após a verificação.

### Nível 2: Falha de Oráculo
1. **Circuit Breaker:** O serviço de risco determinístico (`RiskGuardian`) deve mudar automaticamente para o "Safety Mode" (aprovação manual para todas as trades).
2. **Entrada Manual de Preço:** Use chaves de admin para enviar preços temporários se o Reflector estiver fora do ar.

### Nível 3: Crise de Liquidez
1. **Ajuste de Taxa de Juros:** A DAO deve votar para aumentar as taxas de empréstimo e atrair credores.
2. **Injeção de Tesouraria:** O `TreasuryManager` deve liquidar ativos secundários para fornecer liquidez ao pool.

---

## 5. ESCALA E PERFORMANCE

- **Monitoramento de TPS:** Monitore a performance do `BatchExecutor`. Se a latência média for > 10s, aumente a quantidade de réplicas do cluster.
- **Database Vacuum:** Execute vacuum semanalmente no PostgreSQL para otimizar as consultas de audit log.
- **Redis Eviction:** Monitore o uso de memória do Redis; garanta que o TTL seja respeitado para tokens de sessão.

---

**Equipe de Operações Stellaro**  
*Suporte ao Vivo na Testnet: 24/7*

---

English version: [POST_LAUNCH_OPERATIONS.md](POST_LAUNCH_OPERATIONS.md)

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
