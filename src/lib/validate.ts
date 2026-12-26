import type { Challenge } from '../config.ts'
import type { App } from '../data/apps.ts'
import { parseDate } from './day.ts'

/** Returns one readable message per problem; an empty array means the data is valid. */
export function validateChallenge(apps: App[], logoFiles: string[], challenge: Challenge): string[] {
  const { startDate, totalDays, githubUser } = challenge
  const errors: string[] = []
  const logos = new Set(logoFiles)
  const nameByDay = new Map<number, string>()
  const releaseUrl = new RegExp(`^https://github\\.com/${githubUser}/[\\w.-]+/releases/(latest|tag/[^/\\s?#]+|download/[^/\\s?#]+/[^/\\s?#]+\\.(exe|msi))$`)

  if (startDate !== '' && parseDate(startDate) === null) {
    errors.push(`startDate "${startDate}" in src/config.ts must be empty or a real date like 2027-01-31.`)
  }

  for (const app of apps) {
    const label = `"${app.name}" (day ${app.day})`

    if (app.name.trim() === '') errors.push(`The app of day ${app.day} has no name.`)

    if (app.description.en.trim() === '' || app.description.fr.trim() === '') {
      errors.push(`${label}: the description is missing in English or French.`)
    }

    if (!Number.isInteger(app.day) || app.day < 1 || app.day > totalDays) {
      errors.push(`${label}: the day must be a whole number from 1 to ${totalDays}.`)
    }

    const other = nameByDay.get(app.day)
    if (other !== undefined) errors.push(`Day ${app.day} is used twice: "${other}" and "${app.name}".`)
    else nameByDay.set(app.day, app.name)

    if (!logos.has(app.logo)) {
      errors.push(`${label}: logo "${app.logo}" not found in public/logos (upper and lower case matter).`)
    }

    if (app.release && !releaseUrl.test(app.release)) {
      errors.push(
        `${label}: release "${app.release}" must look like https://github.com/${githubUser}/my-app/releases/latest, .../releases/tag/v1.0.0 or .../releases/download/v1.0.0/my-app.exe (or .msi).`,
      )
    }
  }

  return errors
}
