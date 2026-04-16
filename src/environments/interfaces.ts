import type { AvailableLangs } from '@jsverse/transloco';

export interface AppI18nConfig {
  readonly availableLangs: AvailableLangs;
  readonly defaultLang: string;
  readonly fallbackLang: string;
}

/** Build-time app configuration (swap via `fileReplacements` in production). */
export interface AppEnvironment {
  readonly production: boolean;
  /** Transloco `prodMode` — fewer dev checks when true. */
  readonly translocoProdMode: boolean;
  readonly i18n: AppI18nConfig;
  /** Public demo API (replace with your backend URL in real apps). */
  readonly demoApiBaseUrl: string;
}
