export interface App {
  /** Challenge day, from 1 to 30. */
  day: number
  name: string
  /** One or two sentences, shown when the app is opened. */
  description: { en: string; fr: string }
  /** File name inside public/logos. */
  logo: string
  /** GitHub release page of the app. */
  release: string
}

export const apps: App[] = [
  {
    day: 1,
    name: 'Demo Timer',
    description: {
      en: 'A focus timer that stays in a corner of the screen and rings when it is time for a break.',
      fr: 'Un minuteur de concentration qui reste dans un coin de l’écran et sonne quand vient la pause.',
    },
    logo: 'demo-timer.svg',
    release: 'https://github.com/zayqode/demo-timer/releases/latest',
  },
  {
    day: 2,
    name: 'Demo Notes',
    description: {
      en: 'Quick notes that open with a keyboard shortcut and save themselves.',
      fr: 'Des notes rapides qui s’ouvrent avec un raccourci clavier et s’enregistrent toutes seules.',
    },
    logo: 'demo-notes.svg',
    release: 'https://github.com/zayqode/demo-notes/releases/latest',
  },
  {
    day: 3,
    name: 'Demo Palette',
    description: {
      en: 'Pick any color on the screen and keep it in a palette.',
      fr: 'Capture n’importe quelle couleur de l’écran et garde-la dans une palette.',
    },
    logo: 'demo-palette.svg',
    release: 'https://github.com/zayqode/demo-palette/releases/latest',
  },
]
