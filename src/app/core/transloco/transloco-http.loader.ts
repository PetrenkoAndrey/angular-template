import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import type { Translation, TranslocoLoader } from '@jsverse/transloco';
import { I18N_ASSET_PATH_SNIPPET } from '@app/core/types/constants';

@Injectable({ providedIn: 'root' })
export class TranslocoHttpLoader implements TranslocoLoader {
  private readonly http = inject(HttpClient);

  getTranslation(lang: string): ReturnType<TranslocoLoader['getTranslation']> {
    return this.http.get<Translation>(`${I18N_ASSET_PATH_SNIPPET}${lang}.json`);
  }
}
