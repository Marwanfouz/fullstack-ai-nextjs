'use client'

import { deleteEntry } from '@/utils/api'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

interface Props {
  entryId: string
  lang: string
  labels: {
    delete: string
    deleting: string
    confirmDelete: string
  }
}

const DeleteEntryButton = ({ entryId, lang, labels }: Props) => {
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    if (!window.confirm(labels.confirmDelete)) return
    try {
      setIsDeleting(true)
      await deleteEntry(entryId)
      router.push(`/${lang}/journal`)
      router.refresh()
    } catch (error) {
      setIsDeleting(false)
      window.alert('Could not delete the entry. Please try again.')
    }
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={isDeleting}
      className="text-sm font-medium text-red-600 hover:text-red-700 disabled:opacity-50 transition-colors"
    >
      {isDeleting ? labels.deleting : labels.delete}
    </button>
  )
}

export default DeleteEntryButton
