import { moodEmoji } from '@/utils/mood'

const EntryCard = ({ entry }) => {
  const date = new Date(entry.createdAt).toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
  const analysis = entry.analysis
  const color = analysis?.color || '#e5e7eb'
  const preview = (entry.content || '').trim() || '...'

  return (
    <div className="group h-full overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5 transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div
        className="flex items-center justify-between px-4 py-3"
        style={{ backgroundColor: color }}
      >
        <span className="text-sm font-medium text-black/70">{date}</span>
        {analysis && (
          <span className="text-2xl" title={analysis.mood}>
            {moodEmoji(analysis.sentimentScore)}
          </span>
        )}
      </div>
      <div className="px-4 py-4">
        {analysis?.mood && (
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-gray-400">
            {analysis.mood}
          </p>
        )}
        <p className="line-clamp-3 text-gray-700">
          {analysis?.summary || preview}
        </p>
      </div>
    </div>
  )
}

export default EntryCard
