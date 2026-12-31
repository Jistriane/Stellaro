#!/usr/bin/env bash
set -euo pipefail

# ============================================================================
# Stellaro — Instawards SOW deliverables verification (Stellar Testnet only)
# ============================================================================
# Default mode (EXECUTE=0): read-only simulations against the deployed Testnet
# contracts in contracts/deployments/testnet-latest.json. No transaction is sent.
# Evidence mode (EXECUTE=1): sends the mint/burn and boundary borrow calls using
# the configured STELLAR_IDENTITY alias. Run by the founder only.
# ============================================================================

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
MANIFEST="${ROOT_DIR}/contracts/deployments/testnet-latest.json"
RPC_URL="${SOROBAN_RPC_URL:-https://soroban-testnet.stellar.org}"
PASSPHRASE="Test SDF Network ; September 2015"
IDENTITY="${STELLAR_IDENTITY:-stellaro-testnet-deploy}"
EXECUTE="${EXECUTE:-0}"
EXPLORER="https://stellar.expert/explorer/testnet"
COLLATERAL="${COLLATERAL:-1000000000}"
MINT_AMOUNT="${MINT_AMOUNT:-1000000}"
BURN_AMOUNT="${BURN_AMOUNT:-500000}"
RISK_BPS="${RISK_BPS:-1000}"

CLI=""
if command -v stellar >/dev/null 2>&1; then
  CLI="stellar"
elif command -v soroban >/dev/null 2>&1; then
  CLI="soroban"
else
  echo "ERROR: neither 'stellar' nor 'soroban' CLI found in PATH."
  exit 1
fi

command -v python3 >/dev/null 2>&1 || { echo "ERROR: python3 not found."; exit 1; }
[[ -f "$MANIFEST" ]] || { echo "ERROR: manifest not found: $MANIFEST"; exit 1; }

if ! ADDRESS="$("$CLI" keys address "$IDENTITY" 2>/dev/null)"; then
  echo "ERROR: STELLAR_IDENTITY '$IDENTITY' not found."
  echo "Create/import a Testnet identity first, e.g.: $CLI keys generate <alias> --network testnet --fund"
  exit 1
fi

contract_id() {
  python3 - "$MANIFEST" "$1" <<'PY'
import json, sys
manifest, name = sys.argv[1], sys.argv[2]
data = json.load(open(manifest, encoding="utf-8"))
print(data["contracts"][name]["id"])
PY
}

STABLE_ID="$(contract_id stablecoin)"
LOANS_ID="$(contract_id loans_pool)"
VC_ID="$(contract_id vc_registry)"
RISKLOCK_ID="$(contract_id risklock)"

invoke() {
  local send_flag="$1"
  local contract="$2"
  shift 2
  "$CLI" contract invoke \
    --id "$contract" \
    --source-account "$IDENTITY" \
    --rpc-url "$RPC_URL" \
    --network-passphrase "$PASSPHRASE" \
    --send "$send_flag" \
    -- "$@"
}

first_int() {
  python3 -c 'import re,sys; m=re.findall(r"\d+", sys.stdin.read()); print(m[0] if m else "0")'
}

echo "== Stellaro Instawards SOW verification (Stellar Testnet) =="
echo "Identity alias: ${IDENTITY}"
echo "Account:        ${ADDRESS}"
echo "Mode:           $([[ "$EXECUTE" == "1" ]] && echo 'EXECUTE=1 (sends transactions)' || echo 'simulation only (no transactions sent)')"
echo "Manifest:       ${MANIFEST}"
echo

echo "--- Official Testnet contracts ---"
for pair in "stablecoin:${STABLE_ID}" "loans_pool:${LOANS_ID}" "vc_registry:${VC_ID}" "risklock:${RISKLOCK_ID}"; do
  name="${pair%%:*}"
  cid="${pair#*:}"
  echo "${name}: ${cid}"
  echo "  ${EXPLORER}/contract/${cid}"
done
echo

echo "--- Deliverable 1: synthetic CPF off-chain + Passkey wallet (Testnet) ---"
echo "Account explorer: ${EXPLORER}/account/${ADDRESS}"
echo "Note: synthetic CPF is validated off-chain by the backend stub (KYC_PROVIDER_MODE=stub); no PII is written on-chain."
if balance_out="$(invoke no "$STABLE_ID" balance_of --owner "$ADDRESS" 2>&1)"; then
  echo "stablecoin.balance_of(account) = $(printf '%s' "$balance_out" | tr -d '\r' | tail -n 1)"
else
  echo "WARN: could not simulate stablecoin balance_of (continuing):"
  echo "$balance_out" | tail -n 3
fi
echo

echo "--- Deliverable 2: Anchor stub PIX -> STLT-BRL mint/burn (Testnet) ---"
echo "Founder evidence steps: run /pix deposit stub, then capture mint/burn transaction hashes."
if [[ "$EXECUTE" == "1" ]]; then
  echo "Sending mint_guarded amount=${MINT_AMOUNT} ..."
  invoke yes "$STABLE_ID" mint_guarded --caller "$ADDRESS" --to "$ADDRESS" --amount "$MINT_AMOUNT" --current_risk_bps "$RISK_BPS"
  echo "Sending burn amount=${BURN_AMOUNT} ..."
  invoke yes "$STABLE_ID" burn --caller "$ADDRESS" --from "$ADDRESS" --amount "$BURN_AMOUNT"
  echo "Record the transaction hashes above in the Stellar Expert Testnet URLs below."
else
  if mint_sim="$(invoke no "$STABLE_ID" mint_guarded --caller "$ADDRESS" --to "$ADDRESS" --amount "$MINT_AMOUNT" --current_risk_bps "$RISK_BPS" 2>&1)"; then
    echo "mint_guarded simulation OK (amount=${MINT_AMOUNT}, risk_bps=${RISK_BPS})"
  else
    echo "WARN: mint_guarded simulation failed (identity may not be admin or state differs):"
    echo "$mint_sim" | tail -n 3
  fi
  if burn_sim="$(invoke no "$STABLE_ID" burn --caller "$ADDRESS" --from "$ADDRESS" --amount "$BURN_AMOUNT" 2>&1)"; then
    echo "burn simulation OK (amount=${BURN_AMOUNT})"
  else
    echo "WARN: burn simulation requires existing balance from a prior mint; founder captures it in EXECUTE=1 mode."
  fi
fi
echo "Stablecoin contract: ${EXPLORER}/contract/${STABLE_ID}"
echo "Mint transaction link template: ${EXPLORER}/tx/<MINT_TX_HASH>"
echo "Burn transaction link template: ${EXPLORER}/tx/<BURN_TX_HASH>"
echo

echo "--- Deliverable 3: deterministic on-chain credit in loans_pool (Testnet) ---"
PARAMS_OUT="$(invoke no "$LOANS_ID" params 2>&1 || true)"
read -r LTV_BPS INTEREST_BPS < <(printf '%s' "$PARAMS_OUT" | python3 -c 'import re,sys; n=[int(x) for x in re.findall(r"\d+", sys.stdin.read())]; print((n[0] if n else 0), (n[1] if len(n)>1 else 0))')
MAX_BORROW="$(python3 -c 'import sys; print(int(sys.argv[1]) * int(sys.argv[2]) // 10000)' "$COLLATERAL" "$LTV_BPS")"
CUR_POS="$(invoke no "$LOANS_ID" position --borrower "$ADDRESS" 2>&1 | first_int || echo 0)"
REMAINING="$(python3 -c 'import sys; v=int(sys.argv[1])-int(sys.argv[2]); print(v if v>0 else 0)' "$MAX_BORROW" "$CUR_POS")"

echo "params(): ltv_bps=${LTV_BPS}, interest_bps=${INTEREST_BPS}"
echo "collateral_value=${COLLATERAL} -> max_borrow=${MAX_BORROW}"
if [[ "$LTV_BPS" == "0" ]]; then
  echo "WARN: loans_pool ltv_bps=0 (fresh deployment may not be initialized). Initialize it before capturing approved boundary evidence."
fi
echo "current position=${CUR_POS} -> boundary amount=${REMAINING}, overflow amount=$((REMAINING + 1))"

if vc_out="$(invoke no "$VC_ID" has_valid_vc --user "$ADDRESS" 2>&1)"; then
  echo "vc_registry.has_valid_vc(account) = $(printf '%s' "$vc_out" | tr -d '\r' | tail -n 1)"
else
  echo "WARN: could not simulate vc_registry.has_valid_vc (continuing):"
  echo "$vc_out" | tail -n 3
fi

if [[ "$EXECUTE" == "1" ]]; then
  if [[ "$REMAINING" == "0" ]]; then
    echo "ERROR: boundary amount is 0. Initialize loans_pool, grant a valid VC and deposit pool liquidity before EXECUTE=1."
    exit 1
  fi
  echo "Sending approved boundary borrow amount=${REMAINING} ..."
  invoke yes "$LOANS_ID" borrow --borrower "$ADDRESS" --amount "$REMAINING" --collateral_value "$COLLATERAL"
  echo "Attempting denied boundary borrow amount=$((REMAINING + 1)) (expected rejection)..."
  if invoke no "$LOANS_ID" borrow --borrower "$ADDRESS" --amount "$((REMAINING + 1))" --collateral_value "$COLLATERAL" >/tmp/stellaro-boundary-denied.out 2>&1; then
    echo "ERROR: boundary overflow unexpectedly passed simulation."
    exit 1
  else
    echo "Boundary overflow rejected as expected (artifact: /tmp/stellaro-boundary-denied.out)."
  fi
else
  if [[ "$REMAINING" != "0" ]] && invoke no "$LOANS_ID" borrow --borrower "$ADDRESS" --amount "$REMAINING" --collateral_value "$COLLATERAL" >/dev/null 2>&1; then
    echo "approved boundary borrow simulation OK (amount=${REMAINING})"
  else
    echo "WARN: approved boundary borrow simulation failed (initialize loans_pool, register a valid VC for the account and ensure pool liquidity)."
  fi
  if invoke no "$LOANS_ID" borrow --borrower "$ADDRESS" --amount "$((REMAINING + 1))" --collateral_value "$COLLATERAL" >/dev/null 2>&1; then
    echo "WARN: boundary overflow simulation passed unexpectedly; confirm deferred state and VC/liquidity."
  else
    echo "denied boundary borrow simulation rejected as expected (amount=$((REMAINING + 1)))"
  fi
fi
echo "Loans pool contract: ${EXPLORER}/contract/${LOANS_ID}"
echo "VC registry contract: ${EXPLORER}/contract/${VC_ID}"
echo "Approved transaction link template: ${EXPLORER}/tx/<APPROVED_TX_HASH>"
echo "Denied boundary evidence link template: ${EXPLORER}/tx/<DENIED_TX_HASH>"
echo
echo "Done. Fill docs/INSTAWARDS_EVIDENCE.md and docs/INSTAWARDS_EVIDENCE.pt-BR.md with the captured links."
