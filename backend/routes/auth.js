const router  = require('express').Router()
const jwt     = require('jsonwebtoken')
const User    = require('../models/User')
const { protect } = require('../middleware/auth')

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' })

// POST /api/auth/register
router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password)
      return res.status(400).json({ message: 'All fields are required' })
    if (password.length < 6)
      return res.status(400).json({ message: 'Password must be at least 6 characters' })

    const exists = await User.findOne({ email })
    if (exists) return res.status(400).json({ message: 'Email already registered' })

    const user  = await User.create({ name, email, password })
    const token = signToken(user._id)
    res.status(201).json({ message: 'Registration successful', user, token })
  } catch (err) { next(err) }
})

// POST /api/auth/login
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body
    if (!email || !password)
      return res.status(400).json({ message: 'Email and password required' })

    const user = await User.findOne({ email }).select('+password')
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ message: 'Invalid email or password' })

    const token = signToken(user._id)
    res.json({ message: 'Login successful', user: user.toJSON(), token })
  } catch (err) { next(err) }
})

// GET /api/auth/profile
router.get('/profile', protect, async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate('bookings')
    res.json({ user: user || req.user })
  } catch (err) { next(err) }
})

// PUT /api/auth/profile
router.put('/profile', protect, async (req, res, next) => {
  try {
    const { name, phone } = req.body
    const user = await User.findByIdAndUpdate(
      req.user._id, { name, phone }, { new: true, runValidators: true }
    )
    res.json({ message: 'Profile updated', user })
  } catch (err) { next(err) }
})

module.exports = router
