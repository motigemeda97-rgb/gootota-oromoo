
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import User from '../src/models/User.js'
import { connectDatabase, disconnectDatabase } from '../src/config/database.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

dotenv.config({ path: path.resolve(__dirname, '../.env') })

async function createAdmin() {
  const name = process.env.ADMIN_NAME?.trim()
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  const password = process.env.ADMIN_PASSWORD

  if (!name || !email || !password) {
    throw new Error(
      'ADMIN_NAME, ADMIN_EMAIL, and ADMIN_PASSWORD must be configured in server/.env.',
    )
  }

  if (password.length < 12 || password.length > 72) {
    throw new Error('Admin password must be between 12 and 72 characters.')
  }

  await connectDatabase()

  const existingAdmin = await User.findOne({ role: 'admin' })

  if (existingAdmin) {
    throw new Error('An administrator already exists. No account was created.')
  }

  const existingUser = await User.findOne({ email })

  if (existingUser) {
    throw new Error(
      'This email already belongs to an account. Use a different admin email.',
    )
  }

  const admin = await User.create({
    name,
    email,
    password,
    role: 'admin',
  })

  console.log(`Administrator created successfully: ${admin.email}`)
}

try {
  await createAdmin()
} catch (error) {
  console.error(`Admin setup failed: ${error.message}`)
  process.exitCode = 1
} finally {
  if (mongoose.connection.readyState !== 0) {
    await disconnectDatabase()
  }
}
