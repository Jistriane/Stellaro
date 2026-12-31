const fs: typeof import('node:fs') = require('node:fs');
const path: typeof import('node:path') = require('node:path');

const screensDir = path.resolve(__dirname, '../../screens');
const screenFiles = fs
  .readdirSync(screensDir)
  .filter((name) => name.endsWith('.tsx'))
  .sort();

describe('mobile screens i18n coverage', () => {
  it('ships all 7 screens using the shared pt-BR/en i18n hook', () => {
    expect(screenFiles).toEqual([
      'DAO.tsx',
      'Dashboard.tsx',
      'History.tsx',
      'Lending.tsx',
      'Marketplace.tsx',
      'Support.tsx',
      'Trade.tsx',
    ]);

    for (const file of screenFiles) {
      const source = fs.readFileSync(path.join(screensDir, file), 'utf8');
      expect(source).toContain("from '../lib/use-mobile-i18n'");
      expect(source).toContain('useMobileI18n()');
      expect(source).toMatch(/\bt\(['"]/);
    }
  });
});
