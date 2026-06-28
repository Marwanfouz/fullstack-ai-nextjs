import { qa } from '@/utils/ai'
import { getUserFromClerkID } from '@/utils/auth'
import { prisma } from '@/utils/db'
import { NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const maxDuration = 60

export const POST = async (req: Request) => {
  try {
    const { question } = await req.json()

    const user = await getUserFromClerkID()
    const entries = await prisma.journalEntry.findMany({
      where: {
        userId: user.id,
      },
      select: {
        id: true,
        content: true,
        createdAt: true,
      },
    })

    if (entries.length === 0) {
      return NextResponse.json({
        data: 'You have no journal entries yet. Write one first!',
      })
    }

    const answer = await qa(question, entries)

    return NextResponse.json({ data: answer })
  } catch (error) {
    console.error('Error in /api/question:', error)
    return NextResponse.json(
      { error: 'Failed to answer the question.' },
      { status: 500 }
    )
  }
}
