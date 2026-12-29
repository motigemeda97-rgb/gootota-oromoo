import { Router } from 'express'
import { getDatabaseStatus } from '../config/database.js'
import { env } from '../config/env.js'

const router = Router()

router.get('/', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'gootota-oromoo-api',
    environment: env.nodeEnv,
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    database: getDatabaseStatus(),
    authConfigured: Boolean(env.jwtSecret),
  })
})

export default router
