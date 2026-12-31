# Etapa 06 — Infra, DevOps e Operações

## O que ler primeiro
- `docker-compose.yml` — orquestração de containers (se aplicável)
- `infra/` — arquivos de implantação (Kubernetes, Soroban)
- `scripts/` — scripts utilitários de ops
- `tools/` — ferramentas locais de desenvolvimento
- `monitoring/` — dashboards e configuração de monitoramento
- `load-tests/` — suite de testes de carga (k6)

## O que esta etapa cobre
- `infra/deploy_soroban.sh` — deploy de contratos Soroban
- `infra/k8s/` — manifests Kubernetes (agents, backend, database, frontend)
- `infra/prometheus/prometheus.yml` — configuração do Prometheus
- `monitoring/grafana-dashboard.json` — dashboard do Grafana
- `scripts/` — scripts de ops: verificação bilíngue de docs, readiness financial, gera pares de docs, etc.
- `tools/` — ferramentas locais: doctor, port help, preflight, status, stress test, build de circuitos ZK
- `load-tests/` — k6 scenario, performance suite, guia de testes

## Como trabalhar nesta etapa
- `docker-compose up` para subir serviços locais
- Scripts de ops Python (ex: `check-docs-bilingual.py`, `generate-doc-pairs.py`)
- Testes de carga: k6 (`load-tests/k6-scenario.js`)

## Onde fica o resto
- Contratos Soroban (deploy): `02-smart-contracts/`
- Backend: `03-backend/`
- Frontend: `04-frontend/`
- Documentação: `07-docs/`