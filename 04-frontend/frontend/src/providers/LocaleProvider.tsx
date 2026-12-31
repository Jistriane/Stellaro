'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import ptMessages from '../../messages/pt.json';
import enMessages from '../../messages/en.json';

export type AppLocale = 'pt' | 'en';

interface LocaleContextValue {
  locale: AppLocale;
  setLocale: (next: AppLocale) => void;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: 'pt',
  setLocale: () => {},
});

export function useAppLocale() {
  return useContext(LocaleContext);
}

const MESSAGES: Record<AppLocale, typeof ptMessages> = {
  pt: ptMessages,
  en: enMessages,
};

export function LocaleProvider({
  initialLocale = 'pt',
  children,
}: {
  initialLocale?: AppLocale;
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<AppLocale>(initialLocale);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = params.get('lang');
      if (qLang === 'pt' || qLang === 'en') {
        setLocaleState(qLang);
        window.localStorage.setItem('stellaro_locale', qLang);
        document.cookie = 'NEXT_LOCALE=' + qLang + '; path=/; max-age=31536000; SameSite=Lax';
        document.documentElement.lang = qLang === 'pt' ? 'pt-BR' : 'en';
        return;
      }
      const saved = window.localStorage.getItem('stellaro_locale');
      if (saved === 'pt' || saved === 'en') {
        setLocaleState(saved);
        document.documentElement.lang = saved === 'pt' ? 'pt-BR' : 'en';
        return;
      }
      const match = document.cookie.match(/(?:^|; )NEXT_LOCALE=(pt|en)/);
      if (match && (match[1] === 'pt' || match[1] === 'en')) {
        setLocaleState(match[1]);
        document.documentElement.lang = match[1] === 'pt' ? 'pt-BR' : 'en';
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLocale = (next: AppLocale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem('stellaro_locale', next);
      document.cookie = 'NEXT_LOCALE=' + next + '; path=/; max-age=31536000; SameSite=Lax';
      document.documentElement.lang = next === 'pt' ? 'pt-BR' : 'en';
    } catch {
      // ignore
    }
  };

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      <NextIntlClientProvider locale={locale} messages={MESSAGES[locale]} timeZone="America/Sao_Paulo">
        {children}
      </NextIntlClientProvider>
    </LocaleContext.Provider>
  );
}
