import { describe, expect, it } from 'vitest'
import { getStatus, parseDate } from './day'

const config = { startDate: '2027-01-01', timeZone: 'Pacific/Noumea', totalDays: 30 }
const at = (iso: string, startDate = config.startDate) => getStatus(new Date(iso), { ...config, startDate })

describe('getStatus', () => {
  it('is "soon" while the start date is empty', () => {
    expect(at('2027-01-10T00:00:00Z', '')).toEqual({ phase: 'soon' })
  })

  // Noumea is UTC+11: its midnight is 13:00 UTC the day before.
  it('switches to day 1 at midnight in Noumea', () => {
    expect(at('2026-12-31T12:59:59Z')).toEqual({ phase: 'soon' })
    expect(at('2026-12-31T13:00:00Z')).toEqual({ phase: 'running', day: 1 })
  })

  it('switches to day 2 at the next midnight in Noumea', () => {
    expect(at('2027-01-01T12:59:59Z')).toEqual({ phase: 'running', day: 1 })
    expect(at('2027-01-01T13:00:00Z')).toEqual({ phase: 'running', day: 2 })
  })

  it('is over once day 30 ends', () => {
    expect(at('2027-01-30T12:59:59Z')).toEqual({ phase: 'running', day: 30 })
    expect(at('2027-01-30T13:00:00Z')).toEqual({ phase: 'over' })
  })

  it('counts across a leap day', () => {
    expect(at('2028-03-01T00:00:00Z', '2028-02-28')).toEqual({ phase: 'running', day: 3 })
  })
})

describe('parseDate', () => {
  it.each(['', '2027-02-30', '2027-13-01', '01/01/2027', '2027-1-1'])('rejects "%s"', (value) => {
    expect(parseDate(value)).toBeNull()
  })
})
