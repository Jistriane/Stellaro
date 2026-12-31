import '@testing-library/jest-dom/vitest';
import { afterEach, beforeEach, vi } from 'vitest';

// Polyfill de localStorage para ambiente jsdom/Node onde não está exposto como global.
const createLocalStorage = () => {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
    clear: () => {
      store.clear();
    },
    key: (index: number) => {
      return [...store.keys()][index] ?? null;
    },
  };
};

const localStorage = createLocalStorage();
Object.defineProperty(window, 'localStorage', { value: localStorage, writable: true });
Object.defineProperty(globalThis, 'localStorage', { value: localStorage, writable: true });

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => {
      return {
        ok: false,
        status: 503,
        statusText: 'mocked-fetch',
        json: async () => ({}),
      } as any;
    }),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});
