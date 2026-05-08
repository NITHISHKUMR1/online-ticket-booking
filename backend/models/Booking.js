const mongoose = require('mongoose')

const bookedSeatSchema = new mongoose.Schema({
  seatId: String,
  row:    String,
  number: Number,
  tier:   { type: String, enum: ['silver','gold','platinum'] },
})

const bookingSchema = new mongoose.Schema({
  user:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  movie:    { type: mongoose.Schema.Types.ObjectId, ref: 'Movie' },
  theater:  { type: mongoose.Schema.Types.ObjectId, ref: 'Theater' },
  show:     { type: mongoose.Schema.Types.ObjectId, ref: 'Show' },
  showTime: { type: String },
  showDate: { type: Date },
  seats:    [bookedSeatSchema],
  totalAmount:     { type: Number, required: true },
  convenienceFee:  { type: Number, default: 0 },
  paymentId:       { type: String, default: '' },
  razorpayOrderId: { type: String, default: '' },
  status: {
    type: String,
    enum: ['pending','confirmed','cancelled','refunded'],
    default: 'confirmed',
  },
  qrCode:     { type: String, default: '' },
  cancelledAt:{ type: Date },
}, { timestamps: true })

bookingSchema.index({ user: 1, createdAt: -1 })

module.exports = mongoose.model('Booking', bookingSchema)
