import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { ProgressSpinner } from 'primeng/progressspinner';
import { Toast } from 'primeng/toast';
import { APP_CONFIRM_DIALOG_KEY } from '@app/core/types/constants';
import { LoadingService } from '@app/core/services/loading.service';

@Component({
  selector: 'app-global-ui',
  imports: [Toast, ConfirmDialog, ProgressSpinner],
  templateUrl: './global-ui.component.html',
  host: { class: 'contents' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GlobalUiComponent {
  private readonly translocoService = inject(TranslocoService);
  protected readonly confirmDialogKey = APP_CONFIRM_DIALOG_KEY;
  protected readonly loadingService = inject(LoadingService);

  /** Accessible label for the HTTP loading indicator (follows active language). */
  protected readonly httpLoadingAriaLabel = computed(() => {
    this.translocoService.activeLang();
    return this.translocoService.translate('common.loading');
  });
}
