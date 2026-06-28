'use client'

import EntryCard from '@/components/EntryCard'
import NewEntry from '@/components/NewEntry'
import { sentimentBucket, type SentimentBucket } from '@/utils/mood'
import Link from 'next/link'
import { useMemo, useState } from 'react'

type Filter = 'all' | SentimentBucket

interface Props {
  entries: any[]
  lang: string
  dict: {
    journal: {
      newEntry: string
      creating: string
      empty: string
      noResults: string
      searchPlaceholder: string
    }
    history: {
      positive: string
      neutral: string
      negative: string
    }
  }
}

const JournalList = ({ entries, lang, dict }: Props) => {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return entries.filter((entry) => {
      const matchesSearch =
        !term ||
        entry.content?.toLowerCase().includes(term) ||
        entry.analysis?.summary?.toLowerCase().includes(term) ||
        entry.analysis?.subject?.toLowerCase().includes(term) ||
        entry.analysis?.mood?.toLowerCase().includes(term)

      const matchesFilter =
        filter === 'all' ||
        (entry.analysis &&
          sentimentBucket(entry.analysis.sentimentScore) === filter)

      return matchesSearch && matchesFilter
    })
  }, [entries, search, filter])

  const filterButtons: { id: Filter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'positive', label: dict.history.positive },
    { id: 'neutral', label: dict.history.neutral },
    { id: 'negative', label: dict.history.negative },
  ]

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={dict.journal.searchPlaceholder}
          className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 sm:max-w-sm"
        />
        <div className="flex flex-wrap gap-2">
          {filterButtons.map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFilter(btn.id)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                filter === btn.id
                  ? 'bg-blue-500 text-white'
                  : 'bg-white text-gray-600 ring-1 ring-black/10 hover:bg-gray-50'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <NewEntry
          lang={lang}
          labels={{
            newEntry: dict.journal.newEntry,
            creating: dict.journal.creating,
          }}
        />
        {filtered.map((entry) => (
          <Link key={entry.id} href={`/${lang}/journal/${entry.id}`}>
            <EntryCard entry={entry} />
          </Link>
        ))}
      </div>

      {entries.length === 0 && (
        <p className="mt-12 text-center text-gray-400">{dict.journal.empty}</p>
      )}
      {entries.length > 0 && filtered.length === 0 && (
        <p className="mt-12 text-center text-gray-400">
          {dict.journal.noResults}
        </p>
      )}
    </div>
  )
}

export default JournalList
