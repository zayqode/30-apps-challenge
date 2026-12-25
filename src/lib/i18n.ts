import { useEffect, useState } from "react";

const en = {
  title: "30 Apps Challenge",
  switchLabel: "Français",
  day: (day: number, total: number) => `Day ${day} / ${total}`,
  soon: "Coming soon",
  over: (total: number) => `The ${total} days are up`,
  published: (n: number) => `${n} ${n === 1 ? "app" : "apps"} published`,
  windows: "All the apps run on Windows.",
  phone: "On your phone? Look around, then open this page on a PC to download.",
  tileDay: (day: number) => `Day ${day}`,
  today: "Today",
  waiting: "not published yet",
  download: "Download",
  downloadLabel: (name: string) => `Download ${name} for Windows`,
  windowsApp: "This app runs on Windows.",
  windowsAppPhone: "Open this page on a PC to install it.",
  comingSoon: "Coming soon",
  notAvailable: "The download isn’t available yet. Check back soon!",
  close: "Close",
  profile: "zayqode on GitHub",
};

const fr: typeof en = {
  title: "30 applications Challenge",
  switchLabel: "English",
  day: (day, total) => `Jour ${day} / ${total}`,
  soon: "Bientôt",
  over: (total) => `Les ${total} jours sont écoulés`,
  published: (n) => `${n} ${n < 2 ? "app publiée" : "apps publiées"}`,
  windows: "Toutes les apps sont pour Windows.",
  phone:
    "Sur téléphone ? Fais le tour, puis ouvre cette page sur un PC pour télécharger.",
  tileDay: (day) => `Jour ${day}`,
  today: "Aujourd’hui",
  waiting: "pas encore publiée",
  download: "Télécharger",
  downloadLabel: (name) => `Télécharger ${name} pour Windows`,
  windowsApp: "Cette app est pour Windows.",
  windowsAppPhone: "Ouvre cette page sur un PC pour l’installer.",
  comingSoon: "Bientôt disponible",
  notAvailable:
    "Le téléchargement n’est pas encore disponible. Reviens bientôt !",
  close: "Fermer",
  profile: "zayqode sur GitHub",
};

const messages = { en, fr };
export type Lang = keyof typeof messages;
export type Messages = typeof en;

const STORAGE_KEY = "lang";

function storedLang(): Lang {
  try {
    return localStorage.getItem(STORAGE_KEY) === "fr" ? "fr" : "en";
  } catch {
    return "en"; // Storage can be blocked in in-app browsers.
  }
}

export function useLang() {
  const [lang, setLang] = useState<Lang>(storedLang);
  const t = messages[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.title;
  }, [lang, t]);

  const toggle = () => {
    const next: Lang = lang === "en" ? "fr" : "en";
    setLang(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The choice still applies to this visit.
    }
  };

  return { lang, t, toggle, other: lang === "en" ? "fr" : "en" };
}
