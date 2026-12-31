import { create } from 'zustand';
import { MobileLocale } from './i18n';

type LocaleState = {
  locale: MobileLocale;
  setLocale: (locale: MobileLocale) => void;
  toggleLocale: () => void;
};

export const useLocaleStore = create<LocaleState>((set) => ({
  locale: 'pt-BR',
  setLocale: (locale) => set({ locale }),
  toggleLocale: () =>
    set((state) => ({ locale: state.locale === 'pt-BR' ? 'en' : 'pt-BR' })),
}));
