import path from 'node:path'
import { fileURLToPath } from 'node:url'
import dotenv from 'dotenv'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Always resolve `.env` relative to `server/` so startup works from any cwd.
dotenv.config({ path: path.resolve(__dirname, '../../.env') })

const DEFAULT_CLIENT_ORIGINS = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
]

function parsePort(rawPort) {
  const parsed = Number.parseInt(rawPort ?? '5000', 10)
  if (Number.isNaN(parsed) || parsed < 1 || parsed > 65535) {
    return 5000
  }
  return parsed
}

function parseClientOrigins(rawOrigins) {
  if (!rawOrigins || !rawOrigins.trim()) {
    return DEFAULT_CLIENT_ORIGINS
  }
  return rawOrigins
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
}

export const env = Object.freeze({
  nodeEnv: process.env.NODE_ENV?.trim() || 'development',
  isProduction: (process.env.NODE_ENV?.trim() || 'development') === 'production',
  port: parsePort(process.env.PORT),
  clientOrigins: parseClientOrigins(process.env.CLIENT_ORIGIN),
  mongodbUri: process.env.MONGODB_URI?.trim() || '',
  jwtSecret: process.env.JWT_SECRET?.trim() || '',
})
