#!/usr/bin/env bash
set -euo pipefail

# ============================================================================
# Stellaro — Clean Redeploy on Stellar Testnet (Idempotent + Manifest SHA256)
# ============================================================================
# Pre-requisites:
#   - stellar CLI >= 23 (recommended 30.0.1) or soroban CLI in PATH
#   - rustup target add wasm32v1-none
#   - funded identity configured via: stellar keys generate <ALIAS> --network testnet --fund
# Usage:
#   STELLAR_IDENTITY=stellaro-testnet-deploy ./deploy-testnet.sh
# ============================================================================

CLI=""
if command -v stellar >/dev/null 2>&1; then
  CLI="stellar"
elif command -v soroban >/dev/null 2>&1; then
  CLI="soroban"
else
  echo "ERROR: neither 'stellar' nor 'soroban' CLI found in PATH."
  exit 1
fi

ALIAS="${STELLAR_IDENTITY:-stellaro-testnet-deploy}"
RPC="${SOROBAN_RPC_URL:-https://soroban-testnet.stellar.org}"
PASSPHRASE="Test SDF Network ; September 2015"
ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
CONTRACTS_DIR="$ROOT_DIR/contracts"
WASM_DIR="$CONTRACTS_DIR/target/wasm32v1-none/release"
RELEASE_TS="$(date -u +%Y%m%dT%H%M%SZ)"
DEPLOY_DIR="$CONTRACTS_DIR/deployments/testnet-release-$RELEASE_TS"
mkdir -p "$DEPLOY_DIR"

if ! "$CLI" keys address "$ALIAS" >/dev/null 2>&1; then
  echo "ERROR: identity '$ALIAS' not found. Run: $CLI keys generate $ALIAS --network testnet --fund"
  exit 1
fi

ADMIN="$("$CLI" keys address "$ALIAS")"
echo "CLI: $CLI | Network: Stellar Testnet | Admin: $ADMIN"

echo "Building all 19 Soroban contracts (wasm32v1-none)..."
(cd "$CONTRACTS_DIR" && cargo build --release --target wasm32v1-none --workspace)

CONTRACTS=(
  vc_registry
  risklock
  stablecoin
  zk_verifier
  loans_pool
  portfolio
  governance
  batch_executor
  mev_guard
  rwa_tokenizer
  institutional_vault
  dao_governance
  recurring_payments
  insurance_pool
  bridge_adapter
  rwa_marketplace
  liquid_staking
  multisig_adapter
  referral_system
)

MANIFEST="$DEPLOY_DIR/manifest.json"
echo "{" > "$MANIFEST"
echo "  \"network\": \"testnet\"," >> "$MANIFEST"
echo "  \"rpc_url\": \"$RPC\"," >> "$MANIFEST"
echo "  \"deployer\": \"$ADMIN\"," >> "$MANIFEST"
echo "  \"released_at_utc\": \"$RELEASE_TS\"," >> "$MANIFEST"
echo "  \"contracts\": {" >> "$MANIFEST"

TOTAL=${#CONTRACTS[@]}
IDX=0
for name in "${CONTRACTS[@]}"; do
  IDX=$((IDX + 1))
  WASM="$WASM_DIR/${name}.wasm"
  if [[ ! -f "$WASM" ]]; then
    echo "ERROR: missing $WASM"; exit 1
  fi
  SHA=$(sha256sum "$WASM" | awk '{print $1}')
  echo "[$IDX/$TOTAL] Deploying $name (sha256: ${SHA:0:12}...)..."
  CID="$("$CLI" contract deploy --wasm "$WASM" --source-account "$ALIAS" --rpc-url "$RPC" --network-passphrase "$PASSPHRASE" | tail -n 1 | tr -d '\r\n')"
  COMMA=","
  if [[ $IDX -eq $TOTAL ]]; then COMMA=""; fi
  echo "    \"${name}\": { \"id\": \"${CID}\", \"wasm_sha256\": \"${SHA}\" }${COMMA}" >> "$MANIFEST"
done

echo "  }" >> "$MANIFEST"
echo "}" >> "$MANIFEST"

cp "$MANIFEST" "$CONTRACTS_DIR/deployments/testnet-latest.json"
echo "Done! Manifest written to: $MANIFEST and $CONTRACTS_DIR/deployments/testnet-latest.json"
