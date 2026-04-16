import { DOCUMENT } from '@angular/common';
import { inject } from '@angular/core';
import { signalStore, signalStoreFeature, withMethods } from '@ngrx/signals';
import { logError } from '@app/core/logging/app-logger';

/**
 * Adds Web Storage–style helpers backed by `window.localStorage` (with logging on failure).
 * Use via root {@link LocalStorageStore} or compose into another store with {@link withLocalStorageAccess}.
 */
export function withLocalStorageAccess() {
  return signalStoreFeature(
    withMethods(() => {
      const document = inject(DOCUMENT);

      function getItem(key: string): string | null {
        if (typeof document.defaultView === 'undefined') {
          return null;
        }
        try {
          return document.defaultView?.localStorage?.getItem(key) ?? null;
        } catch (e) {
          logError('LocalStorageStore.getItem', e);
          return null;
        }
      }

      function setItem(key: string, value: string): void {
        if (typeof document.defaultView === 'undefined') {
          return;
        }
        try {
          document.defaultView?.localStorage?.setItem(key, value);
        } catch (e) {
          logError('LocalStorageStore.setItem', e);
        }
      }

      function removeItem(key: string): void {
        if (typeof document.defaultView === 'undefined') {
          return;
        }
        try {
          document.defaultView?.localStorage?.removeItem(key);
        } catch (e) {
          logError('LocalStorageStore.removeItem', e);
        }
      }

      return { getItem, setItem, removeItem };
    }),
  );
}

/** Root access to `localStorage` through the Signal Store feature API. */
export const LocalStorageStore = signalStore({ providedIn: 'root' }, withLocalStorageAccess());
