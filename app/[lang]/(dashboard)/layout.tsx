import LanguageSwitcher from '@/components/LanguageSwitcher'
import { getDictionary } from '@/i18n/get-dictionary'
import type { Locale } from '@/i18n/config'
import { UserButton } from '@clerk/nextjs'
import Link from 'next/link'

const DashboardLayout = async ({
  children,
  params,
}: {
  children: React.ReactNode
  params: { lang: Locale }
}) => {
  const { lang } = params
  const dict = await getDictionary(lang)

  const links = [
    { name: dict.nav.journals, href: `/${lang}/journal` },
    { name: dict.nav.history, href: `/${lang}/history` },
  ]

  return (
    <div className="relative h-screen w-screen">
      <aside className="absolute inset-y-0 start-0 h-full w-[200px] border-e border-black/10">
        <div className="my-4 px-4">
          <span className="text-3xl font-bold">{dict.common.appName}</span>
        </div>
        <nav>
          <ul className="px-4">
            {links.map((link) => (
              <li key={link.href} className="my-4 text-xl">
                <Link
                  href={link.href}
                  className="text-gray-700 transition-colors hover:text-blue-600"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <div className="ms-[200px] h-full w-[calc(100vw-200px)]">
        <header className="h-[60px] border-b border-black/10">
          <nav className="h-full px-4">
            <div className="flex h-full items-center justify-end gap-4">
              <LanguageSwitcher lang={lang} />
              <UserButton afterSignOutUrl="/" />
            </div>
          </nav>
        </header>
        <div className="h-[calc(100vh-60px)] overflow-y-auto">{children}</div>
      </div>
    </div>
  )
}

export default DashboardLayout
