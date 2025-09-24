import { router, publicProcedure } from '../init'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export const authRouter = router({
  getSession: publicProcedure.query(async () => {
    return await getServerSession(authOptions)
  }),
})
