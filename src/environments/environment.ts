import type { AppEnvironment } from './interfaces';

export const environment: AppEnvironment = {
  production: false,
  translocoProdMode: false,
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
