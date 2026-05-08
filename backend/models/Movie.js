const mongoose = require('mongoose')

const movieSchema = new mongoose.Schema({
  title:       { type: String, required: true, trim: true },
  description: { type: String, required: true },
  genre:       [{ type: String }],
  language:    { type: String, default: 'English' },
  duration:    { type: Number, required: true }, // minutes
  rating:      { type: Number, min: 0, max: 10, default: 0 },
  releaseDate: { type: Date, required: true },
  director:    { type: String, default: '' },
  cast:        [{ type: String }],
  poster:      { type: String, required: true },
  backdrop:    { type: String, default: '' },
  trailerKey:  { type: String, default: '' }, // YouTube video ID
  aiReview:    { type: String, default: '' },
  isNewRelease:{ type: Boolean, default: false },
  isTrending:  { type: Boolean, default: false },
  isActive:    { type: Boolean, default: true },
  totalReviews:{ type: Number, default: 0 },
}, { timestamps: true, suppressReservedKeysWarning: true })

movieSchema.index({ title: 'text', genre: 'text' })

module.exports = mongoose.model('Movie', movieSchema)
