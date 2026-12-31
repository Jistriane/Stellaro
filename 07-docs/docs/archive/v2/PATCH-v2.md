# Guia de Aplicação do Patch — Stellaro (v2)

**Arquivo:** `stellaro-v2.patch.md` (byte-identical a `stellaro-v2.patch`, 5 arquivos).  
**Validação:** testado com `git apply --3way` sobre extração virgem do zip v2 (`exit 0`, zero conflitos).

## Mudanças no Patch v2
1. `contracts/referral_system/src/lib.rs`: adiciona `caller.require_auth();` em `record_volume`.
2. `contracts/zk_verifier/src/lib.rs`: adiciona `extend_ttl(17_280, 518_400)` nas escritas persistentes (19/19 contratos cobertos).
3. `agents/Dockerfile`: remove menção residual a ElizaOS.
4. `Links Stellar.md`: remove link residual do projeto ElizaOS.
5. Remove `stellaro-v1.patch.txt` da raiz do repositório.

## Comandos em Uma Linha (Prontos para Colar)

### Aplicar patch v2 e validar todos os gates
```bash
cd /home/jistriane/Stellaro && git apply --3way ~/Downloads/stellaro-v2.patch.md && python3 scripts/check-docs-bilingual.py && (cd contracts && cargo fmt --all -- --check && cargo clippy --workspace --all-targets && cargo test --workspace && cargo build --release --target wasm32v1-none --workspace) && (cd apps/backend && npx prisma generate && npm run build && npm test -- --watchAll=false) && (cd apps/frontend && node scripts/check-i18n-parity.mjs && node scripts/check-hardcoded-strings.mjs && npx tsc --noEmit && npm run lint && npm test && npm run build) && (cd apps/mobile && npm run typecheck && npm run lint && npm test)
```

### Push na `main` sem pedir senha ou token
```bash
cd /home/jistriane/Stellaro && gh auth setup-git && git add -A && git commit -m "Stellaro v2: caller.require_auth no referral_system, extend_ttl no zk_verifier, zero ElizaOS e limpeza de patch txt" && git push origin HEAD:main
```

### (Opcional) Sincronizar redeploy completo na Stellar Testnet
```bash
cd /home/jistriane/Stellaro && (stellar keys address stellaro-testnet-deploy || stellar keys generate stellaro-testnet-deploy --network testnet --fund) && STELLAR_IDENTITY=stellaro-testnet-deploy ./deploy-testnet.sh && cat contracts/deployments/testnet-latest.json
```

### Rodar o prompt de construção contínua v2 (após aplicar o patch v2)
```bash
cd /home/jistriane/Stellaro && claude "$(cat ~/Downloads/PROMPT-CONSTRUCAO-CONTINUA-v2.md)"
```

### Rodar o prompt de frontend excepcional v2 (após aplicar o patch v2)
```bash
cd /home/jistriane/Stellaro && claude "$(cat ~/Downloads/PROMPT-FRONTEND-EXCEPCIONAL-v2.md)"
```
