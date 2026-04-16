import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import type { ApplicationConfig } from '@angular/core';
import { inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import type { Routes } from '@angular/router';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideTransloco, translocoConfig } from '@jsverse/transloco';
import Aura from '@primeuix/themes/aura';
import { ConfirmationService, MessageService } from 'primeng/api';
import { providePrimeNG } from 'primeng/config';
import type { AppEnvironment } from '@env/interfaces';
import { httpLoadingInterceptor } from '@app/core/interceptors/http-loading.interceptor';
import { TranslocoHttpLoader } from '@app/core/transloco/transloco-http.loader';
import { AppSettingsStore } from '@app/core/state/app-settings.store';

/**
 * Single composition root for app-wide `providers`.
 * Keeps `app.config.ts` thin and makes swapping presets (PrimeNG, i18n, HTTP) obvious.
 */
export function buildApplicationProviders(
  env: AppEnvironment,
  routes: Routes,
): NonNullable<ApplicationConfig['providers']> {
  return [
    provideBrowserGlobalErrorListeners(),
    provideAnimationsAsync(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withFetch(), withInterceptors([httpLoadingInterceptor])),
    MessageService,
    ConfirmationService,
    providePrimeNG({
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: '.app-dark',
        },
      },
    }),
    ...provideTransloco({
      config: translocoConfig({
        availableLangs: env.i18n.availableLangs,
        defaultLang: env.i18n.defaultLang,
        fallbackLang: env.i18n.fallbackLang,
        reRenderOnLangChange: true,
        prodMode: env.translocoProdMode,
      }),
      loader: TranslocoHttpLoader,
    }),
    provideAppInitializer(() => {
      const settings = inject(AppSettingsStore);
      settings.syncThemeFromStorageOrSystem();
      settings.syncLanguageFromStorageOrSystem();
    }),
  ];
}
