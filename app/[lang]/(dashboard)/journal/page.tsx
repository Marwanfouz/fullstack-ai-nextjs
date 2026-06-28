import JournalList from '@/components/JournalList'
import Question from '@/components/Question'
import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { getUserFromClerkID } from '@/utils/auth'
import { prisma } from '@/utils/db'

const getEntries = async () => {
  const user = await getUserFromClerkID()
  const entries = await prisma.journalEntry.findMany({
    where: {
      userId: user.id,
    },
    orderBy: {
      createdAt: 'desc',
    },
    include: {
      analysis: true,
    },
  })

  return entries
}

const JournalPage = async ({ params }: { params: { lang: Locale } }) => {
  const { lang } = params
  const dict = await getDictionary(lang)
  const entries = await getEntries()

  return (
    <div className="h-full bg-zinc-100/50 px-6 py-8">
      <h1 className="mb-8 text-4xl font-bold">{dict.journal.title}</h1>
      <div className="mb-8">
        <Question dict={dict.question} />
      </div>
      <JournalList
        entries={entries}
        lang={lang}
        dict={{ journal: dict.journal, history: dict.history }}
      />
    </div>
  )
}

export default JournalPage
