const mongoose = require('mongoose')

const theaterSchema = new mongoose.Schema({
  name:    { type: String, required: true, trim: true },
  address: { type: String, required: true },
  city:    { type: String, required: true },
  state:   { type: String, default: 'Tamil Nadu' },
  phone:   { type: String, default: '' },
  location: {
    lat: { type: Number },
    lng: { type: Number },
  },
  screens:   { type: Number, default: 1 },
  totalSeats:{ type: Number, default: 200 },
  amenities: [{ type: String }],
  image:     { type: String, default: '' },
  rating:    { type: Number, default: 4.0 },
  isActive:  { type: Boolean, default: true },
}, { timestamps: true })

module.exports = mongoose.model('Theater', theaterSchema)
