# Etapa 02 — Smart Contracts (Soroban)

## O que ler primeiro
- `README.md` na raiz de `contracts/` (se existir) — catálogo dos contratos
- Qualquer `contracts/*/src/lib.rs` — ponto de entrada de cada contrato

## O que esta etapa cobre
- 26 contratos Soroban (Rust + soroban-sdk)
- Fase 2: hardening de 19 contratos (conforme CLAUDE.md do projeto)
- Contratos ao vivo na rede pública de produção (v4.0.0, 19 IDs registrados em `docs/pre-producao/`)
- Testnet vs rede pública de produção — banners BLOCKED em docs do rede pública de produção (histórico apenas, Testnet-only)

## Como testar nesta etapa
- `cargo test --workspace --lib`
- `cargo clippy --workspace --all-targets -- -D warnings`
- `stellar contract build` (requer target `wasm32-unknown-unknown`)

## ⚠️ Regras de segurança (irreversível)
- `stellar contract deploy` / `stellar contract upgrade` exigem aprovação explícita do usuário
- Nenhuma transação on-chain sem aprovação prévia
- rede pública de produção docs marcados como BLOCKED/histórico — Testnet-only

## Onde fica o resto
- Backend que consome esses contratos: `03-backend/`
- Frontend que assina transações: `04-frontend/`
- Documentação dos contratos rede pública de produção: `07-docs/pre-producao/`