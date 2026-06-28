import type { Locale } from './config'
import en from './dictionaries/en.json'

const dictionaries = {
  en: () => import('./dictionaries/en.json').then((m) => m.default),
  ar: () => import('./dictionaries/ar.json').then((m) => m.default),
}

export type Dictionary = typeof en

export const getDictionary = async (locale: Locale | string): Promise<Dictionary> => {
  const loader = dictionaries[locale as Locale] ?? dictionaries.en
  return loader()
}
