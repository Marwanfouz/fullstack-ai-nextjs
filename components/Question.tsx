'use client'

import { askQuestion } from '@/utils/api'
import { useState } from 'react'

interface Props {
  dict: {
    placeholder: string
    ask: string
    thinking: string
    error: string
    empty: string
  }
}

const Question = ({ dict }: Props) => {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!question.trim() || loading) return

    setLoading(true)
    setError(null)
    setAnswer(null)

    try {
      const data = await askQuestion(question)
      setAnswer(data)
      setQuestion('')
    } catch (err) {
      setError(dict.error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-xl border border-black/10 bg-white p-4 shadow-sm">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="flex-1 rounded-lg border border-gray-300 p-3 text-lg outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-50"
          disabled={loading}
          placeholder={dict.placeholder}
        />
        <button
          disabled={loading || !question.trim()}
          type="submit"
          className="rounded-lg bg-blue-500 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? dict.thinking : dict.ask}
        </button>
      </form>

      {loading && (
        <div className="mt-4 flex items-center gap-2 text-gray-500">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-blue-500" />
          <span>{dict.thinking}</span>
        </div>
      )}

      {error && !loading && (
        <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-red-600">
          {error}
        </p>
      )}

      {answer && !loading && (
        <p className="mt-4 whitespace-pre-wrap rounded-lg bg-blue-50 px-4 py-3 text-lg text-gray-800">
          {answer}
        </p>
      )}

      {!answer && !loading && !error && (
        <p className="mt-4 text-sm text-gray-400">{dict.empty}</p>
      )}
    </div>
  )
}

export default Question
