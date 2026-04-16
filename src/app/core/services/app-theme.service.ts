import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';
import Aura from '@primeuix/themes/aura';
import Lara from '@primeuix/themes/lara';
import Material from '@primeuix/themes/material';
import { PrimeNG } from 'primeng/config';
import { isAppColorScheme, isAppThemePreset } from '@app/core/constants/app-theme.constants';
import { LocalStorageStore } from '@app/core/state/local-storage.store';
import {
  APP_COLOR_SCHEME_STORAGE_KEY,
  APP_THEME_PRESET_STORAGE_KEY,
} from '@app/core/types/constants';
import { logError } from '@app/core/logging/app-logger';
import { AppColorScheme, AppThemePreset } from '@app/core/types/enums';

const THEME_PRESETS: Record<AppThemePreset, typeof Aura> = {
  [AppThemePreset.Aura]: Aura,
  [AppThemePreset.Lara]: Lara,
  [AppThemePreset.Material]: Material,
};

@Injectable({ providedIn: 'root' })
export class AppThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly primeNg = inject(PrimeNG);
  private readonly localStorageStore = inject(LocalStorageStore);

  /** When true, `<html>` has `.app-dark` (PrimeNG dark palette for the active preset). */
  readonly isDark = signal(false);

  /** Active PrimeNG theme preset (Aura / Lara / Material). */
  readonly presetId = signal<AppThemePreset>(AppThemePreset.Aura);

  /** Apply saved preset, then color scheme, or OS default for scheme. */
  syncFromStorageOrSystem(): void {
    if (typeof this.document.defaultView === 'undefined') {
      return;
    }

    const storedPreset = this.readStoredPreset();
    this.applyPreset(storedPreset ?? AppThemePreset.Aura, { persist: false });

    const stored = this.readStoredScheme();
    if (stored !== null) {
      this.applyDark(stored === AppColorScheme.Dark, { persist: false });
      return;
    }

    // Default: light when nothing is stored (do not follow OS preference).
    this.applyDark(false, { persist: false });
  }

  setDark(value: boolean): void {
    this.applyDark(value, { persist: true });
  }

  setPreset(id: AppThemePreset): void {
    this.applyPreset(id, { persist: true });
  }

  private applyPreset(id: AppThemePreset, options: { readonly persist: boolean }): void {
    try {
      this.presetId.set(id);
      this.primeNg.setConfig({
        theme: {
          preset: THEME_PRESETS[id],
          options: {
            darkModeSelector: '.app-dark',
          },
        },
      });
      if (options.persist) {
        this.persistPreset(id);
      }
    } catch (e) {
      logError('AppThemeService.applyPreset', e);
    }
  }

  private applyDark(value: boolean, options: { readonly persist: boolean }): void {
    this.isDark.set(value);
    this.document.documentElement.classList.toggle('app-dark', value);
    if (options.persist) {
      this.persistScheme(value ? AppColorScheme.Dark : AppColorScheme.Light);
    }
  }

  toggleDarkMode(): void {
    this.setDark(!this.isDark());
  }

  private readStoredScheme(): AppColorScheme | null {
    const raw = this.localStorageStore.getItem(APP_COLOR_SCHEME_STORAGE_KEY);
    if (raw == null) {
      return null;
    }
    return isAppColorScheme(raw) ? raw : null;
  }

  private readStoredPreset(): AppThemePreset | null {
    const raw = this.localStorageStore.getItem(APP_THEME_PRESET_STORAGE_KEY);
    if (!raw) {
      return null;
    }
    return isAppThemePreset(raw) ? raw : null;
  }

  private persistScheme(value: AppColorScheme): void {
    this.localStorageStore.setItem(APP_COLOR_SCHEME_STORAGE_KEY, value);
  }

  private persistPreset(id: AppThemePreset): void {
    this.localStorageStore.setItem(APP_THEME_PRESET_STORAGE_KEY, id);
  }
}
