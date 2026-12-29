
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { env } from '../config/env.js'

export const protect = async (req, res, next) => {
  try {
    const authorization = req.headers.authorization

    if (!authorization?.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required.',
      })
    }

    const token = authorization.split(' ')[1]

    const decoded = jwt.verify(token, env.jwtSecret)

    const user = await User.findById(decoded.userId).select('_id name email role isActive')

    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Account not found or inactive.',
      })
    }

    req.user = user

    next()
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired authentication token.',
      })
    }

    next(error)
  }
}

// Restrict selected routes to administrators.
export const requireAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Administrator permission required.',
    })
  }

  next()
}
