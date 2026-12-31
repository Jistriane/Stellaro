import { tMobile } from '../i18n';
import {
  formatOperationalDateTime,
  getOperationalFailureReason,
  getOperationalMetadata,
  getOperationalNextActionHint,
  getOperationalSettlements,
  getOperationalTimeline,
  getOperationalTravelRule,
  getOperationalTravelRuleBadgeText,
  getOperationalTravelRuleBadgeTone,
  getSettlementFailureSummary,
  hasOperationalActiveFlow,
  shortenOperationalValue,
} from '../operational-order';

const order = {
  id: 'ord-1',
  pair: 'BRL/USDT',
  status: 'SETTLING',
  route: 'DIRECT',
  createdAt: '2026-01-01T12:00:00.000Z',
  amountIn: '1000',
  metadata: { travelRule: { status: 'PENDING', reason: 'awaiting' } },
};

describe('operational-order helpers', () => {
  it('formats and shortens values', () => {
    expect(formatOperationalDateTime(null)).toBe('n/a');
    expect(formatOperationalDateTime('2026-01-01T12:00:00.000Z')).toBeTruthy();
    expect(shortenOperationalValue('1234567890abcdef', 4)).toBe('1234...cdef');
    expect(shortenOperationalValue(null)).toBe('n/a');
  });

  it('filters settlements and detects active flows', () => {
    const settlements = [
      { id: 's1', orderId: 'ord-1', status: 'PENDING' },
      { id: 's2', orderId: 'ord-2', status: 'CONFIRMED' },
    ];
    expect(getOperationalSettlements(order, settlements)).toHaveLength(1);
    expect(hasOperationalActiveFlow(order, settlements)).toBe(true);
    expect(hasOperationalActiveFlow({ ...order, status: 'SETTLED' }, [{ status: 'CONFIRMED' }])).toBe(false);
  });

  it('extracts failure reasons and settlement failure summaries', () => {
    const failed = { id: 's1', status: 'FAILED', asset: 'XLM', metadata: { failureReason: 'timeout' } };
    expect(getOperationalFailureReason(failed)).toBe('timeout');
    expect(getSettlementFailureSummary([failed])).toEqual([
      { id: 's1', reason: 'timeout', status: 'FAILED', asset: 'XLM' },
    ]);
  });

  it('extracts operational metadata', () => {
    const metadata = getOperationalMetadata({
      providerOrderRef: 'ref-1',
      quote: { source: 'internal', spreadBps: 12 },
      wallet: { address: 'GABC' },
      metadata: { travelRule: { status: 'CLEARED', reason: 'ok' }, clientRequestId: 'client-1' },
    });
    expect(metadata).toContainEqual(['providerOrderRef', 'ref-1']);
    expect(metadata).toContainEqual(['walletAddress', 'GABC']);
  });

  it('derives travel rule status when absent', () => {
    expect(getOperationalTravelRule({ id: 'o' }, [])).toEqual({
      status: 'NOT_REQUIRED',
      reason: 'no_destination_wallet',
    });
    expect(getOperationalTravelRule(order, [])?.status).toBe('PENDING');
  });

  it('localizes travel rule badges and tones', () => {
    expect(getOperationalTravelRuleBadgeText({ status: 'BLOCKED' }, (key) => tMobile('en', key))).toBe('TR: BLOCKED');
    expect(getOperationalTravelRuleBadgeText({ status: 'BLOCKED' }, (key) => tMobile('pt-BR', key))).toBe('TR: BLOQUEADO');
    expect(getOperationalTravelRuleBadgeTone({ status: 'MANUAL_REVIEW' })).toBe('warning');
    expect(getOperationalTravelRuleBadgeTone({ status: 'CLEARED' })).toBe('ok');
  });

  it('builds a localized timeline', () => {
    const ptTimeline = getOperationalTimeline(order, [], (key) => tMobile('pt-BR', key));
    const enTimeline = getOperationalTimeline(order, [], (key) => tMobile('en', key));
    expect(ptTimeline).toHaveLength(6);
    expect(ptTimeline[0].label).toBe('Ordem submetida');
    expect(enTimeline[0].label).toBe('Order submitted');
    expect(ptTimeline.find((step) => step.key === 'travel_rule')?.state).toBe('active');
  });

  it('localizes next action hints', () => {
    expect(getOperationalNextActionHint(null, [], false, (key) => tMobile('en', key))).toBe(
      'Select an order to track operational progress.',
    );
    const blocked = { ...order, metadata: { travelRule: { status: 'BLOCKED' } } };
    expect(getOperationalNextActionHint(blocked, [], true, (key) => tMobile('pt-BR', key))).toContain(
      'bloqueada',
    );
    expect(
      getOperationalNextActionHint({ ...order, status: 'SETTLED', metadata: {} }, [], false, (key) => tMobile('en', key)),
    ).toBe('Flow completed. Follow only final confirmations and history.');
  });
});
