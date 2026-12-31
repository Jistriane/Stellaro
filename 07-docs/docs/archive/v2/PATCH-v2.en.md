# Patch Application Guide — Stellaro (v2)

**File:** `stellaro-v2.patch.md` (byte-identical to `stellaro-v2.patch`, 5 files, verified with `git apply --3way` exit 0).

## One-Line Commands
- **Apply & validate:**
  `cd /home/jistriane/Stellaro && git apply --3way ~/Downloads/stellaro-v2.patch.md && python3 scripts/check-docs-bilingual.py && (cd contracts && cargo fmt --all -- --check && cargo clippy --workspace --all-targets && cargo test --workspace && cargo build --release --target wasm32v1-none --workspace) && (cd apps/backend && npx prisma generate && npm run build && npm test -- --watchAll=false) && (cd apps/frontend && node scripts/check-i18n-parity.mjs && node scripts/check-hardcoded-strings.mjs && npx tsc --noEmit && npm run lint && npm test && npm run build) && (cd apps/mobile && npm run typecheck && npm run lint && npm test)`
- **Push to `main`:**
  `cd /home/jistriane/Stellaro && gh auth setup-git && git add -A && git commit -m "Stellaro v2: referral_system caller auth, zk_verifier TTL, zero ElizaOS remnants, remove txt patch" && git push origin HEAD:main`
- **Optional full Testnet redeploy:**
  `cd /home/jistriane/Stellaro && (stellar keys address stellaro-testnet-deploy || stellar keys generate stellaro-testnet-deploy --network testnet --fund) && STELLAR_IDENTITY=stellaro-testnet-deploy ./deploy-testnet.sh && cat contracts/deployments/testnet-latest.json`
- **Run continuous-build prompt v2:**
  `cd /home/jistriane/Stellaro && claude "$(cat ~/Downloads/PROMPT-CONTINUOUS-BUILD-v2.en.md)"`
