import app from './app.js'
import { connectDatabase, disconnectDatabase } from './config/database.js'
import { env } from './config/env.js'

let server

async function startServer() {
  if (!env.jwtSecret) {
    console.warn(
      '[config] JWT_SECRET is not set. Configure server/.env before implementing authentication.'
    )
  }

  try {
    await connectDatabase()
  } catch {
    if (env.isProduction) {
      process.exit(1)
    }
    console.warn(
      '[server] Starting in degraded development mode without a database connection.'
    )
  }

  server = app.listen(env.port, () => {
    console.log(
      `[server] Gootota Oromoo API listening on http://localhost:${env.port} (${env.nodeEnv})`
    )
  })
}

async function shutdown(signal) {
  console.log(`[server] Received ${signal}. Shutting down gracefully...`)
  try {
    if (server) {
      await new Promise((resolve, reject) => {
        server.close((err) => (err ? reject(err) : resolve()))
      })
    }
    await disconnectDatabase()
    process.exit(0)
  } catch (error) {
    console.error('[server] Error during shutdown:', error.message)
    process.exit(1)
  }
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))

startServer()
