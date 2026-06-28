'use client'

import { i18n } from '@/i18n/config'
import { usePathname, useRouter } from 'next/navigation'

const labels: Record<string, string> = {
  en: 'EN',
  ar: 'العربية',
}

const LanguageSwitcher = ({ lang }: { lang: string }) => {
  const pathname = usePathname()
  const router = useRouter()

  const switchTo = (locale: string) => {
    if (locale === lang) return
    const segments = pathname.split('/')
    segments[1] = locale
    router.push(segments.join('/') || '/')
  }

  return (
    <div className="flex items-center gap-1 rounded-full bg-gray-100 p-1">
      {i18n.locales.map((locale) => (
        <button
          key={locale}
          type="button"
          onClick={() => switchTo(locale)}
          className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
            locale === lang
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {labels[locale] ?? locale}
        </button>
      ))}
    </div>
  )
}

export default LanguageSwitcher
