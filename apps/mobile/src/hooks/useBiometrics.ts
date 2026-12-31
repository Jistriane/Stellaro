import * as LocalAuthentication from 'expo-local-authentication';
import { useCallback, useState } from 'react';

export function useBiometrics() {
  const [isCompatible, setIsCompatible] = useState<boolean | null>(null);
  const [isEnrolled, setIsEnrolled] = useState<boolean | null>(null);

  const checkSupport = useCallback(async () => {
    const compatible = await LocalAuthentication.hasHardwareAsync();
    const enrolled = await LocalAuthentication.hasHardwareAsync() && await LocalAuthentication.isEnrolledAsync();
    setIsCompatible(compatible);
    setIsEnrolled(enrolled);
    return { compatible, enrolled };
  }, []);

  const authenticate = useCallback(async (promptMessage: string = 'Autentique-se para continuar') => {
    const { compatible, enrolled } = await checkSupport();

    if (!compatible || !enrolled) {
      return { success: false, error: 'Biometria não disponível ou não configurada.' };
    }

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage,
      fallbackLabel: 'Usar senha',
      disableDeviceFallback: false,
    });

    const error = result.success
      ? undefined
      : 'error' in result
        ? ('error' in result && typeof result.error === 'string' ? result.error : 'Autenticação falhou')
        : 'Autenticação falhou';
    return { success: result.success, error };
  }, [checkSupport]);

  return {
    isCompatible,
    isEnrolled,
    checkSupport,
    authenticate,
  };
}
