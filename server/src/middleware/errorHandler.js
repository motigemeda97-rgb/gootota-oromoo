import { env } from '../config/env.js'

/**
 * Centralized JSON error handler.
 * Normalizes malformed JSON, Mongoose validation/cast/duplicate errors,
 * and custom AppError instances without leaking stack traces in production.
 */
export function errorHandler(err, _req, res, _next) {
  let statusCode = err.statusCode || 500
  let code = err.code || 'INTERNAL_ERROR'
  let message = err.message || 'An unexpected server error occurred.'

  // Malformed JSON request body
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    statusCode = 400
    code = 'INVALID_JSON'
    message = 'Request body contains invalid JSON.'
  }

  // Mongoose invalid ObjectId / type cast
  if (err.name === 'CastError') {
    statusCode = 400
    code = 'INVALID_IDENTIFIER'
    message = `Invalid value for field "${err.path}".`
  }

  // Mongoose schema validation error
  if (err.name === 'ValidationError') {
    statusCode = 400
    code = 'VALIDATION_ERROR'
    message = Object.values(err.errors ?? {})
      .map((fieldError) => fieldError.message)
      .join(' ')
  }

  // MongoDB duplicate key error
  if (err.code === 11000) {
    statusCode = 409
    code = 'DUPLICATE_KEY'
    const fields = Object.keys(err.keyPattern ?? {})
    message = fields.length
      ? `A record with this ${fields.join(', ')} already exists.`
      : 'A record with this unique value already exists.'
  }

  if (statusCode >= 500 && !env.isProduction) {
    console.error('[error]', err)
  } else if (statusCode >= 500) {
    console.error(`[error] ${code}: ${message}`)
  }

  const payload = {
    status: 'error',
    code,
    message:
      statusCode >= 500 && env.isProduction
        ? 'An unexpected server error occurred.'
        : message,
  }

  if (!env.isProduction && err.stack && statusCode >= 500) {
    payload.stack = err.stack
  }

  res.status(statusCode).json(payload)
}
