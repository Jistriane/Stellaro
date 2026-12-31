import * as LocalAuthentication from 'expo-local-authentication';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { StellarWallet } from '../stellar-wallet';

jest.mock('expo-local-authentication', () => ({
  authenticateAsync: jest.fn(),
  hasHardwareAsync: jest.fn().mockResolvedValue(true),
  isEnrolledAsync: jest.fn().mockResolvedValue(true),
}));

const mockedAuthenticate = LocalAuthentication.authenticateAsync as jest.Mock;
const mockedGetItem = SecureStore.getItemAsync as jest.Mock;
const mockedSetItem = SecureStore.setItemAsync as jest.Mock;

describe('StellarWallet.getSecretSeed', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (Platform as { OS: string }).OS = 'ios';
  });

  it('should require biometric authentication before returning the secret seed', async () => {
    mockedAuthenticate.mockResolvedValueOnce({ success: true });
    mockedGetItem.mockResolvedValueOnce('S'.concat('A'.repeat(55)));

    const seed = await StellarWallet.getSecretSeed();

    expect(mockedAuthenticate).toHaveBeenCalledTimes(1);
    expect(seed).toBe('S'.concat('A'.repeat(55)));
  });

  it('should throw when biometric authentication fails', async () => {
    mockedAuthenticate.mockResolvedValueOnce({ success: false, error: 'User cancelled' });

    await expect(StellarWallet.getSecretSeed()).rejects.toThrow(
      'Autenticação biométrica necessária para acessar a chave secreta.'
    );
    expect(mockedAuthenticate).toHaveBeenCalledTimes(1);
  });
});

describe('StellarWallet web hardening', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (Platform as { OS: string }).OS = 'web';
    const storage = new Map<string, string>();
    Object.defineProperty(globalThis, 'window', {
      value: {
        localStorage: {
          getItem: (key: string) => storage.get(key) ?? null,
          setItem: (key: string, value: string) => storage.set(key, value),
        },
      },
      configurable: true,
    });
  });

  afterEach(() => {
    (Platform as { OS: string }).OS = 'ios';
    delete (globalThis as { window?: unknown }).window;
  });

  it('blocks seed creation on web and never touches localStorage or SecureStore', async () => {
    const setSpy = jest.spyOn(window.localStorage, 'setItem');

    await expect(StellarWallet.getOrCreateWallet()).rejects.toThrow(/Passkey Wallet/);
    await expect(StellarWallet.getSecretSeed()).rejects.toThrow(/Passkey Wallet/);

    expect(setSpy).not.toHaveBeenCalled();
    expect(mockedGetItem).not.toHaveBeenCalled();
    expect(mockedSetItem).not.toHaveBeenCalled();
    expect(window.localStorage.getItem('stellaro_wallet_seed')).toBeNull();
  });
});
