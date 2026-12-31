'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { useAppLocale } from '@/providers/LocaleProvider';

export function LanguageSwitcher() {
  const { locale, setLocale } = useAppLocale();
  const t = useTranslations('language');

  return (
    <div
      className="inline-flex items-center rounded-full border border-border/70 bg-card/70 p-0.5 text-xs"
      role="group"
      aria-label={t('selector')}
    >
      <button
        type="button"
        onClick={() => setLocale('pt')}
        aria-pressed={locale === 'pt'}
        className={
          'rounded-full px-2.5 py-1 font-medium transition-colors ' +
          (locale === 'pt'
            ? 'bg-primary text-primary-foreground'
            : 'text-muted-foreground hover:text-foreground')
        }
      >
        {t('ptBR')}
      </button>
      <button
        type="button"
        onClick={() => setLocale('en')}
        aria-pressed={locale === 'en'}
        className={
          'rounded-full px-2.5 py-1 font-medium transition-colors ' +
          (locale === 'en'
            ? 'bg-primary text-primary-foreground'
            : 'text-muted-foreground hover:text-foreground')
        }
      >
        {t('en')}
      </button>
    </div>
  );
}
