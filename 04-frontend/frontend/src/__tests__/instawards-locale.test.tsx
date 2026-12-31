import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LocaleProvider, useAppLocale } from '@/providers/LocaleProvider';
import TestnetStubBanner from '@/components/TestnetStubBanner';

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

vi.mock('@/store/app', () => ({
  useAppStore: (selector: (state: Record<string, unknown>) => unknown) =>
    selector({
      setLoggedIn: vi.fn(),
      setBalances: vi.fn(),
      pushEvent: vi.fn(),
      auth: { loggedIn: false },
      balances: {},
      setBalancesState: vi.fn(),
    }),
}));

vi.mock('@/state/wallet', () => ({
  useWalletStore: (selector: (state: Record<string, unknown>) => unknown) =>
    selector({
      address: undefined,
      connected: false,
      network: 'testnet',
      refreshBalance: vi.fn(),
      available: [],
      refreshAvailable: vi.fn(),
    }),
}));

import LoginPage from '@/app/login/page';
import StablecoinPage from '@/app/stablecoin/page';
import LoansPage from '@/app/loans/page';

function LocaleToggle() {
  const { setLocale } = useAppLocale();
  return (
    <button type="button" onClick={() => setLocale('en')}>
      switch-to-en
    </button>
  );
}

describe('Instawards deliverables locale coverage (pt-BR / en)', () => {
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
      ltv_bps: 6000,
      interest_bps: 1200,
      accounts: 2,
      total_deposits: '1000',
      total_borrowed: '400',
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
    window.localStorage.clear();
    document.cookie = 'NEXT_LOCALE=; max-age=0; path=/';
    document.documentElement.lang = 'pt-BR';
  });

  it('switches the Testnet and stub banners between pt-BR and en', () => {
    render(
      <LocaleProvider initialLocale="pt">
        <LocaleToggle />
        <TestnetStubBanner />
      </LocaleProvider>,
    );

    expect(screen.getByTestId('testnet-banner')).toHaveTextContent('Stellar Testnet');
    expect(screen.getByTestId('testnet-banner')).toHaveTextContent('Ambiente exclusivo de testes');
    expect(screen.getByTestId('stub-banner')).toHaveTextContent('Modo stub ativo');

    fireEvent.click(screen.getByRole('button', { name: 'switch-to-en' }));

    expect(screen.getByTestId('testnet-banner')).toHaveTextContent('Test-only environment');
    expect(screen.getByTestId('stub-banner')).toHaveTextContent('Stub mode active');
  }, 15000);

  it('deliverable 1: renders login/passkey copy and banner in pt-BR and en', () => {
    const { unmount } = render(
      <LocaleProvider initialLocale="pt">
        <LoginPage />
      </LocaleProvider>,
    );
    expect(screen.getByText('Identidade, DeFi e compliance no Soroban')).toBeInTheDocument();
    expect(screen.getByText('Autenticação sem senha com fluxo WebAuthn e recuperação por e-mail.')).toBeInTheDocument();
    expect(screen.getByTestId('testnet-banner')).toHaveTextContent('Stellar Testnet');
    unmount();

    render(
      <LocaleProvider initialLocale="en">
        <LoginPage />
      </LocaleProvider>,
    );
    expect(screen.getByText('Identity, DeFi and compliance on Soroban')).toBeInTheDocument();
    expect(screen.getByText('Passwordless authentication with WebAuthn flow and email recovery.')).toBeInTheDocument();
    expect(screen.getByTestId('stub-banner')).toHaveTextContent('Stub mode active');
  }, 15000);

  it('deliverable 2: renders stablecoin header/decimals and banner in pt-BR and en', async () => {
    const { unmount } = render(
      <LocaleProvider initialLocale="pt">
        <StablecoinPage />
      </LocaleProvider>,
    );
    await waitFor(() => {
      expect(screen.getByText('Decimais:')).toBeInTheDocument();
    });
    expect(viewStablecoin).toHaveBeenCalled();
    expect(screen.getByTestId('testnet-banner')).toHaveTextContent('Rede ativa: Stellar Testnet');
    unmount();

    render(
      <LocaleProvider initialLocale="en">
        <StablecoinPage />
      </LocaleProvider>,
    );
    await waitFor(() => {
      expect(screen.getByText('Decimals:')).toBeInTheDocument();
    });
    expect(screen.getByTestId('stub-banner')).toHaveTextContent('Stub mode active');
  }, 15000);

  it('deliverable 3: renders loans deterministic notes and banner in pt-BR and en', async () => {
    const { unmount } = render(
      <LocaleProvider initialLocale="pt">
        <LoansPage />
      </LocaleProvider>,
    );
    await waitFor(() => {
      expect(viewLoansPool).toHaveBeenCalled();
      expect(screen.getByText(/Operações de contratação e acompanhamento/)).toBeInTheDocument();
    });
    expect(screen.getByTestId('testnet-banner')).toHaveTextContent('Ambiente exclusivo de testes');
    unmount();

    render(
      <LocaleProvider initialLocale="en">
        <LoansPage />
      </LocaleProvider>,
    );
    await waitFor(() => {
      expect(screen.getByText(/Contracting and tracking operations/)).toBeInTheDocument();
    });
    expect(screen.getByTestId('stub-banner')).toHaveTextContent('Stub mode active');
  }, 15000);
});
