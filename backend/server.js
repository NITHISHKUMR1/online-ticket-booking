require('dotenv').config()
const express      = require('express')
const cors         = require('cors')
const helmet       = require('helmet')
const morgan       = require('morgan')
const connectDB    = require('./config/db')
const errorHandler = require('./middleware/errorHandler')

// Route imports
const authRoutes     = require('./routes/auth')
const movieRoutes    = require('./routes/movies')
const theaterRoutes  = require('./routes/theaters')
const bookingRoutes  = require('./routes/bookings')
const paymentRoutes  = require('./routes/payment')
const chatbotRoutes  = require('./routes/chatbot')

const app  = express()
const PORT = process.env.PORT || 5000

// ── Connect Database ──────────────────────
connectDB()

// ── Middleware ────────────────────────────
app.use(helmet({ crossOriginEmbedderPolicy: false }))
app.use(cors({
  origin: (origin, cb) => {
    // Allow all localhost origins (any Vite port) + configured FRONTEND_URL
    const allowed = [
      process.env.FRONTEND_URL || 'http://localhost:5173',
      'http://localhost:3000',
      'http://localhost:5173',
      'http://localhost:5174',
      'http://localhost:5175',
      'http://127.0.0.1:5173',
      'http://127.0.0.1:5174',
    ]
    if (!origin || allowed.includes(origin)) return cb(null, true)
    cb(new Error('CORS: origin not allowed — ' + origin))
  },
  credentials: true,
  methods: ['GET','POST','PUT','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type','Authorization'],
}))
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))
app.use(morgan(process.env.NODE_ENV === 'development' ? 'dev' : 'combined'))

// ── Health Check ──────────────────────────
app.get('/', (req, res) => {
  res.json({
    status:  '✅ CineVerse API is running',
    version: '1.0.0',
    time:    new Date().toISOString(),
    endpoints: [
      'GET  /api/movies',
      'GET  /api/movies/trending',
      'GET  /api/movies/:id',
      'GET  /api/theaters',
      'GET  /api/theaters/:id/shows',
      'POST /api/auth/register',
      'POST /api/auth/login',
      'GET  /api/auth/profile',
      'POST /api/bookings',
      'GET  /api/bookings/my',
      'POST /api/payment/create-order',
      'POST /api/payment/verify',
      'POST /api/chatbot/message',
    ],
  })
})

app.get('/api/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime() }))

// ── API Routes ────────────────────────────
app.use('/api/auth',     authRoutes)
app.use('/api/movies',   movieRoutes)
app.use('/api/theaters', theaterRoutes)
app.use('/api/bookings', bookingRoutes)
app.use('/api/payment',  paymentRoutes)
app.use('/api/chatbot',  chatbotRoutes)

// ── 404 Handler ───────────────────────────
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} not found` })
})

// ── Global Error Handler ──────────────────
app.use(errorHandler)

// ── Start Server ──────────────────────────
app.listen(PORT, () => {
  console.log('')
  console.log('🎬 ═══════════════════════════════════════')
  console.log(`   CineVerse Backend — Port ${PORT}`)
  console.log('═══════════════════════════════════════════')
  console.log(`✅  API:      http://localhost:${PORT}`)
  console.log(`🎭  Movies:   http://localhost:${PORT}/api/movies`)
  console.log(`🤖  Chatbot:  http://localhost:${PORT}/api/chatbot/message`)
  console.log(`💳  Payment:  http://localhost:${PORT}/api/payment`)
  console.log('═══════════════════════════════════════════')
  console.log('')
})

module.exports = app
