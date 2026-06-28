import Editor from '@/components/Editor'
import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { getUserFromClerkID } from '@/utils/auth'
import { prisma } from '@/utils/db'

const getEntry = async (id: string) => {
  const user = await getUserFromClerkID()
  const entry = await prisma.journalEntry.findUnique({
    where: {
      userId_id: {
        userId: user.id,
        id,
      },
    },
    include: {
      analysis: true,
    },
  })

  return entry
}

interface Props {
  params: {
    id: string
    lang: Locale
  }
}

const JournalEditorPage = async ({ params }: Props) => {
  const entry = await getEntry(params.id)
  const dict = await getDictionary(params.lang)

  return (
    <div className="h-[calc(100vh-60px)] w-full">
      <Editor
        entry={entry}
        lang={params.lang}
        dict={{ analysis: dict.analysis, common: dict.common }}
      />
    </div>
  )
}

export default JournalEditorPage
