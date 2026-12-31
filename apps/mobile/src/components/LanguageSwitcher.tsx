import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { theme } from '../lib/theme';
import { MobileLocale, tMobile } from '../lib/i18n';
import { useLocaleStore } from '../lib/locale-store';

const OPTIONS: Array<{ value: MobileLocale; key: string }> = [
  { value: 'pt-BR', key: 'lang.ptBR' },
  { value: 'en', key: 'lang.en' },
];

export function LanguageSwitcher() {
  const locale = useLocaleStore((state) => state.locale);
  const setLocale = useLocaleStore((state) => state.setLocale);

  return (
    <View style={styles.container} accessibilityRole="tablist">
      {OPTIONS.map((option) => {
        const active = option.value === locale;
        return (
          <TouchableOpacity
            key={option.value}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={() => setLocale(option.value)}
            style={[styles.option, active && styles.optionActive]}
          >
            <Text style={[styles.label, active && styles.labelActive]}>
              {tMobile(locale, option.key)}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: theme.radius.pill,
    borderWidth: 1,
    borderColor: theme.colors.rule,
    backgroundColor: theme.colors.bg2,
    padding: 2,
    alignSelf: 'flex-start',
  },
  option: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: theme.radius.pill,
  },
  optionActive: {
    backgroundColor: theme.colors.gold,
  },
  label: {
    color: theme.colors.inkDim,
    fontFamily: theme.fonts.mono,
    fontSize: 10,
    letterSpacing: 1,
  },
  labelActive: {
    color: theme.colors.bg,
  },
});
