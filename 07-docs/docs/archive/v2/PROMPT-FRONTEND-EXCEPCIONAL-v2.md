# PROMPT DE FRONTEND EXCEPCIONAL — STELLARO (v2 — Foco nos 3 Entregáveis + SCF Build Award)

> **Pré-requisito obrigatório:** aplique `stellaro-v2.patch.md` antes de rodar este prompt.

Eleve o frontend web (`apps/frontend`, Next.js 16 + React 19 + `next-intl` + Vitest) de 1060 chaves bilíngues para excelência institucional voltada à demonstração do **Instawards** e candidatura ao **SCF Build Award**:

1. **Zerar os 392 textos fixos baseline** do `scripts/check-hardcoded-strings.mjs` mantendo 100% de paridade em `messages/pt.json` e `messages/en.json`.
2. **Jornada guiada dos 3 Entregáveis em Testnet:** criar/polir o fluxo contínuo `Onboarding (CPF sintético + Passkey) -> Depósito Anchor Stub (PIX simulado -> STLT-BRL) -> Solicitação de Crédito Determinístico (loans_pool)` com links diretos para o Stellar Expert Testnet em cada etapa.
3. **Transparência de simulação pré-assinatura:** antes de assinar via Passkey, Freighter, Ledger ou Albedo, exibir modal mostrando rede (`Stellar Testnet`), Contract ID, método, valor e taxa estimada.
4. **Tema Claro/Escuro + Movimento Reduzido + WCAG AA:** adicionar alternador `Dark | Light` ao lado do `LanguageSwitcher` (`PT-BR | EN`), respeitar `prefers-reduced-motion` e validar contraste >= 4.5:1.
5. **Regressão visual em Playwright** nas telas `/`, `/login`, `/stablecoin`, `/loans` e `/wallet` em `pt-BR` e `en`.
6. **Gate final:** `node scripts/check-i18n-parity.mjs && node scripts/check-hardcoded-strings.mjs && npx tsc --noEmit && npm run lint && npm test && npm run build` com 0 erros e 0 warnings.
