// Measurements normally arrive about every 15 seconds; REST refresh is every 30 s.
// A 90-second limit allows for polling and short interruptions without showing old data as live.
export const MEASUREMENT_STALE_AFTER_MS = 90_000;
export function isFreshMeasurement(value: string | null | undefined, nowMs = Date.now()): boolean {
  if (!value) return false;
  const at = Date.parse(value);
  const age = nowMs - at;
  return Number.isFinite(at) && age >= -30_000 && age <= MEASUREMENT_STALE_AFTER_MS;
}
