
import { Router } from 'express'
import healthRoutes from './healthRoutes.js'
import heroRoutes from './heroRoutes.js'
import authRoutes from './authRoutes.js'
import submissionRoutes from './submissionRoutes.js'
import adminRoutes from './adminRoutes.js'

const apiRouter = Router()

apiRouter.use('/health', healthRoutes)
apiRouter.use('/heroes', heroRoutes)
apiRouter.use('/auth', authRoutes)
apiRouter.use('/submissions', submissionRoutes)
apiRouter.use('/admin', adminRoutes)

export default apiRouter
