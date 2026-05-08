const errorHandler = (err, req, res, next) => {
  console.error(`[Error] ${err.message}`)

  // Mongoose validation
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(e => e.message)
    return res.status(400).json({ message: 'Validation error', errors })
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0]
    return res.status(400).json({ message: `${field} already exists` })
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ message: 'Invalid token' })
  }

  const status  = err.statusCode || err.status || 500
  const message = err.message   || 'Internal server error'
  res.status(status).json({ message, ...(process.env.NODE_ENV === 'development' && { stack: err.stack }) })
}

module.exports = errorHandler
