interface StatItem {
  label: string
  value: string | number
  emoji: string
}

interface DistributionItem {
  label: string
  value: number
  color: string
}

interface Props {
  stats: StatItem[]
  distribution: {
    title: string
    items: DistributionItem[]
    total: number
  }
}

const Stats = ({ stats, distribution }: Props) => {
  return (
    <div className="mb-8 space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-black/5"
          >
            <div className="mb-1 text-3xl">{stat.emoji}</div>
            <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
            <div className="text-sm text-gray-500">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-black/5">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-400">
          {distribution.title}
        </h3>
        <div className="space-y-3">
          {distribution.items.map((item) => {
            const pct =
              distribution.total > 0
                ? Math.round((item.value / distribution.total) * 100)
                : 0
            return (
              <div key={item.label} className="flex items-center gap-3">
                <span className="w-20 text-sm text-gray-600">{item.label}</span>
                <div className="h-3 flex-1 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${pct}%`, backgroundColor: item.color }}
                  />
                </div>
                <span className="w-12 text-right text-sm text-gray-500">
                  {pct}%
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Stats
