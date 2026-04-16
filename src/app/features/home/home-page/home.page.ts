import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { Button } from 'primeng/button';
import { Card } from 'primeng/card';
import { environment } from '@env/environment';
import { delayMs } from '@app/core/utils/delay-ms.util';
import { logError } from '@app/core/logging/app-logger';
import {
  GLOBAL_LOADING_SKIP_HEADER,
  HOME_DEMO_API_MIN_LOADING_MS,
  HOME_LOADING_DEMO_MS,
} from '@app/core/types/constants';
import { AppConfirmService } from '@app/core/services/app-confirm.service';
import { AppSectionLoadingComponent } from '@app/core/shell/section-loading/section-loading.component';
import { LoadingService } from '@app/core/services/loading.service';
import { ToastNotificationService } from '@app/core/services/toast-notification.service';
import type { DemoTodoDto } from '@app/core/types/interfaces';
import { DemoCounterStore } from '../demo-counter.store';

@Component({
  selector: 'app-home-page',
  imports: [TranslocoPipe, RouterLink, Button, Card, AppSectionLoadingComponent],
  templateUrl: './home.page.html',
  providers: [DemoCounterStore],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {
  private readonly http = inject(HttpClient);
  protected readonly loadingService = inject(LoadingService);
  private readonly toastNotificationService = inject(ToastNotificationService);
  private readonly appConfirmService = inject(AppConfirmService);
  readonly demoCounterStore = inject(DemoCounterStore);

  private readonly demoApiHttpHeaders = new HttpHeaders().set(GLOBAL_LOADING_SKIP_HEADER, '1');

  protected readonly isComponentLoadingDemo = signal(false);

  protected handleToastSuccessClick(): void {
    this.toastNotificationService.showSuccess('home.toastSuccess', 'app.title');
  }

  protected handleToastErrorClick(): void {
    const err = new Error('Demo error payload');
    this.toastNotificationService.showError('home.toastError', 'errors.title', err);
  }

  protected async handleConfirmClick(): Promise<void> {
    try {
      const isAccepted = await this.appConfirmService.requestConfirmation({
        message: 'confirm.demoMessage',
      });
      if (isAccepted) {
        this.toastNotificationService.showInfo('common.yes', 'app.title');
      } else {
        this.toastNotificationService.showInfo('common.no', 'app.title');
      }
    } catch (e) {
      this.handleRequestFailure('HomePage.handleConfirmClick', e);
    }
  }

  protected async handleDemoApiOkClick(): Promise<void> {
    try {
      const data = await this.fetchDemoJsonWithPageLoading<DemoTodoDto>('/todos/1');
      this.toastNotificationService.showSuccess(data.title, 'home.demoApiOk', {
        literalDetail: true,
      });
    } catch (e) {
      this.handleRequestFailure('HomePage.handleDemoApiOkClick', e);
    }
  }

  protected async handleDemoApiFailClick(): Promise<void> {
    try {
      await this.fetchDemoJsonWithPageLoading<unknown>('/not-a-real-path-404');
    } catch (e) {
      this.handleRequestFailure('HomePage.handleDemoApiFailClick', e);
    }
  }

  protected async handleTestPageLoadingClick(): Promise<void> {
    if (this.loadingService.isPageLoading()) {
      return;
    }
    try {
      await this.loadingService.runWithMinimumVisibleDuration(HOME_LOADING_DEMO_MS, () => Promise.resolve());
    } catch (e) {
      this.handleRequestFailure('HomePage.handleTestPageLoadingClick', e);
    }
  }

  protected async handleTestComponentLoadingClick(): Promise<void> {
    if (this.isComponentLoadingDemo()) {
      return;
    }
    try {
      this.isComponentLoadingDemo.set(true);
      await delayMs(HOME_LOADING_DEMO_MS);
    } catch (e) {
      this.handleRequestFailure('HomePage.handleTestComponentLoadingClick', e);
    } finally {
      this.isComponentLoadingDemo.set(false);
    }
  }

  private handleRequestFailure(context: string, error: unknown): void {
    logError(context, error);
    this.toastNotificationService.showHttpError(error);
  }

  private fetchDemoJsonWithPageLoading<T>(path: string): Promise<T> {
    return this.loadingService.runWithMinimumVisibleDuration(HOME_DEMO_API_MIN_LOADING_MS, () =>
      firstValueFrom(
        this.http.get<T>(`${environment.demoApiBaseUrl}${path}`, {
          headers: this.demoApiHttpHeaders,
        }),
      ),
    );
  }
}
