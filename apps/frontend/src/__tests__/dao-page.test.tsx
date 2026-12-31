import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

const { getDaoOverview } = vi.hoisted(() => ({
  getDaoOverview: vi.fn(),
}));

vi.mock('next/image', () => ({
  // eslint-disable-next-line @next/next/no-img-element
  default: (props: { alt?: string; src?: string }) => <img alt={props.alt ?? ''} src={props.src ?? ''} />,
}));

vi.mock('@/lib/v4', () => ({
  getDaoOverview,
}));

vi.mock('@/app/dao/DaoGovernanceDashboard', () => ({
  default: (props: { initialProposals: Array<Record<string, unknown>> }) => (
    <div>
      <div>DaoGovernanceDashboard Mock</div>
      <pre data-testid="dao-proposals-json">{JSON.stringify(props.initialProposals)}</pre>
    </div>
  ),
}));

import DaoPage from '@/app/dao/page';

describe('DaoPage', () => {
  it('loads DAO overview without injecting mock proposals', async () => {
    getDaoOverview.mockResolvedValue({ proposals: [] });

    const Page = await DaoPage();
    render(Page);

    expect(getDaoOverview).toHaveBeenCalledWith({ page: 1, pageSize: 5 });
    expect(screen.getByAltText('Stellaro background')).toBeInTheDocument();
    expect(screen.getByText('DaoGovernanceDashboard Mock')).toBeInTheDocument();

    const payload = screen.getByTestId('dao-proposals-json').textContent ?? '';
    expect(payload).toBe('[]');
  });
});
