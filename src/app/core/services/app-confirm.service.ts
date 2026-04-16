import { inject, Injectable } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { ConfirmationService } from 'primeng/api';
import { resolveTranslocoLine } from '@app/core/transloco/resolve-transloco-line.util';
import { APP_CONFIRM_DIALOG_KEY } from '@app/core/types/constants';
import type { AppConfirmDialogOptions } from '@app/core/types/interfaces';

@Injectable({ providedIn: 'root' })
export class AppConfirmService {
  private readonly confirmationService = inject(ConfirmationService);
  private readonly transloco = inject(TranslocoService);

  /**
   * Shows the global ConfirmDialog and resolves when the user accepts or rejects/closes.
   * Pass i18n keys (or literals with the same fallback rules as toasts).
   */
  requestConfirmation(options: AppConfirmDialogOptions): Promise<boolean> {
    return new Promise((resolve) => {
      let settled = false;

      const finish = (value: boolean): void => {
        if (settled) {
          return;
        }
        settled = true;
        resolve(value);
      };

      const message = resolveTranslocoLine(
        this.transloco,
        options.message,
        options.messageParams,
        options.literalMessage,
      );

      const header = this.resolveOptionalLine(
        options.header,
        options.headerParams,
        options.literalHeader,
        'confirm.defaultHeader',
      );
      const acceptLabel = this.resolveOptionalLine(
        options.acceptLabel,
        options.acceptLabelParams,
        options.literalAcceptLabel,
        'common.yes',
      );
      const rejectLabel = this.resolveOptionalLine(
        options.rejectLabel,
        options.rejectLabelParams,
        options.literalRejectLabel,
        'common.no',
      );

      this.confirmationService.confirm({
        key: APP_CONFIRM_DIALOG_KEY,
        header,
        message,
        icon: options.icon ?? 'pi pi-exclamation-triangle',
        acceptLabel,
        rejectLabel,
        acceptVisible: true,
        rejectVisible: true,
        acceptButtonStyleClass: options.acceptButtonStyleClass ?? 'p-button-primary',
        rejectButtonStyleClass: options.rejectButtonStyleClass ?? 'p-button-secondary p-button-text',
        blockScroll: options.blockScroll ?? true,
        dismissableMask: options.dismissableMask ?? false,
        closable: true,
        modal: true,
        defaultFocus: 'reject',
        accept: () => finish(true),
        reject: () => finish(false),
      });
    });
  }

  close(): void {
    this.confirmationService.close();
  }

  private resolveOptionalLine(
    text: string | undefined,
    params: Record<string, unknown> | undefined,
    literal: boolean | undefined,
    fallbackKey: string,
  ): string {
    return text !== undefined
      ? resolveTranslocoLine(this.transloco, text, params, literal)
      : resolveTranslocoLine(this.transloco, fallbackKey);
  }
}
