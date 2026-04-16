import { computed, inject } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { signalStore, withComputed, withMethods, withProps } from '@ngrx/signals';
import { environment } from '@env/environment';
import { isAppThemePreset } from '@app/core/constants/app-theme.constants';
import { AppLanguageService } from '@app/core/services/app-language.service';
import { AppThemeService } from '@app/core/services/app-theme.service';
import type { AppThemePreset } from '@app/core/types/enums';

/**
 * Root facade for appearance + i18n: read via computeds, write via methods.
 * Persistence stays in {@link AppThemeService} / {@link AppLanguageService}.
 */
export const AppSettingsStore = signalStore(
  { providedIn: 'root' },
  withProps(() => ({
    _theme: inject(AppThemeService),
    _language: inject(AppLanguageService),
    _transloco: inject(TranslocoService),
    /** Static list from build config (for selectors). */
    availableLangs: environment.i18n.availableLangs,
  })),
  withComputed(({ _theme, _transloco }) => ({
    /** PrimeNG dark palette active (`.app-dark` on `<html>`). */
    isDark: computed(() => _theme.isDark()),
    /** Active PrimeNG preset (Aura / Lara / Material). */
    themePresetId: computed(() => _theme.presetId()),
    /** Transloco active language id. */
    activeLang: computed(() => _transloco.activeLang()),
  })),
  withMethods(({ _theme, _language }) => ({
    /** Restore color scheme + preset from `localStorage` or system preference. */
    syncThemeFromStorageOrSystem(): void {
      _theme.syncFromStorageOrSystem();
    },

    /** Restore language from `localStorage` (call after Transloco is registered). */
    syncLanguageFromStorageOrSystem(): void {
      _language.syncFromStorageOrSystem();
    },

    setDark(value: boolean): void {
      _theme.setDark(value);
    },

    toggleDarkMode(): void {
      _theme.toggleDarkMode();
    },

    setThemePreset(id: AppThemePreset): void {
      _theme.setPreset(id);
    },

    /** Sets UI language and persists it (invalid ids are ignored by the language service). */
    setActiveLangAndPersist(lang: string): void {
      _language.setActiveLangAndPersist(lang);
    },

    /**
     * Applies a preset id from UI controls (string); ignores invalid values.
     * @returns `true` if applied.
     */
    applyThemePresetFromUiValue(value: string | null): boolean {
      if (!value || !isAppThemePreset(value)) {
        return false;
      }
      _theme.setPreset(value);
      return true;
    },
  })),
);
