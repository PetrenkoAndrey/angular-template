/** User-facing light / dark appearance (persisted in `localStorage`). */
export enum AppColorScheme {
  Light = 'light',
  Dark = 'dark',
}

/** PrimeNG `@primeuix/themes` preset (Aura, Lara, Material). */
export enum AppThemePreset {
  Aura = 'aura',
  Lara = 'lara',
  Material = 'material',
}

/**
 * `Page` — full-viewport overlay (`LoadingService` + `GlobalUiComponent`, HTTP interceptor).
 * `Component` — scoped overlay (`AppSectionLoadingComponent` + local `signal` / `boolean`).
 */
export enum AppLoadingPresentation {
  Page = 'page',
  Component = 'component',
}

/** Maps to PrimeNG toast `severity`. */
export enum AppToastSeverity {
  Success = 'success',
  Info = 'info',
  Warn = 'warn',
  Error = 'error',
  Secondary = 'secondary',
  Contrast = 'contrast',
}
