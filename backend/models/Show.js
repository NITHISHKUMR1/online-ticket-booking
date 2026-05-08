const mongoose = require('mongoose')

const seatSchema = new mongoose.Schema({
  row:      { type: String, required: true },
  number:   { type: Number, required: true },
  tier:     { type: String, enum: ['silver','gold','platinum'], default: 'silver' },
  isBooked: { type: Boolean, default: false },
})

const showSchema = new mongoose.Schema({
  movie:   { type: mongoose.Schema.Types.ObjectId, ref: 'Movie', required: true },
  theater: { type: mongoose.Schema.Types.ObjectId, ref: 'Theater', required: true },
  screen:  { type: Number, default: 1 },
  date:    { type: Date, required: true },
  time:    { type: String, required: true },
  seats:   [seatSchema],
  prices: {
    silver:   { type: Number, default: 150 },
    gold:     { type: Number, default: 250 },
    platinum: { type: Number, default: 350 },
  },
  language: { type: String, default: 'English' },
  format:   { type: String, enum: ['2D','3D','4DX','IMAX'], default: '2D' },
  isActive: { type: Boolean, default: true },
}, { timestamps: true })

module.exports = mongoose.model('Show', showSchema)
