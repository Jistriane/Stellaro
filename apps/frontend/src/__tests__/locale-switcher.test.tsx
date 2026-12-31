import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useTranslations } from 'next-intl';
import { LocaleProvider } from '@/providers/LocaleProvider';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

vi.mock('next/image', () => ({
  default: (props: { alt?: string; src?: string }) => (
    <span role="img" aria-label={props.alt ?? ''} data-src={props.src ?? ''} />
  ),
}));

function LocaleProbe() {
  const t = useTranslations('wallet');
  const tLang = useTranslations('language');
  return (
    <div>
      <span data-testid="ready-label">{t('status_ready')}</span>
      <span data-testid="selector-label">{tLang('selector')}</span>
    </div>
  );
}

describe('LocaleProvider + LanguageSwitcher', () => {
  it('switches between pt-BR and EN and persists the locale', () => {
    localStorage.clear();
    render(
      <LocaleProvider initialLocale="pt">
        <LanguageSwitcher />
        <LocaleProbe />
      </LocaleProvider>,
    );

    expect(screen.getByTestId('ready-label')).toHaveTextContent('pronta');
    expect(screen.getByTestId('selector-label')).toHaveTextContent('Seletor de idioma');
    const ptButton = screen.getByRole('button', { name: 'PT-BR' });
    const enButton = screen.getByRole('button', { name: 'EN' });
    expect(ptButton).toHaveAttribute('aria-pressed', 'true');
    expect(enButton).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(enButton);

    expect(screen.getByTestId('ready-label')).toHaveTextContent('ready');
    expect(screen.getByTestId('selector-label')).toHaveTextContent('Language selector');
    expect(enButton).toHaveAttribute('aria-pressed', 'true');
    expect(localStorage.getItem('stellaro_locale')).toBe('en');
    expect(document.documentElement.lang).toBe('en');

    fireEvent.click(screen.getByRole('button', { name: 'PT-BR' }));
    expect(screen.getByTestId('ready-label')).toHaveTextContent('pronta');
    expect(localStorage.getItem('stellaro_locale')).toBe('pt');
    expect(document.documentElement.lang).toBe('pt-BR');
  });
});
