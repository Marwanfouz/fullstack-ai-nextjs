import type { Locale } from '@/i18n/config'
import { prisma } from '@/utils/db'
import { currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'

const createNewUser = async (lang: Locale) => {
  const user = await currentUser()

  if (user) {
    const match = await prisma.user.findUnique({
      where: {
        clerkId: user.id as string,
      },
    })

    if (!match) {
      await prisma.user.create({
        data: {
          clerkId: user.id,
          email: user.emailAddresses[0].emailAddress,
        },
      })
    }
  }
  redirect(`/${lang}/journal`)
}

const NewUser = async ({ params }: { params: { lang: Locale } }) => {
  await createNewUser(params.lang)
  return null
}

export default NewUser
