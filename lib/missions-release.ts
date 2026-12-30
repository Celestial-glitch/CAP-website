/**
 * Shared release gate for participant missions / tasks on the CAP portal.
 *
 * Missions unlock starting 30 December 2026 at 00:00:00 IST (Asia/Kolkata).
 */
export const MISSIONS_RELEASE_DATE_ISO = "2026-12-30T00:00:00+05:30";
export const MISSIONS_RELEASE_LABEL = "30 December 2026";
export const MISSIONS_RELEASE_TIMESTAMP_MS = Date.parse(MISSIONS_RELEASE_DATE_ISO);

export function areMissionsReleased(now: number = Date.now()): boolean {
  return now >= MISSIONS_RELEASE_TIMESTAMP_MS;
}
