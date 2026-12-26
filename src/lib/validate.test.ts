import { describe, expect, it } from 'vitest'
import { challenge } from '../config'
import type { App } from '../data/apps'
import { validateChallenge } from './validate'

const valid: App = {
  day: 1,
  name: 'Timer',
  description: { en: 'A timer.', fr: 'Un minuteur.' },
  logo: 'timer.png',
  release: 'https://github.com/zayqode/timer/releases/latest',
}
const check = (...apps: Partial<App>[]) =>
  validateChallenge(
    apps.map((app) => ({ ...valid, ...app })),
    ['timer.png'],
    { ...challenge, startDate: '' },
  )

describe('validateChallenge', () => {
  it('accepts valid data and an empty list', () => {
    expect(check({}, { day: 30, release: 'https://github.com/zayqode/my.app/releases/tag/v1.0.0' })).toEqual([])
    expect(check()).toEqual([])
  })

  it.each(['exe', 'msi'])('accepts a direct link to an .%s installer', (ext) => {
    expect(check({ release: `https://github.com/zayqode/apps/releases/download/timer-v1.0.0/Timer_1.0.0.${ext}` })).toEqual([])
  })

  it.each(['missing.png', 'Timer.png', ''])('rejects the missing logo "%s"', (logo) => {
    expect(check({ logo })).toEqual([expect.stringContaining('not found in public/logos')])
  })

  it('rejects two apps on the same day', () => {
    expect(check({ name: 'A' }, { name: 'B' })).toEqual(['Day 1 is used twice: "A" and "B".'])
  })

  it.each([0, 31, -1, 1.5, NaN])('rejects day %s', (day) => {
    expect(check({ day })).toEqual([expect.stringContaining('from 1 to 30')])
  })

  it.each([
    'https://github.com/someone/timer/releases/latest',
    'https://github.com/zayqode/timer',
    'https://github.com/zayqode/timer/releases/tag/',
    'https://github.com/zayqode/timer/releases/download/v1.0.0/',
    'https://github.com/zayqode/timer/releases/download/v1.0.0/timer.zip',
    'https://github.com/someone/timer/releases/download/v1.0.0/timer.exe',
    'http://github.com/zayqode/timer/releases/latest',
    'https://github.com.evil.com/zayqode/timer/releases/latest',
    'https://example.com/?u=https://github.com/zayqode/timer/releases/latest',
    ' ',
  ])('rejects the release link "%s"', (release) => {
    expect(check({ release })).toEqual([expect.stringContaining('must look like')])
  })

  it.each([undefined, ''])('accepts an app without a release link (%s)', (release) => {
    expect(check({ release })).toEqual([])
  })

  it('rejects an empty name or description', () => {
    expect(check({ name: ' ' })).toEqual([expect.stringContaining('has no name')])
    expect(check({ description: { en: 'Hi', fr: '' } })).toEqual([expect.stringContaining('description is missing')])
  })

  it('rejects a start date that is not a real date', () => {
    expect(validateChallenge([], [], { ...challenge, startDate: '2027-02-30' })).toHaveLength(1)
  })
})
