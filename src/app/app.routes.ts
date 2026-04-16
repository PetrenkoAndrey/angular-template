import type { Routes } from '@angular/router';

/**
 * Default route is lazy-loaded so the initial bundle stays smaller for real apps
 * (PrimeNG + demo page load after first navigation).
 */
export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home-page/home.page').then((m) => m.HomePage),
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('./features/settings/settings-page/settings.page').then((m) => m.SettingsPage),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./features/not-found/not-found.page').then((m) => m.NotFoundPage),
  },
];
