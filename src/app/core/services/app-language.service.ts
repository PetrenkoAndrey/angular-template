import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import type { AvailableLangs } from '@jsverse/transloco';
import { TranslocoService } from '@jsverse/transloco';
import { LocalStorageStore } from '@app/core/state/local-storage.store';
import { APP_LANGUAGE_STORAGE_KEY } from '@app/core/types/constants';
import { logError } from '@app/core/logging/app-logger';

function getLangIds(availableLangs: AvailableLangs): string[] {
  if (!Array.isArray(availableLangs) || availableLangs.length === 0) {
    return [];
  }
  const first = availableLangs[0];
  if (typeof first === 'string') {
    return availableLangs as string[];
  }
  return (availableLangs as { id: string }[]).map((entry) => entry.id);
}

@Injectable({ providedIn: 'root' })
export class AppLanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly translocoService = inject(TranslocoService);
  private readonly localStorageStore = inject(LocalStorageStore);

  /** Restore saved language before first route render (runs after Transloco is registered). */
  syncFromStorageOrSystem(): void {
    if (typeof this.document.defaultView === 'undefined') {
      return;
    }

    const raw = this.localStorageStore.getItem(APP_LANGUAGE_STORAGE_KEY);
    if (raw == null || raw === '') {
      return;
    }

    const allowed = new Set(getLangIds(this.translocoService.getAvailableLangs()));
    if (!allowed.has(raw)) {
      return;
    }

    try {
      this.translocoService.setActiveLang(raw);
    } catch (e) {
      logError('AppLanguageService.syncFromStorageOrSystem', e);
    }
  }

  /** Applies language and persists it for the next session. */
  setActiveLangAndPersist(lang: string): void {
    const allowed = new Set(getLangIds(this.translocoService.getAvailableLangs()));
    if (!allowed.has(lang)) {
      return;
    }

    try {
      this.translocoService.setActiveLang(lang);
    } catch (e) {
      logError('AppLanguageService.setActiveLangAndPersist', e);
      return;
    }

    this.localStorageStore.setItem(APP_LANGUAGE_STORAGE_KEY, lang);
  }
}
