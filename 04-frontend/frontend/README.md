# Frontend Overview

## Stack

- Next.js
- React
- Tailwind CSS

## Routing and i18n Flow

```mermaid
flowchart TD
  R["App Router route"] --> LP["LocaleProvider · pt-BR | en"]
  LP --> MSG["next-intl messages · parity check"]
  LP --> UI["Bilingual UI components"]
  UI --> API["Backend API · NestJS"]
  API --> CHAIN["Stellar Testnet contracts via backend / RPC"]
  UI --> LS["LanguageSwitcher · desktop and mobile"]
```

## Development

1. Work from the monorepo root: `Stellaro/`
2. Install dependencies with `npm install`
3. Validate the environment with `npm run doctor:local-dev`
4. Start the official local stack with `npm run dev:stack`

For the canonical local workflow, use `docs/LOCAL_DEV_MODES.md`.

## Tests

- Unit and integration tests are provided via the repository test scripts.
- Use the project-local test runner to avoid version mismatches.

## Notes

Keep environment variables and runtime locale settings aligned with the documentation index.
