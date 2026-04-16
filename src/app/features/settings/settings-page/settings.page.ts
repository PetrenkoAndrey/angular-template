import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { FormsModule } from '@angular/forms';
import { merge, of } from 'rxjs';
import { filter } from 'rxjs/operators';
import { Button } from 'primeng/button';
import { SelectButton } from 'primeng/selectbutton';
import { ToggleSwitch } from 'primeng/toggleswitch';
import { AppSettingsStore } from '@app/core/state/app-settings.store';
import { APP_THEME_PRESET_IDS } from '@app/core/types/constants';
import type { ThemePresetSelectOption } from '@app/core/types/interfaces';

@Component({
  selector: 'app-settings-page',
  imports: [TranslocoPipe, RouterLink, Button, SelectButton, ToggleSwitch, FormsModule],
  templateUrl: './settings.page.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsPage {
  private readonly translocoService = inject(TranslocoService);
  readonly appSettingsStore = inject(AppSettingsStore);

  /** Invalidates preset labels when language or loaded translation bundle changes. */
  private readonly presetOptionsReload = toSignal(
    merge(
      of(null),
      this.translocoService.langChanges$,
      this.translocoService.events$.pipe(filter((event) => event.type === 'translationLoadSuccess')),
    ),
    { initialValue: null },
  );

  protected readonly themePresetSelectOptions = computed((): ThemePresetSelectOption[] => {
    this.presetOptionsReload();
    this.translocoService.activeLang();
    return APP_THEME_PRESET_IDS.map((id) => ({
      value: id,
      label: this.translocoService.translate(`theme.presets.${id}`),
    }));
  });

  protected handleLanguageChange(value: string | null): void {
    if (!value) {
      return;
    }
    this.appSettingsStore.setActiveLangAndPersist(value);
  }

  protected handleThemePresetChange(value: string | null): void {
    this.appSettingsStore.applyThemePresetFromUiValue(value);
  }
}
