import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { ArrowUpRight, Wallet, ShieldCheck, ArrowDownLeft } from 'lucide-react-native';
import { StellarWallet } from '../lib/stellar-wallet';
import { getHorizonUrl } from '../lib/stellar';
import { getPortfolio } from '../lib/backend';
import { notify } from '../lib/notify';
import { theme } from '../lib/theme';
import { useMobileI18n } from '../lib/use-mobile-i18n';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import type { ExchangeOrder } from '../lib/domain';

type DashboardNavigation = {
  navigate: (screen: string) => void;
};

type HorizonPayment = {
  type?: string;
  created_at?: string;
  amount?: string;
  asset_code?: string;
};

// Removed hardcoded TEST_PUBLIC_KEY

export default function Dashboard() {
  const navigation = useNavigation() as unknown as DashboardNavigation;
  const [balance, setBalance] = useState<number>(0);
  const [balances, setBalances] = useState<Array<{ code: string; issuer?: string; balance: string }>>([]);
  const [history, setHistory] = useState<HorizonPayment[]>([]);
  const [isPrivate, setIsPrivate] = useState<boolean>(false);
  const { t, locale } = useMobileI18n();
  const [showCard, setShowCard] = useState<boolean>(false);
  const [accountStatus, setAccountStatus] = useState<'unknown' | 'active' | 'unfunded'>('unknown');
  const [fiatAvailable, setFiatAvailable] = useState<string>('0.00');
  const [portfolioBalances, setPortfolioBalances] = useState<Array<{ asset: string; amount: string }>>([]);
  const [recentOrders, setRecentOrders] = useState<ExchangeOrder[]>([]);

  const [publicKey, setPublicKey] = useState<string>('');

  const handleSendPress = () => {
    navigation.navigate('Trade');
  };

  const handleReceivePress = () => {
    if (!publicKey) {
      notify(t('dashboard.walletUnavailableTitle'), t('dashboard.walletUnavailableBody'));
      return;
    }
    notify(
      t('dashboard.receiveTitle'),
      `${t('dashboard.receiveBody')}\n\n${publicKey}`,
    );
  };

  const handleInsurancePress = () => {
    navigation.navigate('Suporte');
    notify(
      t('dashboard.insuranceTitle'),
      t('dashboard.insuranceBody'),
    );
  };

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const pk = await StellarWallet.getPublicKey();
      setPublicKey(pk);
      
      if (pk) {
        try {
          const portfolio = await getPortfolio();
          setFiatAvailable(String(portfolio?.portfolio?.fiatAvailable ?? '0.00'));
          setPortfolioBalances(
            Array.isArray(portfolio?.portfolio?.balances)
              ? portfolio.portfolio.balances
              : [],
          );
          setRecentOrders(
            Array.isArray(portfolio?.portfolio?.recentOrders)
              ? portfolio.portfolio.recentOrders
              : [],
          );
        } catch {
          // Backend portfolio is optional; Horizon balances remain the fallback.
        }

        const horizonUrl = getHorizonUrl();
        const response = await fetch(`${horizonUrl}/accounts/${pk}`);
        if (response.status === 404) {
          setAccountStatus('unfunded');
          setBalances([]);
          setBalance(0);
          setHistory([]);
          return;
        }
        if (!response.ok) {
          throw new Error(`Horizon error: ${response.status}`);
        }
        const account = await response.json();
        setAccountStatus('active');
        
        if (account.balances) {
          const normalized = (account.balances as Array<{
            asset_type?: string;
            asset_code?: string;
            asset_issuer?: string;
            balance: string;
          }>).map((b) => ({
            code: b.asset_type === 'native' ? 'XLM' : b.asset_code ?? 'UNKNOWN',
            issuer: b.asset_issuer,
            balance: b.balance,
          }));
          setBalances(normalized);
          const xlm = normalized.find((b) => b.code === 'XLM');
          setBalance(xlm ? parseFloat(xlm.balance) : 0);
        }

        // Fetch real history
        const historyRes = await fetch(`${horizonUrl}/accounts/${pk}/payments?limit=5&order=desc`);
        if (historyRes.ok) {
          const historyData = await historyRes.json();
          if (historyData._embedded) {
            setHistory(historyData._embedded.records);
          }
        }
      }
    } catch {
      // Wallet data failures are reflected by the empty/unknown dashboard state.
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.greeting}>{t('dashboard.greeting')}</Text>
            <LanguageSwitcher />
            <Text style={styles.subGreeting}>{publicKey ? `${t('dashboard.walletLabel')} ${publicKey.slice(0, 6)}...${publicKey.slice(-4)}` : t('dashboard.walletSecure')}</Text>
          </View>
          <TouchableOpacity 
            onPress={() => setIsPrivate(!isPrivate)}
            style={styles.privacyToggle}
          >
            <Text style={styles.privacyText}>{isPrivate ? t('dashboard.privacyReveal') : t('dashboard.privacyShield')}</Text>
          </TouchableOpacity>
        </View>

        {/* Balance Card */}
        {accountStatus === 'unfunded' && publicKey ? (
          <View style={styles.noticeCard}>
            <Text style={styles.noticeTitle}>{t('dashboard.unfundedTitle')}</Text>
            <Text style={styles.noticeBody}>
              {t('dashboard.unfundedBody')}
            </Text>
            <Text style={styles.noticeAddress}>{publicKey}</Text>
          </View>
        ) : null}

        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>{t('dashboard.balance')}</Text>
          <Text style={styles.balanceValue}>
            {isPrivate ? '••••' : `${balance.toFixed(2)} XLM`}
          </Text>
          <Text style={styles.balanceHint}>
            {isPrivate ? '••••' : `${t('dashboard.availableBrl')} ${fiatAvailable}`}
          </Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.actionItem} onPress={handleSendPress}>
            <View style={styles.actionIconContainer}>
              <ArrowUpRight size={24} />
            </View>
            <Text style={styles.actionText}>{t('dashboard.actionSend')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionItem} onPress={handleReceivePress}>
            <View style={[styles.actionIconContainer, { backgroundColor: theme.colors.aurora }]}>
              <Wallet size={24} />
            </View>
            <Text style={styles.actionText}>{t('dashboard.actionReceive')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionItem} onPress={handleInsurancePress}>
            <View style={[styles.actionIconContainer, { backgroundColor: theme.colors.nebula }]}>
              <ShieldCheck size={24} />
            </View>
            <Text style={styles.actionText}>{t('dashboard.actionInsurance')}</Text>
          </TouchableOpacity>
        </View>

        {/* Assets List */}
        <View style={styles.cardSection}>
          <Text style={styles.sectionTitle}>{t('dashboard.virtualCardTitle')}</Text>
          <TouchableOpacity 
            style={styles.virtualCard}
            onPress={() => setShowCard(!showCard)}
          >
            <View style={styles.cardInfo}>
              <Text style={styles.cardBrand}>{t('dashboard.cardBrand')}</Text>
              <Text style={styles.cardNumber}>
                {showCard ? '—' : '•••• •••• •••• ••••'}
              </Text>
              <Text style={styles.cardHolder}>{publicKey ? `${t('dashboard.cardHolder')} ${publicKey.slice(0, 6)}...${publicKey.slice(-4)}` : t('dashboard.cardHolder')}</Text>
            </View>
            <View style={styles.cardChip} />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.walletButton} disabled>
            <Text style={styles.walletButtonText}>{t('dashboard.addToAppleWallet')}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('dashboard.assetsTitle')}</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>{t('dashboard.seeAll')}</Text>
          </TouchableOpacity>
        </View>

        {portfolioBalances.length > 0 ? (
          portfolioBalances.map((asset, index) => (
            <View key={`portfolio-${index}`} style={styles.assetItem}>
              <View style={styles.assetIcon}>
                <Text style={styles.assetIconText}>{asset.asset[0]}</Text>
              </View>
              <View style={styles.assetInfo}>
                <Text style={styles.assetCode}>{asset.asset}</Text>
                <Text style={styles.assetName}>{t('dashboard.assetNameExchange')}</Text>
              </View>
              <View style={styles.assetValues}>
                <Text style={styles.assetBalance}>{asset.amount}</Text>
              </View>
            </View>
          ))
        ) : null}

        {balances.map((asset, index) => (
          <View key={index} style={styles.assetItem}>
            <View style={styles.assetIcon}>
              <Text style={styles.assetIconText}>{asset.code[0]}</Text>
            </View>
            <View style={styles.assetInfo}>
              <Text style={styles.assetCode}>{asset.code}</Text>
              <Text style={styles.assetName}>{asset.issuer ? t('dashboard.assetRwa') : t('dashboard.assetStablecoin')}</Text>
            </View>
            <View style={styles.assetValues}>
              <Text style={styles.assetBalance}>{asset.balance}</Text>
            </View>
          </View>
        ))}

        {/* Transaction History */}
        <View style={styles.sectionHeaderActivity}>
          <Text style={styles.sectionTitle}>{t('dashboard.activityTitle')}</Text>
        </View>

        {recentOrders.length > 0 ? (
          recentOrders.map((item, index) => (
            <View key={`order-${index}`} style={styles.historyItem}>
              <View style={styles.historyIcon}>
                <ArrowDownLeft size={20} />
              </View>
              <View style={styles.historyInfo}>
                <Text style={styles.historyType}>{item.pair}</Text>
                <Text style={styles.historyDate}>{String(item.status)} · {String(item.route)}</Text>
              </View>
              <Text style={styles.historyAmount}>{item.amountIn}</Text>
            </View>
          ))
        ) : null}

        {history.length === 0 && recentOrders.length === 0 ? (
          <Text style={styles.noHistoryText}>{t('dashboard.noHistory')}</Text>
        ) : (
          history.map((item, index) => (
            <View key={index} style={styles.historyItem}>
              <View style={styles.historyIcon}>
                <ArrowDownLeft size={20} />
              </View>
              <View style={styles.historyInfo}>
                <Text style={styles.historyType}>{item.type === 'payment' ? t('dashboard.historyPayment') : t('dashboard.historyOperation')}</Text>
                <Text style={styles.historyDate}>{item.created_at ? new Date(item.created_at).toLocaleDateString(locale) : '—'}</Text>
              </View>
              <Text style={styles.historyAmount}>
                {item.amount ? `${parseFloat(item.amount).toFixed(2)} ${item.asset_code || 'XLM'}` : '—'}
              </Text>
            </View>
          ))
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.bg,
  },
  balanceHint: {
    color: theme.colors.gold,
    fontSize: 13,
    fontFamily: theme.fonts.sansRegular,
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  noticeCard: {
    backgroundColor: theme.colors.bg2,
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: theme.colors.line,
  },
  noticeTitle: {
    fontSize: 16,
    color: theme.colors.ink,
    fontFamily: theme.fonts.sansMedium,
    marginBottom: 6,
  },
  noticeBody: {
    fontSize: 13,
    color: theme.colors.inkDim,
    fontFamily: theme.fonts.sansLight,
    marginBottom: 10,
    lineHeight: 18,
  },
  noticeAddress: {
    fontSize: 12,
    color: theme.colors.ink,
    fontFamily: theme.fonts.mono,
  },
  greeting: {
    fontSize: 24,
    color: theme.colors.ink,
    fontFamily: theme.fonts.sansMedium,
  },
  subGreeting: {
    fontSize: 14,
    color: theme.colors.inkDim,
    marginTop: 4,
    fontFamily: theme.fonts.sansLight,
  },
  balanceCard: {
    backgroundColor: theme.colors.bg2,
    borderRadius: theme.radius.cardLg,
    padding: 24,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: theme.colors.rule,
  },
  balanceLabel: {
    fontSize: 14,
    color: theme.colors.inkDim,
    marginBottom: 8,
    fontFamily: theme.fonts.mono,
    textTransform: 'uppercase',
    letterSpacing: 1.6,
  },
  balanceValue: {
    fontSize: 32,
    color: theme.colors.ink,
    marginBottom: 12,
    fontFamily: theme.fonts.sansMedium,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  actionItem: {
    alignItems: 'center',
  },
  actionIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.gold,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionText: {
    color: theme.colors.ink,
    fontSize: 12,
    fontFamily: theme.fonts.sansMedium,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionHeaderActivity: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 30,
  },
  headerText: {
    flex: 1,
  },
  privacyToggle: {
    backgroundColor: theme.colors.bg2,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.rule,
  },
  privacyText: {
    color: theme.colors.inkDim,
    fontSize: 12,
    fontFamily: theme.fonts.mono,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  cardSection: {
    marginBottom: 30,
  },
  virtualCard: {
    backgroundColor: theme.colors.bg3,
    padding: 24,
    borderRadius: 20,
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: theme.colors.line,
  },
  cardInfo: {
    flex: 1,
  },
  cardBrand: {
    color: theme.colors.inkDim,
    fontSize: 10,
    marginBottom: 20,
    fontFamily: theme.fonts.mono,
    textTransform: 'uppercase',
    letterSpacing: 1.6,
  },
  cardNumber: {
    color: theme.colors.ink,
    fontSize: 18,
    letterSpacing: 2,
    marginBottom: 20,
    fontFamily: theme.fonts.mono,
  },
  cardHolder: {
    color: theme.colors.ink,
    fontSize: 12,
    fontFamily: theme.fonts.sansRegular,
  },
  cardChip: {
    width: 40,
    height: 30,
    backgroundColor: theme.colors.goldSoft,
    borderRadius: 4,
  },
  walletButton: {
    marginTop: 12,
    backgroundColor: theme.colors.gold,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  walletButtonText: {
    color: theme.colors.bg,
    fontSize: 14,
    fontFamily: theme.fonts.sansMedium,
  },
  sectionTitle: {
    fontSize: 18,
    color: theme.colors.ink,
    fontFamily: theme.fonts.sansMedium,
  },
  seeAll: {
    color: theme.colors.gold,
    fontSize: 14,
    fontFamily: theme.fonts.sansRegular,
  },
  assetItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.bg2,
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: theme.colors.rule,
  },
  assetIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.bg3,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    borderWidth: 1,
    borderColor: theme.colors.rule,
  },
  assetIconText: {
    color: theme.colors.ink,
    fontSize: 18,
    fontFamily: theme.fonts.sansMedium,
  },
  assetInfo: {
    flex: 1,
  },
  assetCode: {
    fontSize: 16,
    color: theme.colors.ink,
    fontFamily: theme.fonts.sansMedium,
  },
  assetName: {
    fontSize: 12,
    color: theme.colors.inkDim,
    marginTop: 2,
    fontFamily: theme.fonts.sansLight,
  },
  assetValues: {
    alignItems: 'flex-end',
  },
  assetBalance: {
    fontSize: 16,
    color: theme.colors.ink,
    fontFamily: theme.fonts.sansMedium,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  historyIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.bg2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: theme.colors.rule,
  },
  historyInfo: {
    flex: 1,
  },
  historyType: {
    color: theme.colors.ink,
    fontSize: 14,
    fontFamily: theme.fonts.sansMedium,
  },
  historyDate: {
    color: theme.colors.inkDim,
    fontSize: 12,
    marginTop: 2,
    fontFamily: theme.fonts.sansLight,
  },
  historyAmount: {
    color: theme.colors.ink,
    fontSize: 14,
    fontFamily: theme.fonts.sansMedium,
  },
  noHistoryText: {
    color: theme.colors.inkDim,
    fontSize: 14,
    fontFamily: theme.fonts.sansLight,
  },
});
