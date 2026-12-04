export type EventMap = Record<string, Record<string, unknown>>;

/**
 * Analytics is intentionally disabled in this build. The helper stays so
 * components can keep a single, typed call site without shipping a vendor SDK.
 */
export function trackEvent(
  _eventName: string,
  properties: Record<string, unknown> = {},
): void {
  void properties;
}
