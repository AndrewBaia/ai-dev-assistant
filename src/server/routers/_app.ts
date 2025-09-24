import { router } from '../init'
import { authRouter } from './auth'
import { aiRouter } from './ai'
import { projectRouter } from './project'

export const appRouter = router({
  auth: authRouter,
  ai: aiRouter,
  project: projectRouter,
})

export type AppRouter = typeof appRouter
