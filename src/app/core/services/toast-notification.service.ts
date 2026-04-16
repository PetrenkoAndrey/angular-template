import { HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { MessageService } from 'primeng/api';
import { logError } from '@app/core/logging/app-logger';
import { resolveTranslocoLine } from '@app/core/transloco/resolve-transloco-line.util';
import type { AppToastNotificationPayload, ToastMessageOptions } from '@app/core/types/interfaces';
import { TOAST_DEFAULT_LIFE_MS, TOAST_ERROR_LIFE_MS } from '@app/core/types/constants';
import { AppToastSeverity } from '@app/core/types/enums';

@Injectable({ providedIn: 'root' })
export class ToastNotificationService {
  private readonly messageService = inject(MessageService);
  private readonly transloco = inject(TranslocoService);

  /**
   * `detail` / `summary` are Transloco keys by default; if `translate` returns the same string (missing key),
   * that string is shown as plain text. Use `literalDetail` / `literalSummary` to skip translation.
   */
  showSuccess(detail: string, summary?: string, options?: ToastMessageOptions): void {
    this.showResolved(AppToastSeverity.Success, TOAST_DEFAULT_LIFE_MS, detail, summary, options);
  }

  showInfo(detail: string, summary?: string, options?: ToastMessageOptions): void {
    this.showResolved(AppToastSeverity.Info, TOAST_DEFAULT_LIFE_MS, detail, summary, options);
  }

  showWarn(detail: string, summary?: string, options?: ToastMessageOptions): void {
    this.showResolved(AppToastSeverity.Warn, TOAST_ERROR_LIFE_MS, detail, summary, options);
  }

  /**
   * User-facing error toast; logs the original error to the console.
   * `detail` / `summary` are keys or plain text (same resolution as `resolveTranslocoLine`).
   */
  showError(detail: string, summary?: string, error?: unknown, options?: ToastMessageOptions): void {
    if (error !== undefined) {
      logError('ToastNotificationService', error);
    }
    this.showResolved(AppToastSeverity.Error, TOAST_ERROR_LIFE_MS, detail, summary, options);
  }

  /**
   * Maps HTTP failures to translated messages where possible.
   * `fallbackDetailKey` is a Transloco key (or plain text if missing in catalog).
   */
  showHttpError(error: unknown, fallbackDetailKey = 'errors.generic'): void {
    logError('ToastNotificationService.http', error);

    const title = resolveTranslocoLine(this.transloco, 'errors.title', undefined, false);
    let detail: string;

    if (error instanceof HttpErrorResponse) {
      const statusKey = `errors.http.${error.status}`;
      const byStatus = this.transloco.translate(statusKey);
      detail =
        byStatus !== statusKey
          ? byStatus
          : resolveTranslocoLine(this.transloco, fallbackDetailKey, undefined, false);
    } else {
      detail = resolveTranslocoLine(this.transloco, fallbackDetailKey, undefined, false);
    }

    this.enqueueToast({
      detail,
      summary: title,
      severity: AppToastSeverity.Error,
      lifeMs: TOAST_ERROR_LIFE_MS,
    });
  }

  /** Low-level: strings are sent to PrimeNG as given (already resolved). */
  showToast(payload: AppToastNotificationPayload): void {
    this.enqueueToast(payload);
  }

  clear(): void {
    this.messageService.clear();
  }

  private showResolved(
    severity: AppToastSeverity,
    lifeMs: number,
    detail: string,
    summary: string | undefined,
    options?: ToastMessageOptions,
  ): void {
    this.enqueueToast({
      detail: resolveTranslocoLine(this.transloco, detail, options?.detailParams, options?.literalDetail),
      summary:
        summary === undefined
          ? undefined
          : resolveTranslocoLine(this.transloco, summary, options?.summaryParams, options?.literalSummary),
      severity,
      lifeMs,
    });
  }

  private enqueueToast(payload: AppToastNotificationPayload): void {
    const severity = payload.severity ?? AppToastSeverity.Info;
    this.messageService.add({
      severity,
      summary: payload.summary,
      detail: payload.detail,
      life: payload.lifeMs ?? TOAST_DEFAULT_LIFE_MS,
    });
  }
}
