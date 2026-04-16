import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs/operators';
import { GLOBAL_LOADING_SKIP_HEADER, I18N_ASSET_PATH_SNIPPET } from '@app/core/types/constants';
import { LoadingService } from '@app/core/services/loading.service';

export const httpLoadingInterceptor: HttpInterceptorFn = (req, next) => {
  const skipByHeader = req.headers.has(GLOBAL_LOADING_SKIP_HEADER);
  const skipI18nAssets = req.url.includes(I18N_ASSET_PATH_SNIPPET);

  if (skipByHeader || skipI18nAssets) {
    return next(req);
  }

  const loadingService = inject(LoadingService);
  loadingService.beginPage();

  return next(req).pipe(
    finalize(() => {
      loadingService.endPage();
    }),
  );
};
