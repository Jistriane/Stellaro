import { cookies } from 'next/headers';
import { getRequestConfig } from 'next-intl/server';
import en from '../../messages/en.json';
import pt from '../../messages/pt.json';

export const SUPPORTED_LOCALES = ['pt', 'en'] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export default getRequestConfig(async () => {
  let locale: SupportedLocale = 'pt';
  try {
    const store = await cookies();
    const raw = store.get('NEXT_LOCALE')?.value;
    if (raw === 'en' || raw === 'pt') {
      locale = raw;
    }
  } catch {
    locale = 'pt';
  }
  return {
    locale,
    messages: locale === 'en' ? en : pt,
  };
});
