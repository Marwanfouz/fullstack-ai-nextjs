import HistoryChart from '@/components/HistoryChart'
import Stats from '@/components/Stats'
import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { getUserFromClerkID } from '@/utils/auth'
import { prisma } from '@/utils/db'
import { formatSentiment, sentimentBucket } from '@/utils/mood'

const computeStreak = (dates: Date[]) => {
  if (dates.length === 0) return 0
  const days = new Set(
    dates.map((d) => new Date(d).toISOString().slice(0, 10))
  )
  let streak = 0
  const cursor = new Date()
  // Allow the streak to count from today or yesterday (in case today has no entry yet).
  if (!days.has(cursor.toISOString().slice(0, 10))) {
    cursor.setDate(cursor.getDate() - 1)
  }
  while (days.has(cursor.toISOString().slice(0, 10))) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

const getData = async () => {
  const user = await getUserFromClerkID()
  const analyses = await prisma.entryAnalysis.findMany({
    where: {
      userId: user.id,
    },
    orderBy: {
      createdAt: 'asc',
    },
  })

  const total = analyses.length
  const average =
    total > 0
      ? analyses.reduce((acc, curr) => acc + curr.sentimentScore, 0) / total
      : 0

  const weekAgo = new Date()
  weekAgo.setDate(weekAgo.getDate() - 7)
  const thisWeek = analyses.filter((a) => new Date(a.createdAt) >= weekAgo).length

  const positive = analyses.filter((a) => a.sentimentScore > 0).length
  const streak = computeStreak(analyses.map((a) => a.createdAt))

  const buckets = { positive: 0, neutral: 0, negative: 0 }
  analyses.forEach((a) => {
    buckets[sentimentBucket(a.sentimentScore)] += 1
  })

  return { analyses, average, total, thisWeek, positive, streak, buckets }
}

const HistoryPage = async ({ params }: { params: { lang: Locale } }) => {
  const dict = await getDictionary(params.lang)
  const { analyses, average, total, thisWeek, positive, streak, buckets } =
    await getData()

  const stats = [
    { label: dict.history.totalEntries, value: total, emoji: '📓' },
    { label: dict.history.thisWeek, value: thisWeek, emoji: '🗓️' },
    { label: dict.history.streak, value: streak, emoji: '🔥' },
    { label: dict.history.positiveDays, value: positive, emoji: '✨' },
  ]

  const distribution = {
    title: dict.history.moodDistribution,
    total,
    items: [
      { label: dict.history.positive, value: buckets.positive, color: '#22c55e' },
      { label: dict.history.neutral, value: buckets.neutral, color: '#9ca3af' },
      { label: dict.history.negative, value: buckets.negative, color: '#ef4444' },
    ],
  }

  return (
    <div className="h-full bg-zinc-100/50 px-6 py-8">
      <div className="mb-6 flex items-baseline justify-between">
        <h1 className="text-4xl font-bold">{dict.history.title}</h1>
        <span className="text-lg text-gray-500">
          {dict.history.avgSentiment}: {formatSentiment(average)}
        </span>
      </div>

      {total === 0 ? (
        <p className="mt-12 text-center text-gray-400">{dict.history.noData}</p>
      ) : (
        <>
          <Stats stats={stats} distribution={distribution} />
          <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-black/5">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-400">
              {dict.history.moodTrend}
            </h3>
            <div className="h-[60vh] w-full">
              <HistoryChart data={analyses} />
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default HistoryPage
