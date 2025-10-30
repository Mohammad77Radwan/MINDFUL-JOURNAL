export type Locale = "en" | "es" | "fr" | "de" | "it" | "pt" | "ja" | "zh" | "ko"

export const defaultLocale: Locale = "en"

export const locales: Locale[] = ["en", "es", "fr", "de", "it", "pt", "ja", "zh", "ko"]

export const localeNames: Record<Locale, string> = {
  en: "English",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
  it: "Italiano",
  pt: "Português",
  ja: "日本語",
  zh: "中文",
  ko: "한국어",
}

// Translation dictionary structure
export interface Translations {
  common: {
    appName: string
    tagline: string
    write: string
    insights: string
    settings: string
    save: string
    cancel: string
    delete: string
    export: string
    import: string
  }
  journal: {
    newEntry: string
    editEntry: string
    deleteEntry: string
    title: string
    content: string
    mood: string
  }
  ai: {
    assistant: string
    generatePrompt: string
    improveWriting: string
    expandIdea: string
    proofread: string
    translate: string
  }
}

// English translations (default)
export const translations: Record<Locale, Translations> = {
  en: {
    common: {
      appName: "MindfulJournal",
      tagline: "Your private space for reflection",
      write: "Write",
      insights: "Insights",
      settings: "Settings",
      save: "Save",
      cancel: "Cancel",
      delete: "Delete",
      export: "Export",
      import: "Import",
    },
    journal: {
      newEntry: "New Entry",
      editEntry: "Edit Entry",
      deleteEntry: "Delete Entry",
      title: "Title",
      content: "Content",
      mood: "Mood",
    },
    ai: {
      assistant: "AI Writing Assistant",
      generatePrompt: "Get Writing Prompt",
      improveWriting: "Improve Writing",
      expandIdea: "Expand Idea",
      proofread: "Proofread Text",
      translate: "Translate Text",
    },
  },
  // Placeholder for other languages - would be populated with actual translations
  es: {} as Translations,
  fr: {} as Translations,
  de: {} as Translations,
  it: {} as Translations,
  pt: {} as Translations,
  ja: {} as Translations,
  zh: {} as Translations,
  ko: {} as Translations,
}

export function getTranslations(locale: Locale = defaultLocale): Translations {
  return translations[locale] || translations[defaultLocale]
}

export function getUserLocale(): Locale {
  if (typeof window === "undefined") return defaultLocale

  const stored = localStorage.getItem("locale")
  if (stored && locales.includes(stored as Locale)) {
    return stored as Locale
  }

  const browserLocale = navigator.language.split("-")[0] as Locale
  return locales.includes(browserLocale) ? browserLocale : defaultLocale
}

export function setUserLocale(locale: Locale): void {
  if (typeof window === "undefined") return
  localStorage.setItem("locale", locale)
}
