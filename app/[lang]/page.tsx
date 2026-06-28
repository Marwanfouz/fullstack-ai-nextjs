import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { auth } from '@clerk/nextjs/server'
import Link from 'next/link'

export default async function Home({ params }: { params: { lang: Locale } }) {
  const { userId } = await auth()
  const dict = await getDictionary(params.lang)
  const href = userId ? `/${params.lang}/journal` : `/${params.lang}/new-user`

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-black text-white">
      <div className="mx-auto w-full max-w-[600px] px-6">
        <h1 className="mb-4 text-6xl font-bold">{dict.home.title}</h1>
        <p className="mb-8 text-2xl text-white/60">{dict.home.subtitle}</p>
        <Link href={href}>
          <button className="rounded-lg bg-blue-600 px-6 py-3 text-xl transition-colors hover:bg-blue-700">
            {dict.home.cta}
          </button>
        </Link>
      </div>
    </div>
  )
}
