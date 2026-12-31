import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('next/image', () => ({
  // eslint-disable-next-line @next/next/no-img-element
  default: (props: { alt?: string; src?: string }) => <img alt={props.alt ?? ''} src={props.src ?? ''} />,
}));

vi.mock('next/link', () => ({
  default: (props: { href: string; children: React.ReactNode; className?: string }) => (
    <a href={props.href} className={props.className}>{props.children}</a>
  ),
}));

vi.mock('next-intl', () => ({
  useLocale: () => 'en-US',
  useTranslations: () => {
    const translate = ((key: string, values?: Record<string, string | number>) =>
      values ? `${key} ${JSON.stringify(values)}` : key) as ((key: string, values?: Record<string, string | number>) => string) & {
      raw: (key: string) => string[];
    };
    translate.raw = (key: string) => {
      if (key === 'suggestions') {
        return ['pix support', 'card help'];
      }
      return [];
    };
    return translate;
  },
}));

vi.mock('@/hooks/useRealTimeUpdates', () => ({
  useRealTimeUpdates: () => undefined,
}));

vi.mock('@/state/wallet', () => ({
  useWalletStore: (selector: (state: { address: string }) => unknown) => selector({ address: 'GBKGTESTTESTTESTTESTTESTTESTTESTTESTTESTTESTTEST' }),
}));

import ChatPage from '@/app/chat/page';

describe('ChatPage', () => {
  beforeEach(() => {
    Element.prototype.scrollTo = vi.fn();
    // Deterministic stub for the backend /support/chat endpoint used by runSupportAction.
    // Allows the test to observe the busy/"typing" state and the 503 status it asserts.
    globalThis.fetch = vi.fn(async () =>
      new Response(JSON.stringify({ ok: false, status: 503, error: 'support backend unavailable' }), {
        status: 503,
        statusText: 'Service Unavailable',
      }),
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders initial chat state and replies to a quick suggestion', async () => {
    render(<ChatPage />);

    expect(screen.getByText('header_title')).toBeInTheDocument();
    expect(screen.getByText('conversation')).toBeInTheDocument();
    expect(screen.getByText('status_online')).toBeInTheDocument();
    expect(screen.getByText('assistant_started {"name":"GBKGTE…TEST"}')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'pix support' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'card help' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'pix support' }));

    await waitFor(() => {
      expect(screen.getByText('typing')).toBeInTheDocument();
    });
    expect(screen.getAllByText('pix support')).toHaveLength(2);

    await waitFor(() => {
      expect(screen.getByText(/"status": 503/)).toBeInTheDocument();
    });
    expect(screen.getByRole('link', { name: 'links.articles' })).toHaveAttribute('href', '/docs');
  });
});
