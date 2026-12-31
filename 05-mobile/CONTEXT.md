# Etapa 05 — Mobile (React Native / Expo)

## O que ler primeiro
- `src/` — código-fonte do app mobile
- `assets/` — assets (imagens, fontes, etc.)
- `.expo/` — configuração do Expo

## O que esta etapa cobre
- App mobile React Native com Expo
- RootNavigator: navegador de abas inferior com 4 telas (Início, Trade, Histórico, Suporte)
- Autenticação via wallet signature + armazenamento de JWT
- Stellar wallet armazena seed secreta em localStorage na web (sem gate biométrico) — ⚠️ risco de segurança
- Backend client mobile: autentica via wallet signature, armazena JWT com web localStorage fallback
- ESLint flat config (eslint.config.cjs): 0 erros, 201 avisos (workaround para ESLint 9 rejeitar .eslintrc.cjs)
- TypeScript typecheck: passa sem erros
- Jest suite: 2 suites, 4 testes (com avisos de deprecation do ts-jest)

## ⚠️ Regras de segurança
- Seed secreta armazenada em localStorage na web — não é seguro para produção
- Não há gate biométrico para assinatura
- JWT armazenado com fallback localStorage — vulnerável a XSS

## Como trabalhar nesta etapa
- `npx expo start` para iniciar o app em desenvolvimento
- ESLint: usar flat config (`eslint.config.cjs` com `--no-config-lookup`)
- TypeScript: estende `expo/tsconfig.base` com strict mode

## Onde fica o resto
- Backend que autentica o mobile: `03-backend/`