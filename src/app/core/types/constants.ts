import { AppThemePreset } from './enums';

/** HTTP header: skip automatic global loading overlay for this request. */
export const GLOBAL_LOADING_SKIP_HEADER = 'X-Skip-Global-Loading';

/**
 * Transloco JSON path relative to `<base href>` (no leading slash).
 * A root-absolute `/assets/...` breaks on GitHub Pages project sites (`/repo/` base).
 */
export const I18N_ASSET_PATH_SNIPPET = 'assets/i18n/';

/** PrimeNG ConfirmDialog key — must match p-confirmDialog key in template. */
export const APP_CONFIRM_DIALOG_KEY = 'app-global-confirm';

/** localStorage key for persisted Transloco active language. */
export const APP_LANGUAGE_STORAGE_KEY = 'angi-base-active-lang';

/** localStorage key for persisted color scheme (light / dark). */
export const APP_COLOR_SCHEME_STORAGE_KEY = 'angi-base-color-scheme';

/** localStorage key for persisted PrimeNG theme preset id. */
export const APP_THEME_PRESET_STORAGE_KEY = 'angi-base-theme-preset';

/** Preset order for settings UI (SelectButton). */
export const APP_THEME_PRESET_IDS: readonly AppThemePreset[] = [
  AppThemePreset.Aura,
  AppThemePreset.Lara,
  AppThemePreset.Material,
] as const;

/** Home demo: minimum time the global loader stays visible for the sample HTTP call. */
export const HOME_DEMO_API_MIN_LOADING_MS = 550;

/** Home demo: artificial delay for loading demos (page + section). */
export const HOME_LOADING_DEMO_MS = 2000;

/** Default PrimeNG toast visibility duration (ms). */
export const TOAST_DEFAULT_LIFE_MS = 4500;

/** Longer toast duration for errors (ms). */
export const TOAST_ERROR_LIFE_MS = 8000;
