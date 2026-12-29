import mongoose from 'mongoose'
import { env } from './env.js'

const READY_STATE_LABELS = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
}

export function isDatabaseConfigured() {
  return Boolean(env.mongodbUri)
}

export function getDatabaseStatus() {
  if (!isDatabaseConfigured()) {
    return {
      configured: false,
      status: 'not_configured',
    }
  }

  return {
    configured: true,
    status: READY_STATE_LABELS[mongoose.connection.readyState] ?? 'disconnected',
  }
}

/**
 * Connects to MongoDB Atlas via Mongoose when `MONGODB_URI` is configured.
 * Leaves the HTTP server able to start cleanly for local health checks when unset.
 */
export async function connectDatabase() {
  if (!isDatabaseConfigured()) {
    console.warn(
      '[database] MONGODB_URI is not set. Skipping MongoDB connection; configure server/.env to connect to MongoDB Atlas.'
    )
    return false
  }

  mongoose.set('strictQuery', true)

  try {
    await mongoose.connect(env.mongodbUri, {
      serverSelectionTimeoutMS: 5000,
    })
    console.log('[database] Connected to MongoDB Atlas.')
    return true
  } catch (error) {
    console.error('[database] Failed to connect to MongoDB Atlas:', error.message)
    throw error
  }
}

export async function disconnectDatabase() {
  if (mongoose.connection.readyState === 0) {
    return
  }
  await mongoose.disconnect()
  console.log('[database] Disconnected from MongoDB.')
}
