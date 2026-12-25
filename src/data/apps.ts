export interface App {
  /** Challenge day, from 1 to 30. */
  day: number
  name: string
  /** One or two short sentences, shown when the app is opened. */
  description: { en: string; fr: string }
  /** File name inside public/logos. */
  logo: string
  /** GitHub release page. Without it, the app is announced as "Coming soon". */
  release?: string
}

export const apps: App[] = [
  {
    day: 1,
    name: 'Flocolune',
    description: {
      en: 'Let snow, rain or cherry blossom petals fall on your Windows desktop. The particles move away from your mouse.',
      fr: 'Fais tomber la neige, la pluie ou des pétales de cerisier sur ton bureau Windows. Les particules s’écartent de ta souris.',
    },
    logo: 'flocolune.svg',
  },
  {
    day: 2,
    name: 'Dropause',
    description: {
      en: 'Automatically cuts the silences out of your videos, right on your PC. Free, no account, no watermark.',
      fr: 'Coupe automatiquement les silences de tes vidéos, directement sur ton PC. Gratuit, sans compte ni filigrane.',
    },
    logo: 'dropause.svg',
  },
]
