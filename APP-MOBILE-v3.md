# Revisão do App Mobile — v3 (31/12/2026)

## Veredito: APROVADO para Stellar Testnet (0 bloqueios)

O aplicativo mobile (`apps/mobile`, Expo 54 + React Native 0.81 + TypeScript 5.9) concluiu todas as correções de segurança e qualidade pendentes da revisão v2.

## 1. Checklist de Segurança e Conformidade

| Item | Estado na v3 | Evidência |
|---|---|---|
| Rede padrão `TESTNET` | **OK** | `signTransaction(xdr, network: 'TESTNET' = 'TESTNET')` rejeita qualquer rede diferente de `TESTNET`. |
| Armazenamento seguro da seed | **OK** | `SecureStore.setItemAsync` com `keychainService: 'stellaro_vault'` e `keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY`. |
| Biometria obrigatória em `getSecretSeed()` | **OK** | `LocalAuthentication.authenticateAsync` exigido antes de ler a seed; zero log da seed. |
| Sem fallback de seed em `localStorage` no web | **CORRIGIDO** | `Platform.OS === 'web'` lança erro explícito orientando o uso de Passkey Wallet no navegador. Zero chamadas a `localStorage`. |
| URL do backend por variável de ambiente | **OK** | Usa `EXPO_PUBLIC_BACKEND_API_URL` via configuração do Expo, sem fallback hardcoded de produção. |
| Suporte bilíngue nas 7 telas | **OK** | `Dashboard`, `Trade`, `Lending`, `Marketplace`, `DAO`, `History` e `Support` usando `src/lib/i18n.ts` e `src/lib/use-mobile-i18n.ts`. |

## 2. Gates do Mobile (executados e verificados)

- `npm run typecheck`: **0 erros** (exit 0).
- `npm run lint`: **0 erros e 0 warnings** (caiu de **195 warnings** na v2 para **0**).
- `npm test`: **5/5 suítes, 20/20 testes verdes** (exit 0).

## 3. Pendências menores (não bloqueantes)

- Teste manual em dispositivo físico iOS/Android com Expo Go ou dev client conectado ao backend local `[VERIFICAR]`.
