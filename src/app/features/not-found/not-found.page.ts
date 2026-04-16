import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { Button } from 'primeng/button';
import { combineLatest } from 'rxjs';

@Component({
  selector: 'app-not-found-page',
  imports: [TranslocoPipe, RouterLink, Button],
  templateUrl: './not-found.page.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundPage {
  private readonly documentTitle = inject(Title);
  private readonly translocoService = inject(TranslocoService);

  private readonly browserTitleParts = toSignal(
    combineLatest([
      this.translocoService.selectTranslate('notFound.title'),
      this.translocoService.selectTranslate('app.title'),
    ]),
  );

  private readonly syncBrowserTitle = effect(() => {
    const parts = this.browserTitleParts();
    if (parts === undefined) {
      return;
    }
    const [notFoundTitle, appTitle] = parts;
    this.documentTitle.setTitle(`${notFoundTitle} — ${appTitle}`);
  });
}
