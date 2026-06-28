import { analyze } from '@/utils/ai'
import { getUserFromClerkID } from '@/utils/auth'
import { prisma } from '@/utils/db'
import { revalidatePath } from 'next/cache'
import { NextResponse } from 'next/server'

export const PATCH = async (
  request: Request,
  { params }: { params: { id: string } }
) => {
  const { content } = await request.json()
  const user = await getUserFromClerkID()
  const updatedEntry = await prisma.journalEntry.update({
    where: {
      userId_id: {
        userId: user.id,
        id: params.id,
      },
    },
    data: {
      content,
    },
  })
  const analysis = await analyze(content)
  const update = await prisma.entryAnalysis.upsert({
    where: {
      entryId: updatedEntry.id,
    },
    create: {
      entryId: updatedEntry.id,
      userId: user.id,
      ...analysis,
    },
    update: {
      ...analysis,
    },
  })

  return NextResponse.json({ data: { ...updatedEntry, analysis: update } })
}

export const DELETE = async (
  _request: Request,
  { params }: { params: { id: string } }
) => {
  const user = await getUserFromClerkID()

  await prisma.journalEntry.delete({
    where: {
      userId_id: {
        userId: user.id,
        id: params.id,
      },
    },
  })

  revalidatePath('/journal')

  return NextResponse.json({ data: { id: params.id } })
}
