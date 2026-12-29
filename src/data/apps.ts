export interface App {
  /** Challenge day, from 1 to 30. */
  day: number
  name: string
  /** One or two short sentences, shown when the app is opened. */
  description: { en: string; fr: string }
  /** File name inside public/logos. */
  logo: string
  /** GitHub release page or direct link to its installer. Without it, the app is announced as "Coming soon". */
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
    release: 'https://github.com/zayqode/30-apps-challenge-apps/releases/download/flocolune-v1.0.0-beta.1/Flocolune_1.0.0-beta.1_x64-setup.exe',
  },
  {
    day: 2,
    name: 'Dropause',
    description: {
      en: 'Automatically cuts the silences out of your videos, right on your PC. Free, no account, no watermark.',
      fr: 'Coupe automatiquement les silences de tes vidéos, directement sur ton PC. Gratuit, sans compte ni filigrane.',
    },
    logo: 'dropause.png',
    release: 'https://github.com/zayqode/30-apps-challenge-apps/releases/download/dropause-v1.0.0-beta.1/Dropause_1.0.0_x64-setup.exe',
  },
  {
    day: 3,
    name: 'DaPluck',
    description: {
      en: 'Turns a list on a website into a table. Click one item, it finds the others and saves everything for Excel.',
      fr: 'Transforme la liste d’un site en tableau. Clique sur un élément, il trouve les autres et enregistre tout pour Excel.',
    },
    logo: 'dapluck.svg',
    release: 'https://github.com/zayqode/30-apps-challenge-apps/releases/download/dapluck-v1.0.0-beta.1/DaPluck_1.0.0_x64-setup.exe',
  },
  {
    day: 4,
    name: 'InkTell',
    description: {
      en: 'Estimates whether a text was written by an AI, right on your PC. It is an estimate, not proof.',
      fr: 'Estime si un texte a été écrit par une IA, directement sur ton PC. C’est une estimation, pas une preuve.',
    },
    logo: 'inktell.svg',
    release: 'https://github.com/zayqode/30-apps-challenge-apps/releases/download/inktell-v1.0.0-beta.1/InkTell_1.0.0_x64-setup.exe',
  },
  {
    day: 5,
    name: 'Refnce',
    description: {
      en: 'Turns a video of any app into a map of its screens, ready to give to your coding agent as a reference.',
      fr: 'Transforme la vidéo d’une app en carte de ses écrans, prête à donner comme référence à ton agent de code.',
    },
    logo: 'refnce.svg',
    release: 'https://github.com/zayqode/30-apps-challenge-apps/releases/download/refnce-v1.0.0-beta.1/Refnce_1.0.0_x64-setup.exe',
  },
]
