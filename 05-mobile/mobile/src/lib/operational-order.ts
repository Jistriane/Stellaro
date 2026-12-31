import { MobileLocale, tMobile } from './i18n';
import type {
  JsonRecord,
  Settlement,
  TravelRule,
} from './domain';

type Translate = (key: string) => string;

const defaultTranslate: Translate = (key) => tMobile('pt-BR', key);

function asRecord(value: unknown): JsonRecord | null {
  return value !== null && typeof value === 'object'
    ? (value as JsonRecord)
    : null;
}

function asString(value: unknown): string | undefined {
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  return undefined;
}

export function formatOperationalDateTime(
  value?: string | Date | null,
  locale: MobileLocale = 'pt-BR',
) {
  if (!value) return 'n/a';
  return new Date(value).toLocaleString(locale);
}

export function shortenOperationalValue(value?: string | null, size = 8) {
  if (!value) return 'n/a';
  if (value.length <= size * 2) return value;
  return `${value.slice(0, size)}...${value.slice(-size)}`;
}

export function getOperationalFailureReason(value: unknown): string | null {
  const record = asRecord(value);
  if (!record) return null;
  const metadata = asRecord(record.metadata);
  const reason =
    metadata?.failureReason ??
    metadata?.reason ??
    record.reason ??
    record.error ??
    null;
  return reason === null || reason === undefined ? null : String(reason);
}

export function getOperationalSettlements(
  order: unknown,
  settlements?: unknown[],
): Settlement[] {
  const orderRecord = asRecord(order);
  if (!orderRecord) return [];
  if (Array.isArray(orderRecord.settlements)) {
    return orderRecord.settlements as Settlement[];
  }
  if (!orderRecord.id || !Array.isArray(settlements)) return [];
  return settlements.filter((item) => {
    const itemRecord = asRecord(item);
    return itemRecord?.orderId === orderRecord.id;
  }) as Settlement[];
}

export function hasOperationalActiveFlow(order: unknown, settlements: unknown[]) {
  const orderRecord = asRecord(order);
  if (!orderRecord) return false;
  const activeOrderStates = ['SUBMITTED', 'ROUTED', 'EXECUTING', 'SETTLING'];
  if (activeOrderStates.includes(String(orderRecord.status ?? ''))) return true;
  return settlements.some((item) => {
    const itemRecord = asRecord(item);
    return ['PENDING', 'BROADCASTED'].includes(String(itemRecord?.status ?? ''));
  });
}

export function getSettlementFailureSummary(settlements: unknown[]) {
  return settlements
    .map((item) => {
      const record = asRecord(item) ?? {};
      return {
        id: asString(record.id) ?? '',
        reason: getOperationalFailureReason(record),
        status: asString(record.status),
        asset: asString(record.asset),
      };
    })
    .filter((item) => item.reason !== null);
}

export function getOperationalMetadata(order: unknown): Array<[string, unknown]> {
  const orderRecord = asRecord(order);
  if (!orderRecord) return [];
  const orderMetadata = asRecord(orderRecord.metadata) ?? {};
  const quote = asRecord(orderRecord.quote) ?? {};
  const quoteMetadata = asRecord(quote.metadata) ?? {};
  const travelRule = asRecord(orderMetadata.travelRule) ?? null;
  const wallet = asRecord(orderRecord.wallet) ?? {};

  const pairs: Array<[string, unknown]> = [
    ['clientRequestId', orderMetadata.clientRequestId],
    ['providerOrderRef', orderRecord.providerOrderRef],
    ['quoteSource', quote.source],
    ['quoteSpreadBps', quote.spreadBps],
    ['quoteProviderRef', quoteMetadata.providerRef],
    ['walletAddress', wallet.address],
    ['travelRuleStatus', travelRule?.status],
    ['travelRuleReason', travelRule?.reason],
  ];

  return pairs.filter(
    ([, value]) => value !== undefined && value !== null && value !== '',
  );
}

export function getOperationalTravelRule(
  order: unknown,
  settlements: unknown[],
): TravelRule | null {
  const orderRecord = asRecord(order) ?? {};
  const orderMetadata = asRecord(orderRecord.metadata) ?? {};
  const fromOrder = asRecord(orderMetadata.travelRule);
  if (fromOrder?.status) return fromOrder as TravelRule;

  const fromSettlement = settlements
    .map((item) => asRecord(item))
    .map((item) => asRecord(item?.metadata))
    .map((metadata) => asRecord(metadata?.travelRule))
    .find((travelRule) => travelRule?.status);

  if (fromSettlement?.status) return fromSettlement as TravelRule;

  const wallet = asRecord(orderRecord.wallet);
  if (!wallet?.address) {
    return {
      status: 'NOT_REQUIRED',
      reason: 'no_destination_wallet',
    };
  }

  return null;
}

export function getOperationalTravelRuleBadgeText(
  travelRule: unknown,
  t: Translate = defaultTranslate,
) {
  const record = asRecord(travelRule);
  const status = String(record?.status ?? '').toUpperCase();
  if (!status) return null;
  if (status === 'CLEARED' || status === 'NOT_REQUIRED') return t('ops.badge.ok');
  if (status === 'PENDING') return t('ops.badge.pending');
  if (status === 'MANUAL_REVIEW') return t('ops.badge.review');
  if (status === 'BLOCKED') return t('ops.badge.blocked');
  return `TR: ${status}`;
}

export function getOperationalTravelRuleBadgeTone(travelRule: unknown) {
  const record = asRecord(travelRule);
  const status = String(record?.status ?? '').toUpperCase();
  if (status === 'CLEARED' || status === 'NOT_REQUIRED') return 'ok';
  if (status === 'PENDING') return 'pending';
  if (status === 'MANUAL_REVIEW') return 'warning';
  if (status === 'BLOCKED') return 'danger';
  return 'neutral';
}

export function getOperationalTimeline(
  order: unknown,
  settlements: unknown[],
  t: Translate = defaultTranslate,
) {
  const orderRecord = asRecord(order);
  if (!orderRecord) return [];
  const orderStatus = asString(orderRecord.status);
  const hasSettlement = settlements.length > 0;
  const hasBroadcastedSettlement = settlements.some((item) => {
    const record = asRecord(item);
    return ['BROADCASTED', 'CONFIRMED'].includes(String(record?.status ?? ''));
  });
  const hasConfirmedSettlement = settlements.some((item) => {
    const record = asRecord(item);
    return record?.status === 'CONFIRMED';
  });
  const hasFailedSettlement = settlements.some((item) => {
    const record = asRecord(item);
    return record?.status === 'FAILED';
  });

  const resolveStepState = (
    done: boolean,
    active: boolean,
    blocked = false,
  ) => {
    if (blocked) return 'blocked';
    if (done) return 'done';
    if (active) return 'active';
    return 'pending';
  };

  const travelRule = getOperationalTravelRule(order, settlements);
  const travelRuleStatus = String(travelRule?.status ?? '');
  const travelRuleIsDone =
    travelRuleStatus === 'CLEARED' || travelRuleStatus === 'NOT_REQUIRED';
  const travelRuleIsBlocked =
    travelRuleStatus === 'BLOCKED' || travelRuleStatus === 'MANUAL_REVIEW';
  const travelRuleIsActive = travelRuleStatus === 'PENDING';
  const providerOrderRef = asString(orderRecord.providerOrderRef);
  const route = asString(orderRecord.route);
  const createdAt = asString(orderRecord.createdAt);

  return [
    {
      key: 'submitted',
      label: t('ops.step.submitted'),
      detail: formatOperationalDateTime(createdAt),
      state: resolveStepState(true, false),
    },
    {
      key: 'routed',
      label: t('ops.step.routed'),
      detail: providerOrderRef
        ? `${t('ops.detail.ref')} ${providerOrderRef}`
        : route ?? t('common.na'),
      state: resolveStepState(
        ['ROUTED', 'EXECUTING', 'SETTLING', 'SETTLED'].includes(orderStatus ?? ''),
        orderStatus === 'SUBMITTED',
        orderStatus === 'FAILED',
      ),
    },
    {
      key: 'travel_rule',
      label: t('ops.step.travelRule'),
      detail: travelRule
        ? `${travelRuleStatus}${travelRule?.reason ? ` · ${travelRule.reason}` : ''}`
        : t('ops.detail.awaitingVerification'),
      state: resolveStepState(
        travelRuleIsDone,
        travelRuleIsActive || (!travelRule && orderStatus !== 'FAILED'),
        travelRuleIsBlocked || orderStatus === 'FAILED',
      ),
    },
    {
      key: 'settlement',
      label: t('ops.step.settlement'),
      detail: hasSettlement
        ? `${settlements.length} ${t('ops.detail.items')}`
        : t('ops.detail.awaitingCreation'),
      state: resolveStepState(
        hasSettlement,
        orderStatus === 'SETTLING' && !hasSettlement,
        orderStatus === 'FAILED',
      ),
    },
    {
      key: 'broadcast',
      label: t('ops.step.broadcast'),
      detail: hasBroadcastedSettlement
        ? t('ops.detail.txSent')
        : hasFailedSettlement
          ? t('ops.detail.sendFailed')
          : t('ops.detail.awaitingSend'),
      state: resolveStepState(
        hasBroadcastedSettlement,
        hasSettlement && !hasBroadcastedSettlement,
        hasFailedSettlement,
      ),
    },
    {
      key: 'confirmed',
      label: t('ops.step.confirmed'),
      detail: hasConfirmedSettlement
        ? t('ops.detail.confirmed')
        : t('ops.detail.awaitingConfirmations'),
      state: resolveStepState(
        orderStatus === 'SETTLED' || hasConfirmedSettlement,
        hasBroadcastedSettlement && !hasConfirmedSettlement,
        orderStatus === 'FAILED',
      ),
    },
  ];
}

export function getOperationalNextActionHint(
  order: unknown,
  settlements: unknown[],
  hasActiveFlow: boolean,
  t: Translate = defaultTranslate,
) {
  const orderRecord = asRecord(order);
  if (!orderRecord) {
    return t('ops.next.select');
  }
  const orderStatus = asString(orderRecord.status);
  const travelRule = getOperationalTravelRule(order, settlements);
  const travelRuleStatus = String(travelRule?.status ?? '');
  if (travelRuleStatus === 'MANUAL_REVIEW') {
    return t('ops.next.manualReview');
  }
  if (travelRuleStatus === 'BLOCKED') {
    return t('ops.next.blocked');
  }
  if (travelRuleStatus === 'PENDING') {
    return t('ops.next.pending');
  }
  if (orderStatus === 'FAILED') {
    return t('ops.next.failed');
  }
  const pendingSettlement = settlements.find((item) => {
    const record = asRecord(item);
    return !record?.txHash && record?.status !== 'CONFIRMED';
  });
  if (pendingSettlement) {
    return t('ops.next.pendingSettlement');
  }
  if (orderStatus === 'SETTLED') {
    return t('ops.next.settled');
  }
  if (hasActiveFlow) {
    return t('ops.next.active');
  }
  return t('ops.next.stalled');
}
