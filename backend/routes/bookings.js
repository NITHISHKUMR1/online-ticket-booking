const router  = require('express').Router()
const Booking = require('../models/Booking')
const Show    = require('../models/Show')
const User    = require('../models/User')
const { protect } = require('../middleware/auth')
const { sendBookingConfirmation } = require('../services/emailService')

// POST /api/bookings — Create a booking
router.post('/', protect, async (req, res, next) => {
  try {
    const { movie, theater, show, showTime, showDate, seats, totalAmount, convenienceFee, paymentId, razorpayOrderId } = req.body

    const userId = req.user._id === 'demo_user' ? undefined : req.user._id

    const booking = await Booking.create({
      user: userId,
      movie, theater, show, showTime,
      showDate: showDate ? new Date(showDate) : new Date(),
      seats: seats || [],
      totalAmount: totalAmount || 0,
      convenienceFee: convenienceFee || 0,
      paymentId: paymentId || '',
      razorpayOrderId: razorpayOrderId || '',
      status: 'confirmed',
    })

    // Mark seats as booked in the show
    if (show && seats?.length) {
      await Show.findByIdAndUpdate(show, {
        $set: seats.reduce((acc, s) => {
          acc[`seats.$[seat${s.seatId}].isBooked`] = true
          return acc
        }, {}),
      }).catch(() => {})
    }

    // Add booking ref to user
    if (userId) {
      await User.findByIdAndUpdate(userId, { $push: { bookings: booking._id } }).catch(() => {})
    }

    await booking.populate('movie theater')

    // Send confirmation email (non-blocking)
    sendBookingConfirmation({
      userEmail:  req.user.email,
      userName:   req.user.name,
      bookingId:  booking._id,
      movie:      booking.movie,
      theater:    booking.theater,
      showTime:   booking.showTime,
      date:       booking.showDate,
      seats:      booking.seats?.map(s => s.seatId || s),
      totalAmount: booking.totalAmount,
    }).catch(() => {})

    res.status(201).json({ message: 'Booking confirmed!', booking })
  } catch (err) {
    // Demo fallback — return a fake booking
    const fakeId = 'CINE-' + Date.now()
    const demo   = { _id: fakeId, ...req.body, status: 'confirmed', createdAt: new Date() }

    // Still send email in demo mode
    sendBookingConfirmation({
      userEmail:   req.user.email,
      userName:    req.user.name,
      bookingId:   fakeId,
      movie:       req.body.movie,
      theater:     req.body.theater,
      showTime:    req.body.showTime,
      date:        req.body.showDate,
      seats:       req.body.seats?.map(s => s.seatId || s),
      totalAmount: req.body.totalAmount,
    }).catch(() => {})

    res.status(201).json({ message: 'Booking confirmed (demo)!', booking: demo })
  }
})

// GET /api/bookings/my — User's own bookings
router.get('/my', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('movie', 'title poster genre')
      .populate('theater', 'name city address')
      .sort({ createdAt: -1 })
    res.json({ bookings })
  } catch {
    res.json({ bookings: [] })
  }
})

// GET /api/bookings/:id
router.get('/:id', protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('movie', 'title poster genre duration language')
      .populate('theater', 'name city address phone')
    if (!booking) return res.status(404).json({ message: 'Booking not found' })
    res.json({ booking })
  } catch {
    res.json({ booking: { _id: req.params.id, status: 'confirmed' } })
  }
})

// PUT /api/bookings/:id/cancel
router.put('/:id/cancel', protect, async (req, res, next) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, user: req.user._id })
    if (!booking) return res.status(404).json({ message: 'Booking not found' })
    if (booking.status === 'cancelled') return res.status(400).json({ message: 'Already cancelled' })
    booking.status      = 'cancelled'
    booking.cancelledAt = new Date()
    await booking.save()
    res.json({ message: 'Booking cancelled', booking })
  } catch (err) { next(err) }
})

module.exports = router
