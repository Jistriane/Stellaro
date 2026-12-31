# EXCEPTIONAL FRONTEND PROMPT — STELLARO (v2 — 3 Deliverables + SCF Build Award)

> **Mandatory prerequisite:** apply `stellaro-v2.patch.md` before running this prompt.

Upgrade `apps/frontend` (Next.js 16 + React 19 + `next-intl` + Vitest) for the **Instawards demo** and **SCF Build Award** submission:
1. Clear the 392 baseline hardcoded strings flagged by `scripts/check-hardcoded-strings.mjs` while keeping 100% pt-BR/en parity.
2. Polish the guided 3-deliverable Testnet journey (`Synthetic CPF + Passkey -> Stub PIX Anchor -> STLT-BRL -> Deterministic loans_pool credit`) with live Stellar Expert Testnet links.
3. Add a pre-sign simulation modal showing `Stellar Testnet`, Contract ID, method, amount, and estimated fee.
4. Add persistent `Dark | Light` toggle beside `LanguageSwitcher`, WCAG AA contrast, and `prefers-reduced-motion`.
5. Add Playwright visual regression for `/`, `/login`, `/stablecoin`, `/loans`, `/wallet` in `pt-BR` and `en`.
6. Final gate: `check-i18n-parity.mjs`, `check-hardcoded-strings.mjs`, `tsc --noEmit`, `eslint`, `vitest`, and `next build` all exit 0 with 0 errors and 0 warnings.
