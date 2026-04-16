import { computed, Injectable, signal } from '@angular/core';

/**
 * Global **page** loading counter (full-viewport overlay in `GlobalUiComponent`);
 * `httpLoadingInterceptor` calls `beginPage` / `endPage`.
 * For scoped overlay inside a widget, use `AppSectionLoadingComponent` with local state
 * (see `AppLoadingPresentation` in `enums.ts`).
 */
@Injectable({ providedIn: 'root' })
export class LoadingService {
  private readonly pageLoadCount = signal(0);

  /** Full-page overlay + {@link ProgressSpinner}. */
  readonly isPageLoading = computed(() => this.pageLoadCount() > 0);

  /** @deprecated Use {@link isPageLoading}. */
  readonly isLoading = this.isPageLoading;

  beginPage(): void {
    this.pageLoadCount.update((count) => count + 1);
  }

  endPage(): void {
    this.pageLoadCount.update((count) => Math.max(0, count - 1));
  }

  /** @deprecated Use {@link beginPage}. */
  begin(): void {
    this.beginPage();
  }

  /** @deprecated Use {@link endPage}. */
  end(): void {
    this.endPage();
  }

  /**
   * Runs `task` with one page loading cycle, keeping the overlay visible for at least `minimumVisibleMs`.
   * Pair with {@link httpLoadingInterceptor} skip header so the HTTP request does not double-count.
   */
  async runWithMinimumVisibleDuration<T>(minimumVisibleMs: number, task: () => Promise<T>): Promise<T> {
    const startedAtMs = performance.now();
    this.beginPage();
    try {
      return await task();
    } finally {
      const elapsedMs = performance.now() - startedAtMs;
      const remainingMs = Math.max(0, minimumVisibleMs - elapsedMs);
      if (remainingMs > 0) {
        await new Promise<void>((resolve) => {
          setTimeout(resolve, remainingMs);
        });
      }
      this.endPage();
    }
  }
}
