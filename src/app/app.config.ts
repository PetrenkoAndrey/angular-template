import type { ApplicationConfig } from '@angular/core';
import { buildApplicationProviders } from '@app/core/config/build-application.providers';
import { environment } from '@env/environment';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: buildApplicationProviders(environment, routes),
};
