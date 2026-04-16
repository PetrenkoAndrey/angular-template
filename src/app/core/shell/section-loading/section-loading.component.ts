import { booleanAttribute, ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { ProgressSpinner } from 'primeng/progressspinner';

/**
 * Scoped loading overlay + {@link ProgressSpinner} for a single component region
 * (`AppLoadingPresentation.Component` in `enums.ts`).
 * For full-page overlay use {@link LoadingService} (page scope) + {@link GlobalUiComponent}.
 */
@Component({
  selector: 'app-section-loading',
  imports: [ProgressSpinner],
  templateUrl: './section-loading.component.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppSectionLoadingComponent {
  private readonly translocoService = inject(TranslocoService);

  /** When true, shows overlay and spinner over projected content. */
  readonly isActive = input(false, { alias: 'active', transform: booleanAttribute });

  /** Minimum height of the host so the overlay has area (px). */
  readonly minHeightPx = input(120, { alias: 'minHeight' });

  /** Accessible label for the busy region. */
  protected readonly ariaLabelText = computed(() => {
    this.translocoService.activeLang();
    return this.translocoService.translate('common.loading');
  });
}
