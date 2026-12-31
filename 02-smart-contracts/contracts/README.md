# Smart Contracts Workspace

## Overview

This workspace contains Stellaro's contract modules and supporting scripts.

## Contract Domains

- Governance and DAO controls
- Treasury and vault management
- Lending and risk management
- Stablecoin and payment mechanisms
- Verification and registry components

## Build, Test and Deploy Flow

```mermaid
flowchart TD
  CODE["Contract source change"] --> FMT["cargo fmt --check"]
  FMT --> CLIPPY["cargo clippy --workspace --all-targets"]
  CLIPPY --> TEST["cargo test --workspace · 19 crates"]
  TEST --> WASM["cargo build --release --target wasm32v1-none"]
  WASM --> DEPLOY["deploy-testnet.sh · Stellar CLI identity"]
  DEPLOY --> MANIFEST["testnet-latest.json + release manifest"]
  MANIFEST --> REGISTRY["Docs registry · Stellar Expert + SHA-256"]
  REGISTRY --> GATE{"Independent external audit"}
  GATE -- "Pending" --> BLOCK["Production gated by external audit"]
```

## Development Flow

1. Build contract modules.
2. Run unit and integration tests.
3. Validate deployment artifacts.
4. Execute network-specific deployment scripts.

## Safety Practices

- Enforce strict authorization checks
- Prefer explicit state transition validation
- Keep upgrade and migration procedures documented

## Deployment Notes

Testnet deployments must use the Stellar Testnet network profile and passphrase mapping (`Test SDF Network ; September 2015`).
