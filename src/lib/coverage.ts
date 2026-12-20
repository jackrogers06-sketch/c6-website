/**
 * Coverage-diagram maths. Sri Lanka (Asia/Colombo) is UTC+5:30 all year; the
 * UK is UTC+0 (GMT) in winter and UTC+1 (BST) in summer, so Sri Lanka is
 * 5h 30m ahead in winter and 4h 30m ahead in summer.
 */
export type Season = "gmt" | "bst";
export type Zone = "uk" | "lk";

export const LK_AHEAD_MINUTES: Record<Season, number> = { gmt: 330, bst: 270 };

export function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export function formatMinutes(mins: number): string {
  const day = 24 * 60;
  const m = ((mins % day) + day) % day;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}

/** A shift's start and end in both UK and Sri Lanka minutes-of-day (UK values may run past 24:00). */
export function shiftTimes(shift: { zone: Zone; start: string; end: string }, season: Season) {
  const ahead = LK_AHEAD_MINUTES[season];
  const s = toMinutes(shift.start);
  const e = toMinutes(shift.end);
  return shift.zone === "uk"
    ? { ukStart: s, ukEnd: e, lkStart: s + ahead, lkEnd: e + ahead }
    : { ukStart: s - ahead, ukEnd: e - ahead, lkStart: s, lkEnd: e };
}

/** Which UK season applies at a moment, using the browser's time-zone data. */
export function ukSeason(at = new Date()): Season {
  const name = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", timeZoneName: "short" })
    .formatToParts(at).find((p) => p.type === "timeZoneName")?.value;
  return name === "BST" ? "bst" : "gmt";
}
