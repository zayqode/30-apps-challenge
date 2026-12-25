import { expect, it } from 'vitest'
import type { App } from '../data/apps'
import { publishedApps } from './published'

const app = (day: number, release?: string): App => ({
  day,
  name: `App ${day}`,
  description: { en: 'Hi', fr: 'Salut' },
  logo: 'a.png',
  release,
})
const link = 'https://github.com/zayqode/a/releases/latest'

it('counts only the apps that have a release link', () => {
  expect(publishedApps([app(1), app(2, link), app(3, '')]).map((a) => a.day)).toEqual([2])
  expect(publishedApps([])).toEqual([])
})

it('returns the apps in day order', () => {
  expect(publishedApps([app(5, link), app(2, link)]).map((a) => a.day)).toEqual([2, 5])
})
