'use client'

import { createNewEntry } from '@/utils/api'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

interface Props {
  lang: string
  labels: {
    newEntry: string
    creating: string
  }
}

const NewEntry = ({ lang, labels }: Props) => {
  const router = useRouter()
  const [isCreating, setIsCreating] = useState(false)

  const handleOnClick = async () => {
    if (isCreating) return
    try {
      setIsCreating(true)
      const data = await createNewEntry()
      router.push(`/${lang}/journal/${data.id}`)
    } catch (error) {
      setIsCreating(false)
    }
  }

  return (
    <button
      type="button"
      disabled={isCreating}
      onClick={handleOnClick}
      className="flex h-full min-h-[140px] w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-300 bg-white text-gray-500 transition-colors hover:border-blue-400 hover:text-blue-500 disabled:cursor-wait disabled:opacity-60"
    >
      <span className="text-4xl leading-none">{isCreating ? '⏳' : '+'}</span>
      <span className="text-lg font-medium">
        {isCreating ? labels.creating : labels.newEntry}
      </span>
    </button>
  )
}

export default NewEntry
