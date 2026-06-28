'use client'

import DeleteEntryButton from '@/components/DeleteEntryButton'
import { updateEntry } from '@/utils/api'
import { formatSentiment, moodEmoji } from '@/utils/mood'
import { useState } from 'react'
import { useAutosave } from 'react-autosave'

interface Props {
  entry: any
  lang: string
  dict: {
    analysis: {
      title: string
      summary: string
      subject: string
      mood: string
      negative: string
      sentiment: string
      true: string
      false: string
    }
    common: {
      saving: string
      saved: string
      delete: string
      deleting: string
      confirmDelete: string
    }
  }
}

const Editor = ({ entry, lang, dict }: Props) => {
  const [value, setValue] = useState(entry.content)
  const [isSaving, setIsSaving] = useState(false)
  const [hasSaved, setHasSaved] = useState(false)
  const [analysis, setAnalysis] = useState(entry?.analysis || {})

  const { mood, summary, subject, negative, color, sentimentScore } = analysis
  const analysisData = [
    { name: dict.analysis.summary, value: summary },
    { name: dict.analysis.subject, value: subject },
    { name: dict.analysis.mood, value: mood },
    {
      name: dict.analysis.sentiment,
      value: sentimentScore != null ? formatSentiment(sentimentScore) : '—',
    },
    {
      name: dict.analysis.negative,
      value: negative ? dict.analysis.true : dict.analysis.false,
    },
  ]

  useAutosave({
    data: value,
    onSave: async (_value) => {
      if (_value === entry.content) return
      setIsSaving(true)
      setHasSaved(false)
      const data = await updateEntry(entry.id, _value)
      setAnalysis(data.analysis)
      entry.content = _value
      setIsSaving(false)
      setHasSaved(true)
    },
  })

  return (
    <div className="grid h-full w-full grid-cols-1 md:grid-cols-3">
      <div className="relative col-span-2 flex flex-col">
        <div className="flex items-center justify-between border-b border-black/10 px-8 py-3 text-sm">
          <span className="text-gray-500">
            {isSaving ? (
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 animate-spin rounded-full border-2 border-gray-300 border-t-blue-500" />
                {dict.common.saving}
              </span>
            ) : hasSaved ? (
              <span className="text-green-600">✓ {dict.common.saved}</span>
            ) : null}
          </span>
          <DeleteEntryButton
            entryId={entry.id}
            lang={lang}
            labels={{
              delete: dict.common.delete,
              deleting: dict.common.deleting,
              confirmDelete: dict.common.confirmDelete,
            }}
          />
        </div>
        <textarea
          className="w-full flex-1 resize-none p-8 text-xl outline-none"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </div>
      <div className="border-t border-black/10 md:border-l md:border-t-0">
        <div
          className="flex items-center justify-between px-6 py-10"
          style={{ backgroundColor: color || '#e5e7eb' }}
        >
          <h2 className="text-2xl">{dict.analysis.title}</h2>
          {sentimentScore != null && (
            <span className="text-4xl">{moodEmoji(sentimentScore)}</span>
          )}
        </div>
        <div>
          <ul>
            {analysisData.map((data) => (
              <li
                key={data.name}
                className="flex items-center justify-between gap-4 border-t border-black/10 px-4 py-4"
              >
                <span className="text-lg font-semibold">{data.name}</span>
                <span className="text-right text-gray-700">{data.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Editor
