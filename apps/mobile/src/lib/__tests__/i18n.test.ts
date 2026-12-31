import {
  formatMobileMessage,
  getMobileLocales,
  hasLocaleParity,
  mobileMessages,
  tMobile,
} from '../i18n';

describe('mobile i18n', () => {
  it('exposes pt-BR and en locales', () => {
    expect(getMobileLocales()).toEqual(['pt-BR', 'en']);
  });

  it('keeps complete key parity between pt-BR and en', () => {
    expect(hasLocaleParity()).toBe(true);
    const ptKeys = Object.keys(mobileMessages['pt-BR']).sort();
    const enKeys = Object.keys(mobileMessages.en).sort();
    expect(enKeys).toEqual(ptKeys);
  });

  it('never returns an empty translation for a known key', () => {
    for (const locale of getMobileLocales()) {
      for (const value of Object.values(mobileMessages[locale])) {
        expect(value.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('translates keys per locale', () => {
    expect(tMobile('pt-BR', 'support.title')).toBe('Suporte Stellaro');
    expect(tMobile('en', 'support.title')).toBe('Stellaro Support');
  });

  it('falls back to pt-BR and then to the key itself', () => {
    expect(tMobile('en', 'key.that.does.not.exist')).toBe('key.that.does.not.exist');
    expect(tMobile('pt-BR', 'common.tx')).toBe('TX:');
  });

  it('interpolates formatted messages', () => {
    expect(formatMobileMessage('pt-BR', 'dao.biometricVote', '42')).toContain('42');
    expect(formatMobileMessage('en', 'lending.biometric', 'borrow')).toContain('borrow');
  });
});
