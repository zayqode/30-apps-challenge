import type { App } from '../data/apps'

/** Apps that can be downloaded, in day order. Apps without a release are only announced. */
export function publishedApps(apps: App[]): App[] {
  return apps.filter((app) => app.release).sort((a, b) => a.day - b.day)
}
