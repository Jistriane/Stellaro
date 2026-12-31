import React from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  BotMessageSquare,
  LifeBuoy,
  SendHorizonal,
  ShieldAlert,
} from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  escalateSupportThread,
  getSupportThread,
  getSupportThreads,
  startSupportChat,
} from '../lib/backend';
import { notify } from '../lib/notify';
import { theme } from '../lib/theme';
import { useMobileI18n } from '../lib/use-mobile-i18n';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import type { SupportThread } from '../lib/domain';
import { getErrorMessage } from '../lib/errors';

type SupportRouteParams = {
  threadId?: string;
  draftSubject?: string;
  draftMessage?: string;
};

type SupportNavigation = {
  navigate: (screen: string, params?: Record<string, unknown>) => void;
  setParams: (params: Record<string, unknown>) => void;
};

export default function Support() {
  const navigation = useNavigation() as unknown as SupportNavigation;
  const route = useRoute() as unknown as { params?: SupportRouteParams };
  const { t } = useMobileI18n();
  const scrollRef = React.useRef<ScrollView | null>(null);
  const messageInputRef = React.useRef<TextInput | null>(null);
  const [pendingFocusThreadId, setPendingFocusThreadId] = React.useState<
    string | null
  >(null);
  const [thread, setThread] = React.useState<SupportThread | null>(null);
  const [threads, setThreads] = React.useState<SupportThread[]>([]);
  const [message, setMessage] = React.useState('');
  const [subject, setSubject] = React.useState(() => t('support.threadTitleDefault'));
  const [loading, setLoading] = React.useState(false);
  const [refreshing, setRefreshing] = React.useState(false);

  const scrollToEndAndFocus = React.useCallback(() => {
    requestAnimationFrame(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    });
    setTimeout(() => {
      messageInputRef.current?.focus();
    }, 50);
  }, []);

  const loadThreads = React.useCallback(async () => {
    const response = await getSupportThreads(10);
    const nextThreads = Array.isArray(response.threads) ? response.threads : [];
    setThreads(nextThreads);
    setThread((current: SupportThread | null) => {
      if (!current?.id) {
        return nextThreads[0] ?? null;
      }
      return nextThreads.find((item) => item.id === current.id) ?? current;
    });
  }, []);

  React.useEffect(() => {
    loadThreads().catch(() => undefined);
  }, [loadThreads]);

  const handleSend = async () => {
    if (!message.trim()) return;
    setLoading(true);
    try {
      const response = await startSupportChat({
        threadId: thread?.id,
        subject: thread ? undefined : subject,
        message: message.trim(),
      });
      setThread(response.thread);
      await loadThreads();
      setMessage('');
      scrollToEndAndFocus();
    } catch (error: unknown) {
      notify(t('support.sendFailTitle'), getErrorMessage(error, t('support.sendFailBody')));
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    if (!thread?.id) return;
    setRefreshing(true);
    try {
      const response = await getSupportThread(thread.id);
      setThread(response.thread);
      await loadThreads();
      requestAnimationFrame(() => {
        scrollRef.current?.scrollToEnd({ animated: true });
      });
    } catch (error: unknown) {
      notify(t('support.refreshFailTitle'), getErrorMessage(error, t('support.refreshFailBody')));
    } finally {
      setRefreshing(false);
    }
  };

  const handleSelectThread = React.useCallback(async (threadId: string) => {
    setRefreshing(true);
    try {
      const response = await getSupportThread(threadId);
      setThread(response.thread);
      requestAnimationFrame(() => {
        scrollRef.current?.scrollToEnd({ animated: true });
      });
    } catch (error: unknown) {
      notify(t('support.loadThreadFailTitle'), getErrorMessage(error, t('support.loadThreadFailBody')));
    } finally {
      setRefreshing(false);
    }
  }, [t]);

  React.useEffect(() => {
    const targetThreadId = route?.params?.threadId;
    if (!targetThreadId) return;
    if (thread?.id === targetThreadId) return;

    setPendingFocusThreadId(targetThreadId);
    handleSelectThread(targetThreadId)
      .then(() => {
        const draftSubject = route?.params?.draftSubject;
        const draftMessage = route?.params?.draftMessage;
        if (draftSubject && typeof draftSubject === 'string') {
          setSubject(draftSubject);
        }
        if (!message && draftMessage && typeof draftMessage === 'string') {
          setMessage(draftMessage);
        }
        navigation.setParams({
          threadId: undefined,
          draftSubject: undefined,
          draftMessage: undefined,
        });
      })
      .catch(() => undefined);
  }, [
    handleSelectThread,
    message,
    navigation,
    route?.params?.draftMessage,
    route?.params?.draftSubject,
    route?.params?.threadId,
    thread?.id,
  ]);

  React.useEffect(() => {
    if (!pendingFocusThreadId) return;
    if (thread?.id !== pendingFocusThreadId) return;

    scrollToEndAndFocus();

    setPendingFocusThreadId(null);
  }, [pendingFocusThreadId, scrollToEndAndFocus, thread?.id, thread?.messages?.length]);

  const handleEscalate = async () => {
    if (!thread?.id) return;
    setRefreshing(true);
    try {
      const response = await escalateSupportThread(thread.id);
      setThread((current: SupportThread | null) => ({ ...current, ...response.thread }));
      await loadThreads();
      notify(t('support.escalatedTitle'), t('support.escalatedBody'));
    } catch (error: unknown) {
      notify(t('support.escalateFailTitle'), getErrorMessage(error, t('support.escalateFailBody')));
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.title}>{t('support.title')}</Text>
          <TouchableOpacity style={styles.iconButton} onPress={handleRefresh} disabled={!thread?.id}>
            {refreshing ? (
              <ActivityIndicator color={theme.colors.gold} size="small" />
            ) : (
              <LifeBuoy size={16} />
            )}
          </TouchableOpacity>
        </View>
        <LanguageSwitcher />
        <Text style={styles.subtitle}>
          {t('support.subtitle')}
        </Text>

        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t('support.recentThreads')}</Text>
            <Text style={styles.sectionCaption}>{threads.length} {t('support.threadsCount')}</Text>
          </View>
          {threads.length === 0 ? (
            <Text style={styles.emptyText}>{t('support.noThreads')}</Text>
          ) : (
            threads.map((item) => {
              const selected = item.id === thread?.id;
              const preview =
                item.messages?.[0]?.messageText || item.subject || t('support.noMessages');
              return (
                <TouchableOpacity
                  key={item.id}
                  style={[styles.threadRow, selected && styles.threadRowSelected]}
                  onPress={() => { if (item.id) void handleSelectThread(item.id); }}
                >
                  <View style={styles.threadMeta}>
                    <Text style={styles.threadTitle}>{item.subject || t('support.threadTitleDefault')}</Text>
                    <Text style={styles.threadPreview} numberOfLines={1}>
                      {preview}
                    </Text>
                  </View>
                  <Text style={styles.threadStatus}>{item.status}</Text>
                </TouchableOpacity>
              );
            })
          )}
        </View>

        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t('support.newMessage')}</Text>
            {thread?.id ? (
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={handleEscalate}
                disabled={refreshing || thread?.status === 'ESCALATED'}
              >
                <ShieldAlert size={14} />
                <Text style={styles.secondaryButtonText}>
                  {thread?.status === 'ESCALATED' ? t('support.escalated') : t('support.escalate')}
                </Text>
              </TouchableOpacity>
            ) : null}
          </View>
          <Text style={styles.sectionTitle}>{t('support.subject')}</Text>
          <TextInput
            style={styles.input}
            value={subject}
            onChangeText={setSubject}
            editable={!thread}
            placeholder={t('support.subjectPlaceholder')}
            placeholderTextColor={theme.colors.inkFaint}
          />
          <Text style={styles.sectionTitle}>{t('support.message')}</Text>
          <TextInput
            ref={messageInputRef}
            style={[styles.input, styles.textArea]}
            value={message}
            onChangeText={setMessage}
            multiline
            placeholder={t('support.messagePlaceholder')}
            placeholderTextColor={theme.colors.inkFaint}
          />
          <TouchableOpacity style={styles.primaryButton} onPress={handleSend} disabled={loading}>
            {loading ? (
              <ActivityIndicator color={theme.colors.bg} />
            ) : (
              <>
                <SendHorizonal size={16} />
                <Text style={styles.primaryButtonText}>
                  {thread ? t('support.sendMessage') : t('support.openSupport')}
                </Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>{t('support.conversation')}</Text>
          {!thread?.messages?.length ? (
            <View style={styles.emptyState}>
              <BotMessageSquare size={20} />
              <Text style={styles.emptyText}>
                {t('support.startConversation')}
              </Text>
            </View>
          ) : (
            thread.messages.map((item) => (
              <View
                key={item.id}
                style={[
                  styles.messageBubble,
                  item.senderType === 'assistant'
                    ? styles.assistantBubble
                    : styles.userBubble,
                ]}
              >
                <Text style={styles.messageRole}>
                  {item.senderType === 'assistant' ? t('support.assistant') : t('support.you')}
                </Text>
                <Text style={styles.messageText}>{item.messageText}</Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg },
  content: { padding: 20, gap: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { color: theme.colors.ink, fontSize: 24, fontFamily: theme.fonts.sansMedium },
  subtitle: { color: theme.colors.inkDim, fontSize: 14, fontFamily: theme.fonts.sansLight },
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
  card: {
    backgroundColor: theme.colors.bg2,
    borderRadius: theme.radius.card,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.colors.rule,
    gap: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  sectionTitle: { color: theme.colors.ink, fontSize: 16, fontFamily: theme.fonts.sansMedium },
  sectionCaption: {
    color: theme.colors.inkDim,
    fontSize: 12,
    fontFamily: theme.fonts.sansLight,
  },
  input: {
    backgroundColor: theme.colors.bg3,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: theme.colors.rule,
    color: theme.colors.ink,
    fontFamily: theme.fonts.sansRegular,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  primaryButton: {
    backgroundColor: theme.colors.gold,
    borderRadius: theme.radius.pill,
    paddingVertical: 14,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  primaryButtonText: { color: theme.colors.bg, fontFamily: theme.fonts.sansMedium, fontSize: 14 },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: theme.colors.rule,
    borderRadius: theme.radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: theme.colors.bg3,
  },
  secondaryButtonText: {
    color: theme.colors.gold,
    fontFamily: theme.fonts.sansMedium,
    fontSize: 12,
  },
  emptyState: {
    gap: 12,
    alignItems: 'center',
    paddingVertical: 20,
  },
  emptyText: {
    color: theme.colors.inkDim,
    fontFamily: theme.fonts.sansLight,
    fontSize: 13,
    textAlign: 'center',
  },
  threadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.rule,
  },
  threadRowSelected: {
    backgroundColor: theme.colors.bg3,
    borderRadius: 12,
    paddingHorizontal: 10,
  },
  threadMeta: { flex: 1 },
  threadTitle: {
    color: theme.colors.ink,
    fontFamily: theme.fonts.sansMedium,
    fontSize: 14,
  },
  threadPreview: {
    color: theme.colors.inkDim,
    fontFamily: theme.fonts.sansLight,
    fontSize: 12,
    marginTop: 4,
  },
  threadStatus: {
    color: theme.colors.gold,
    fontFamily: theme.fonts.mono,
    fontSize: 11,
  },
  messageBubble: {
    borderRadius: 16,
    padding: 14,
    gap: 6,
  },
  assistantBubble: {
    backgroundColor: theme.colors.bg3,
    borderWidth: 1,
    borderColor: theme.colors.line,
  },
  userBubble: {
    backgroundColor: theme.colors.bg,
    borderWidth: 1,
    borderColor: theme.colors.rule,
  },
  messageRole: {
    color: theme.colors.gold,
    fontSize: 11,
    fontFamily: theme.fonts.mono,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  messageText: {
    color: theme.colors.ink,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: theme.fonts.sansRegular,
  },
});
