import { render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LocaleProvider } from '@/providers/LocaleProvider';

const { viewStablecoin, viewLoansPool, getWalletBalances, getContractIds, getHorizonBaseUrl } =
  vi.hoisted(() => ({
    viewStablecoin: vi.fn(),
    viewLoansPool: vi.fn(),
    getWalletBalances: vi.fn(),
    getContractIds: vi.fn(),
    getHorizonBaseUrl: vi.fn(),
  }));

vi.mock('next/image', () => ({
  default: (props: { alt?: string; src?: string }) => (
    <span role="img" aria-label={props.alt ?? ''} data-src={props.src ?? ''} />
  ),
}));

vi.mock('next/link', () => ({
  default: (props: { href: string; children: React.ReactNode }) => (
    <a href={props.href}>{props.children}</a>
  ),
}));

vi.mock('@/hooks/useRealTimeUpdates', () => ({
  useRealTimeUpdates: () => undefined,
}));

vi.mock('@/lib/soroban', () => ({
  viewStablecoin,
  viewLoansPool,
  getWalletBalances,
  getContractIds,
  getHorizonBaseUrl,
}));

import ProfilePage from '@/app/profile/page';
import StablecoinPage from '@/app/stablecoin/page';
import LoansPage from '@/app/loans/page';

describe('Testnet deliverables (frontend)', () => {
  beforeEach(() => {
    viewStablecoin.mockResolvedValue({
      contractId: 'C_STLT_TESTNET',
      symbol: 'STLT',
      asset: 'STLT',
      decimals: 7,
      supply: 4200,
      timestamp: '2026-01-01T00:00:00.000Z',
    });
    viewLoansPool.mockResolvedValue({
      contractId: 'C_LOANSPOOL_TESTNET',
      ltv_bps: 6500,
      interest_bps: 1200,
      max_loan_amount: '100000',
      total_liquidity: '50000',
      timestamp: '2026-01-01T00:00:00.000Z',
    });
    getWalletBalances.mockResolvedValue({ xlm: '100', stlt: '42.5' });
    getContractIds.mockReturnValue({
      STABLECOIN_CONTRACT_ID: 'C_STLT_TESTNET',
      LOANSPOOL_CONTRACT_ID: 'C_LOANSPOOL_TESTNET',
      STELLAR_PUBLIC_KEY: 'G' + 'E'.repeat(55),
    });
    getHorizonBaseUrl.mockReturnValue('https://horizon-testnet.stellar.org');
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.unstubAllGlobals();
  });

  it('1) renders CPF/KYC validation flow with synthetic data', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: RequestInfo | URL) => {
        const url = String(input);
        if (url.endsWith('/auth/me')) {
          return {
            status: 200,
            ok: true,
            json: async () => ({
              user: { name: 'Investidor Sintético', email: 'synthetic@example.test' },
            }),
          } as Response;
        }
        if (url.endsWith('/compliance/kyc/me')) {
          return {
            status: 200,
            ok: true,
            json: async () => ({
              status: 'In review',
              progressPct: 60,
              nextStep: 'Awaiting review',
            }),
          } as Response;
        }
        return { status: 200, ok: true, json: async () => ({ items: [] }) } as Response;
      }),
    );

    render(
      <LocaleProvider initialLocale="pt">
        <ProfilePage />
      </LocaleProvider>,
    );

    await waitFor(() => {
      expect(screen.getByText('Document (CPF or CNPJ)')).toBeInTheDocument();
    });
    const cpfInput = screen.getByText('Document (CPF or CNPJ)').parentElement?.querySelector('input');
    expect(cpfInput).toBeTruthy();
  }, 15000);

  it('2) renders Anchor stub + STLT-BRL stablecoin flow', async () => {
    render(
      <LocaleProvider initialLocale="pt">
        <StablecoinPage />
      </LocaleProvider>,
    );

    await waitFor(() => {
      expect(screen.getAllByText('STLT').length).toBeGreaterThan(0);
    });
    expect(viewStablecoin).toHaveBeenCalled();
  }, 15000);

  it('3) renders deterministic loans_pool simulation flow', async () => {
    render(
      <LocaleProvider initialLocale="pt">
        <LoansPage />
      </LocaleProvider>,
    );

    await waitFor(() => {
      expect(viewLoansPool).toHaveBeenCalled();
    });
    expect(viewLoansPool).toHaveBeenCalledTimes(1);
    expect(getWalletBalances).toHaveBeenCalled();
  }, 15000);
});
