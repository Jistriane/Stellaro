jest.mock('expo-constants', () => {
  const expoConfig = { extra: {}, hostUri: undefined };
  return {
    __esModule: true,
    default: { expoConfig },
    expoConfig,
  };
});

jest.mock('react-native', () => ({
  Platform: { OS: 'ios' },
}));

(globalThis as { __DEV__?: boolean }).__DEV__ = false;

import { getBackendConfig } from '../backend';

describe('getBackendConfig', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    const { expoConfig } = require('expo-constants') as { expoConfig: { extra: Record<string, unknown> } };
    delete expoConfig.extra.EXPO_PUBLIC_BACKEND_API_URL;
  });

  it('should read EXPO_PUBLIC_BACKEND_API_URL from expoConfig.extra', () => {
    const { expoConfig } = require('expo-constants') as { expoConfig: { extra: Record<string, unknown> } };
    expoConfig.extra.EXPO_PUBLIC_BACKEND_API_URL = 'https://api.staging.stellaro.io';

    const config = getBackendConfig();

    expect(config.apiBaseUrl).toBe('https://api.staging.stellaro.io');
  });
  it('should not fall back to hardcoded production URL when no API URL is configured', () => {
    const { expoConfig } = require('expo-constants') as { expoConfig: { extra: Record<string, unknown> } };
    delete expoConfig.extra.EXPO_PUBLIC_BACKEND_API_URL;

    expect(() => getBackendConfig()).toThrow(/BACKEND_API_URL|api base url|configurado/i);
  });
});
