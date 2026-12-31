import React from 'react';
import { MobileLocale, tMobile } from './i18n';
import { useLocaleStore } from './locale-store';

export function useMobileI18n() {
  const locale = useLocaleStore((state) => state.locale);
  const setLocale = useLocaleStore((state) => state.setLocale);
  const toggleLocale = useLocaleStore((state) => state.toggleLocale);
  const t = React.useCallback(
    (key: string) => tMobile(locale, key),
    [locale],
  );
  return {
    locale: locale as MobileLocale,
    setLocale,
    toggleLocale,
    t,
  };
}
