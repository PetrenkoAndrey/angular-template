import { APP_THEME_PRESET_IDS } from '@app/core/types/constants';
import { AppColorScheme, AppThemePreset } from '@app/core/types/enums';

export function isAppThemePreset(value: string): value is AppThemePreset {
  return (APP_THEME_PRESET_IDS as readonly string[]).includes(value);
}

export function isAppColorScheme(value: string): value is AppColorScheme {
  return (Object.values(AppColorScheme) as string[]).includes(value);
}
