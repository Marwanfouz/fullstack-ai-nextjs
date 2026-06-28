import { ClerkProvider } from '@clerk/nextjs'
import './globals.css'
import { Inter } from 'next/font/google'
import { i18n, dir, type Locale } from '@/i18n/config'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Mood',
  description: 'Track your mood and Analyse It',
}

export async function generateStaticParams() {
  return i18n.locales.map((lang) => ({ lang }))
}

export default function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { lang: Locale }
}) {
  return (
    <ClerkProvider>
      <html lang={params.lang} dir={dir(params.lang)}>
        <body className={inter.className}>{children}</body>
      </html>
    </ClerkProvider>
  )
}
