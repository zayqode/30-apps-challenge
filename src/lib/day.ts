import type { Challenge } from '../config.ts'

export type ChallengeStatus = { phase: 'soon' } | { phase: 'running'; day: number } | { phase: 'over' }

const DAY_MS = 86_400_000

/** Parses 'YYYY-MM-DD' to a UTC timestamp, or null when it is not a real date. */
export function parseDate(value: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) return null
  const time = Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
  return new Date(time).toISOString().startsWith(value) ? time : null
}

function calendarDay(now: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(now)
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value)
  return Date.UTC(get('year'), get('month') - 1, get('day'))
}

export function getStatus(
  now: Date,
  { startDate, timeZone, totalDays }: Pick<Challenge, 'startDate' | 'timeZone' | 'totalDays'>,
): ChallengeStatus {
  const start = parseDate(startDate)
  if (start === null) return { phase: 'soon' }
  const day = Math.round((calendarDay(now, timeZone) - start) / DAY_MS) + 1
  if (day < 1) return { phase: 'soon' }
  if (day > totalDays) return { phase: 'over' }
  return { phase: 'running', day }
}
