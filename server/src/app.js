import cors from 'cors'
import express from 'express'
import { env } from './config/env.js'
import { errorHandler } from './middleware/errorHandler.js'
import { notFoundHandler } from './middleware/notFound.js'
import apiRouter from './routes/index.js'
import { AppError } from './utils/AppError.js'

const app = express()

app.disable('x-powered-by')

// CORS configured for local Vite frontend (and any origins in CLIENT_ORIGIN)
app.use(
  cors({
    origin(origin, callback) {
      // Allow non-browser tools (curl, server-to-server) with no Origin header
      if (!origin || env.clientOrigins.includes(origin)) {
        callback(null, true)
        return
      }
      callback(
        new AppError(`CORS blocked origin: ${origin}`, 403, 'CORS_FORBIDDEN')
      )
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
)

app.use(express.json({ limit: '1mb' }))
app.use(express.urlencoded({ extended: true, limit: '1mb' }))

app.use('/api', apiRouter)

app.use(notFoundHandler)
app.use(errorHandler)

export default app
