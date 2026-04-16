import type { AppThemePreset, AppToastSeverity } from './enums';

export interface AppToastNotificationPayload {
  readonly summary?: string;
  readonly detail: string;
  readonly severity?: AppToastSeverity;
  /** Duration in ms; default handled by service. */
  readonly lifeMs?: number;
}

/** Optional i18n params and literal overrides for {@link ToastNotificationService}. */
export interface ToastMessageOptions {
  readonly detailParams?: Record<string, unknown>;
  readonly summaryParams?: Record<string, unknown>;
  /** Skip `translate` for detail (e.g. API title). */
  readonly literalDetail?: boolean;
  /** Skip `translate` for summary. */
  readonly literalSummary?: boolean;
}

/**
 * Options for the app-wide confirm dialog (PrimeNG ConfirmDialog).
 * String fields are Transloco keys by default (same rules as toast messages: translate, else show as text).
 */
export interface AppConfirmDialogOptions {
  readonly message: string;
  readonly messageParams?: Record<string, unknown>;
  readonly literalMessage?: boolean;

  readonly header?: string;
  readonly headerParams?: Record<string, unknown>;
  readonly literalHeader?: boolean;

  readonly acceptLabel?: string;
  readonly acceptLabelParams?: Record<string, unknown>;
  readonly literalAcceptLabel?: boolean;

  readonly rejectLabel?: string;
  readonly rejectLabelParams?: Record<string, unknown>;
  readonly literalRejectLabel?: boolean;

  readonly icon?: string;
  readonly acceptButtonStyleClass?: string;
  readonly rejectButtonStyleClass?: string;
  readonly blockScroll?: boolean;
  readonly dismissableMask?: boolean;
}

/** SelectButton row for PrimeNG theme presets (settings UI). */
export interface ThemePresetSelectOption {
  readonly value: AppThemePreset;
  readonly label: string;
}

/** JsonPlaceholder todo shape used by the starter demo only. */
export interface DemoTodoDto {
  readonly userId: number;
  readonly id: number;
  readonly title: string;
  readonly completed: boolean;
}
