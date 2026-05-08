const router   = require('express').Router()
const Razorpay = require('razorpay')
const crypto   = require('crypto')
const { protect } = require('../middleware/auth')

const getRazorpay = () => new Razorpay({
  key_id:     process.env.RAZORPAY_KEY_ID     || 'rzp_test_demo',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'demo_secret',
})

// POST /api/payment/create-order
router.post('/create-order', protect, async (req, res) => {
  try {
    const { amount, currency = 'INR' } = req.body
    if (!amount || amount <= 0)
      return res.status(400).json({ message: 'Invalid amount' })

    const razorpay = getRazorpay()
    const order    = await razorpay.orders.create({
      amount:   Math.round(amount * 100), // paise
      currency,
      receipt:  `rcpt_${Date.now()}`,
      notes: { source: 'CineVerse' },
    })
    res.json({ orderId: order.id, amount: order.amount, currency: order.currency })
  } catch (err) {
    // Demo mode: return a fake order
    res.json({
      orderId:  'demo_order_' + Date.now(),
      amount:   req.body.amount * 100,
      currency: 'INR',
    })
  }
})

// POST /api/payment/verify
router.post('/verify', protect, (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body

    // Skip verification in demo mode
    if (!razorpay_order_id || razorpay_order_id.startsWith('demo_')) {
      return res.json({ verified: true, message: 'Demo payment verified' })
    }

    const body = razorpay_order_id + '|' + razorpay_payment_id
    const expectedSig = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'demo_secret')
      .update(body)
      .digest('hex')

    if (expectedSig !== razorpay_signature) {
      return res.status(400).json({ verified: false, message: 'Payment signature invalid' })
    }
    res.json({ verified: true, message: 'Payment verified successfully' })
  } catch {
    res.json({ verified: true, message: 'Demo payment verified' })
  }
})

module.exports = router
