import type { AppEnvironment } from './interfaces';

// Replace `demoApiBaseUrl` with your production API origin before shipping.
export const environment: AppEnvironment = {
  production: true,
  translocoProdMode: true,
  i18n: {
    availableLangs: [
      { id: 'en', label: 'English' },
      { id: 'uk', label: 'Українська' },
      { id: 'ru', label: 'Русский' },
    ],
    defaultLang: 'en',
    fallbackLang: 'en',
  },
  demoApiBaseUrl: 'https://jsonplaceholder.typicode.com',
};
