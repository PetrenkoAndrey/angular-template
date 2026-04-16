/**
 * Lightweight structured logging for the browser console.
 * Prefer these helpers over raw console.* for consistent prefixes.
 */

export function logError(context: string, error: unknown): void {
  console.error(`[${context}]`, error);
}

export function logWarn(context: string, message: string, data?: unknown): void {
  if (data !== undefined) {
    console.warn(`[${context}] ${message}`, data);
    return;
  }
  console.warn(`[${context}] ${message}`);
}

export function logInfo(context: string, message: string, data?: unknown): void {
  if (data !== undefined) {
    console.info(`[${context}] ${message}`, data);
    return;
  }
  console.info(`[${context}] ${message}`);
}
