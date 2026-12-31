import { useCallback } from 'react';
import { StellarWallet } from '../lib/stellar-wallet';
import { reportTelemetry } from '../lib/backend';
import type { TelemetryMetadata } from '../lib/domain';

export type TelemetryEventType = 'BIO_SUCCESS' | 'BIO_FAILURE' | 'KYC_BLOCKED' | 'TRADE_START';

export function useTelemetry() {
  const reportEvent = useCallback(async (type: TelemetryEventType, metadata?: TelemetryMetadata) => {
    try {
      const userId = await StellarWallet.getPublicKey();
      await reportTelemetry({
        type,
        userId,
        status: 'reported',
        metadata: { ...metadata, timestamp: new Date().toISOString() },
      });
    } catch {
      // Falha silenciosa para não quebrar a UX do usuário
    }
  }, []);

  return { reportEvent };
}
