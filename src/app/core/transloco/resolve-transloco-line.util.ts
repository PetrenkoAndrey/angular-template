import type { TranslocoService } from '@jsverse/transloco';
import { logError } from '@app/core/logging/app-logger';

/**
 * Resolves a Transloco key to translated text; if `translate` returns the same string (missing key),
 * keeps the input as plain text. Use `asLiteral` to skip translation.
 */
export function resolveTranslocoLine(
  transloco: TranslocoService,
  message: string,
  params?: Record<string, unknown>,
  asLiteral?: boolean,
): string {
  if (asLiteral) {
    return message;
  }
  try {
    const translated = transloco.translate(message, params ?? {});
    return translated !== message ? translated : message;
  } catch (e) {
    logError('resolveTranslocoLine', e);
    return message;
  }
}
