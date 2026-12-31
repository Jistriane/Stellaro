import React from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Clock3, RefreshCcw } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { OperationalOrderDetailModal } from '../components/OperationalOrderDetailModal';
import {
  getExchangeOrder,
  getUnifiedHistory,
  retrySettlement,
  startSupportChat,
} from '../lib/backend';
import {
  getOperationalMetadata,
  getOperationalNextActionHint,
  getOperationalSettlements,
  getOperationalTimeline,
  getOperationalTravelRuleBadgeText,
  getSettlementFailureSummary,
  hasOperationalActiveFlow,
} from '../lib/operational-order';
import { theme } from '../lib/theme';
import { useMobileI18n } from '../lib/use-mobile-i18n';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import type {
  ExchangeOrder,
  HistoryItem,
  ProviderStatus,
} from '../lib/domain';
import { getErrorMessage } from '../lib/errors';

type HistoryNavigation = {
  navigate: (screen: string, params?: Record<string, unknown>) => void;
};

export default function History() {
  const navigation = useNavigation() as unknown as HistoryNavigation;
  const { t, locale } = useMobileI18n();
  const [loading, setLoading] = React.useState(true);
  const [refreshing, setRefreshing] = React.useState(false);
  const [items, setItems] = React.useState<HistoryItem[]>([]);
  const [providers, setProviders] = React.useState<Record<string, ProviderStatus> | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [detailVisible, setDetailVisible] = React.useState(false);
  const [loadingDetail, setLoadingDetail] = React.useState(false);
  const [selectedOrder, setSelectedOrder] = React.useState<ExchangeOrder | null>(null);
  const [selectedSourceItem, setSelectedSourceItem] = React.useState<HistoryItem | null>(null);
  const [retryingSettlementId, setRetryingSettlementId] = React.useState<string | null>(null);

  const load = React.useCallback(async (mode: 'load' | 'refresh' = 'load') => {
    try {
      if (mode === 'load') setLoading(true);
      if (mode === 'refresh') setRefreshing(true);
      setError(null);
      const response = await getUnifiedHistory(30);
      setItems(Array.isArray(response.history?.items) ? response.history.items : []);
      setProviders(response.history?.providers ?? null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, t('history.loadFail')));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [t]);

  React.useEffect(() => {
    load();
  }, [load]);

  const renderDetails = React.useCallback((item: HistoryItem) => {
    if (item.type === 'order') {
      const trBadge = getOperationalTravelRuleBadgeText(
        item.data?.metadata?.travelRule,
        t,
      );
      return `${item.data?.amountIn ?? '-'} -> ${item.data?.amountOut ?? t('history.pending')} · ${t('history.route')} ${item.data?.route ?? t('common.na')}${trBadge ? ` · ${trBadge}` : ''}`;
    }
    if (item.type === 'settlement') {
      const trBadge = getOperationalTravelRuleBadgeText(
        item.data?.metadata?.travelRule,
        t,
      );
      return `${item.data?.asset ?? '-'} · ${item.data?.txHash ? `tx ${String(item.data.txHash).slice(0, 10)}...` : t('history.awaitingBroadcast')}${trBadge ? ` · ${trBadge}` : ''}`;
    }
    if (item.type === 'pix_deposit' || item.type === 'pix_withdrawal') {
      return `BRL ${item.data?.amount ?? '-'}`;
    }
    if (item.type === 'support') {
      return item.data?.subject ?? t('history.assistiveConversation');
    }
    return null;
  }, [t]);

  const isOperationalItem = React.useCallback((item: HistoryItem) => {
    return item?.type === 'order' || item?.type === 'settlement';
  }, []);

  const loadOrderDetail = React.useCallback(async (orderId: string) => {
    setLoadingDetail(true);
    try {
      const response = await getExchangeOrder(orderId);
      setSelectedOrder(response.order ?? null);
      return response.order ?? null;
    } finally {
      setLoadingDetail(false);
    }
  }, []);

  const openOperationalDetail = React.useCallback(
    async (item: HistoryItem) => {
      if (!isOperationalItem(item)) return;
      const orderId = item.type === 'order' ? item.id : item.data?.orderId;
      setSelectedSourceItem(item);
      setDetailVisible(true);
      if (!orderId) {
        setSelectedOrder(null);
        return;
      }
      try {
        await loadOrderDetail(orderId);
      } catch (err: unknown) {
        setSelectedOrder(null);
        setError(getErrorMessage(err, t('history.detailFail')));
      }
    },
    [isOperationalItem, loadOrderDetail, t],
  );

  const selectedOrderSettlements = React.useMemo(() => {
    return getOperationalSettlements(selectedOrder);
  }, [selectedOrder]);

  const selectedOrderHasActiveFlow = React.useMemo(() => {
    return hasOperationalActiveFlow(selectedOrder, selectedOrderSettlements);
  }, [selectedOrder, selectedOrderSettlements]);

  React.useEffect(() => {
    if (!detailVisible || !selectedOrderHasActiveFlow || !selectedOrder?.id) return;
    const timer = setInterval(() => {
      loadOrderDetail(selectedOrder.id).catch(() => undefined);
    }, 15000);
    return () => clearInterval(timer);
  }, [detailVisible, loadOrderDetail, selectedOrder, selectedOrderHasActiveFlow]);

  const orderFailureReason = selectedOrder?.complianceBlockReason ?? null;
  const settlementFailureSummary = getSettlementFailureSummary(
    selectedOrderSettlements,
  );
  const operationalMetadata = React.useMemo(() => {
    return getOperationalMetadata(selectedOrder);
  }, [selectedOrder]);

  const orderTimeline = React.useMemo(() => {
    return getOperationalTimeline(selectedOrder, selectedOrderSettlements, t);
  }, [selectedOrder, selectedOrderSettlements, t]);

  const nextActionHint = React.useMemo(() => {
    return getOperationalNextActionHint(
      selectedOrder,
      selectedOrderSettlements,
      selectedOrderHasActiveFlow,
      t,
    );
  }, [selectedOrder, selectedOrderHasActiveFlow, selectedOrderSettlements, t]);

  const handleRetrySettlement = React.useCallback(
    async (settlementId: string) => {
      setRetryingSettlementId(settlementId);
      try {
        await retrySettlement(settlementId);
        if (selectedOrder?.id) {
          await loadOrderDetail(selectedOrder.id);
        }
        await load('refresh');
      } catch (err: unknown) {
        setError(getErrorMessage(err, t('history.retryFail')));
      } finally {
        setRetryingSettlementId(null);
      }
    },
    [load, loadOrderDetail, selectedOrder, t],
  );

  const openSupport = React.useCallback(
    async (params: { subject: string; message: string; draftMessage?: string }) => {
      try {
        const response = await startSupportChat({
          subject: params.subject,
          message: params.message,
        });
        navigation.navigate('Suporte', {
          threadId: response.thread?.id,
          draftSubject: params.subject,
          draftMessage: params.draftMessage,
        });
      } catch (error: unknown) {
        setError(getErrorMessage(error, t('history.supportFail')));
      }
    },
    [navigation, t],
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={() => load('refresh')} />
        }
      >
        <View style={styles.langRow}>
          <LanguageSwitcher />
        </View>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>{t('history.title')}</Text>
            <Text style={styles.subtitle}>
              {t('history.subtitle')}
            </Text>
          </View>
          <TouchableOpacity style={styles.iconButton} onPress={() => load('refresh')}>
            <RefreshCcw size={16} />
          </TouchableOpacity>
        </View>

        {providers ? (
          <View style={styles.providersCard}>
            <Text style={styles.sectionTitle}>{t('history.operationalStatus')}</Text>
            {Object.entries(providers).map(([key, value]) => (
              <View key={key} style={styles.providerRow}>
                <Text style={styles.providerName}>{key}</Text>
                <Text style={styles.providerValue}>
                  {value?.mode ?? t('common.unknown')} {value?.fallbackActive ? `· ${t('common.fallback')}` : `· ${t('common.live')}`}
                </Text>
              </View>
            ))}
          </View>
        ) : null}

        {loading ? (
          <View style={styles.stateCard}>
            <ActivityIndicator color={theme.colors.gold} />
            <Text style={styles.stateText}>{t('history.loadingHistory')}</Text>
          </View>
        ) : null}

        {error ? (
          <View style={styles.stateCard}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        {!loading && !error && items.length === 0 ? (
          <View style={styles.stateCard}>
            <Text style={styles.stateText}>{t('history.noEvents')}</Text>
          </View>
        ) : null}

        {items.map((item) => (
          <TouchableOpacity
            key={`${item.type}-${item.id}`}
            style={styles.card}
            onPress={() => openOperationalDetail(item)}
            disabled={!isOperationalItem(item)}
            activeOpacity={isOperationalItem(item) ? 0.9 : 1}
          >
            <View style={styles.row}>
              <View style={styles.iconWrapper}>
                <Clock3 size={16} />
              </View>
              <View style={styles.meta}>
                <Text style={styles.itemTitle}>{item.summary}</Text>
                <Text style={styles.itemSub}>
                  {String(item.type).toUpperCase()} · {String(item.status)}
                </Text>
                {renderDetails(item) ? (
                  <Text style={styles.itemDetail}>{renderDetails(item)}</Text>
                ) : null}
                {isOperationalItem(item) ? (
                  <Text style={styles.itemAction}>{t('history.openDetail')}</Text>
                ) : null}
              </View>
              <Text style={styles.dateText}>
                {item.createdAt ? new Date(item.createdAt).toLocaleDateString(locale) : '—'}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <OperationalOrderDetailModal
        visible={detailVisible}
        onClose={() => setDetailVisible(false)}
        loading={loadingDetail}
        title={selectedOrder?.pair ?? selectedSourceItem?.summary ?? t('history.event')}
        selectedOrder={selectedOrder}
        selectedOrderSettlements={selectedOrderSettlements}
        selectedOrderHasActiveFlow={selectedOrderHasActiveFlow}
        orderTimeline={orderTimeline}
        nextActionHint={nextActionHint}
        orderFailureReason={orderFailureReason}
        settlementFailureSummary={settlementFailureSummary}
        operationalMetadata={operationalMetadata as Array<[string, unknown]>}
        retryingSettlementId={retryingSettlementId}
        onRefreshOrder={() => {
          if (selectedOrder?.id) {
            loadOrderDetail(selectedOrder.id);
          }
        }}
        onRetrySettlement={handleRetrySettlement}
        onOpenSupport={openSupport}
        emptyStateMessage={t('history.emptyDetail')}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg },
  content: { padding: 20, gap: 16 },
  langRow: { marginBottom: 4 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { color: theme.colors.ink, fontSize: 24, fontFamily: theme.fonts.sansMedium },
  subtitle: { color: theme.colors.inkDim, marginTop: 4, fontSize: 14, fontFamily: theme.fonts.sansLight },
  sectionTitle: { color: theme.colors.ink, fontSize: 16, fontFamily: theme.fonts.sansMedium },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.colors.bg2,
    borderWidth: 1,
    borderColor: theme.colors.rule,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stateCard: {
    backgroundColor: theme.colors.bg2,
    padding: 18,
    borderRadius: theme.radius.card,
    borderWidth: 1,
    borderColor: theme.colors.rule,
    alignItems: 'center',
    gap: 12,
  },
  providersCard: {
    backgroundColor: theme.colors.bg2,
    padding: 16,
    borderRadius: theme.radius.card,
    borderWidth: 1,
    borderColor: theme.colors.rule,
    gap: 10,
  },
  providerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  providerName: {
    color: theme.colors.ink,
    fontSize: 13,
    fontFamily: theme.fonts.mono,
    textTransform: 'uppercase',
  },
  providerValue: {
    color: theme.colors.gold,
    fontSize: 12,
    fontFamily: theme.fonts.sansRegular,
  },
  stateText: { color: theme.colors.inkDim, fontFamily: theme.fonts.sansLight, fontSize: 13 },
  errorText: { color: theme.colors.danger, fontFamily: theme.fonts.sansRegular, fontSize: 13 },
  card: {
    backgroundColor: theme.colors.bg2,
    borderRadius: theme.radius.card,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.colors.rule,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.bg3,
    borderWidth: 1,
    borderColor: theme.colors.rule,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  meta: { flex: 1, marginRight: 12 },
  itemTitle: { color: theme.colors.ink, fontSize: 14, fontFamily: theme.fonts.sansMedium },
  itemSub: { color: theme.colors.inkDim, marginTop: 4, fontSize: 12, fontFamily: theme.fonts.sansLight },
  itemDetail: {
    color: theme.colors.gold,
    marginTop: 6,
    fontSize: 12,
    fontFamily: theme.fonts.sansRegular,
  },
  itemAction: {
    color: theme.colors.inkDim,
    marginTop: 6,
    fontSize: 11,
    fontFamily: theme.fonts.sansLight,
  },
  dateText: { color: theme.colors.gold, fontSize: 12, fontFamily: theme.fonts.mono },
});
