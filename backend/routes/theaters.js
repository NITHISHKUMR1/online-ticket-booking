const router  = require('express').Router()
const Theater = require('../models/Theater')
const Show    = require('../models/Show')

const DEMO_THEATERS = [
  { _id:'t1', name:'ARRS Multiplex', city:'Salem', address:'Saradha College Road, Salem 636016', phone:'+91 427 245 6789', screens:5, totalSeats:850, rating:4.5, amenities:['Dolby Atmos','4K Laser','Recliner Seats','F&B','Parking','WiFi'], image:'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=600&q=80', location:{lat:11.6643,lng:78.1465} },
  { _id:'t2', name:'Sri Sakthi Cinemas', city:'Salem', address:'Omalur Main Road, Salem 636004', phone:'+91 427 222 3456', screens:3, totalSeats:550, rating:4.1, amenities:['Dolby Digital','HD Screen','F&B','Parking'], image:'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&q=80', location:{lat:11.654,lng:78.157} },
  { _id:'t3', name:'Galaxy Theatre', city:'Salem', address:'Mettur Road, Salem 636011', phone:'+91 427 234 5678', screens:2, totalSeats:400, rating:3.9, amenities:['HD Screen','F&B','AC'], image:'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=600&q=80', location:{lat:11.662,lng:78.134} },
  { _id:'t4', name:'SPI Palazzo', city:'Chennai', address:'Forum Vijaya Mall, Vadapalani, Chennai 600026', phone:'+91 44 4204 5678', screens:8, totalSeats:1200, rating:4.7, amenities:['IMAX','4DX','Dolby Atmos','Luxury Recliners','Fine Dining','Valet'], image:'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600&q=80', location:{lat:13.052,lng:80.212} },
]

// GET /api/theaters
router.get('/', async (req, res) => {
  try {
    const { city } = req.query
    const query = { isActive: true }
    if (city) query.city = new RegExp(city, 'i')
    const theaters = await Theater.find(query).sort({ rating: -1 })
    res.json({ theaters })
  } catch {
    res.json({ theaters: DEMO_THEATERS })
  }
})

// GET /api/theaters/:id
router.get('/:id', async (req, res) => {
  try {
    const theater = await Theater.findById(req.params.id)
    if (!theater) return res.status(404).json({ message: 'Theater not found' })
    res.json({ theater })
  } catch {
    const demo = DEMO_THEATERS.find(t => t._id === req.params.id) || DEMO_THEATERS[0]
    res.json({ theater: demo })
  }
})

// GET /api/theaters/:id/shows
router.get('/:id/shows', async (req, res) => {
  try {
    const { movieId, date } = req.query
    const query = { theater: req.params.id, isActive: true }
    if (movieId) query.movie = movieId
    if (date)    query.date  = { $gte: new Date(date), $lt: new Date(new Date(date).setDate(new Date(date).getDate()+1)) }
    const shows = await Show.find(query).populate('movie','title poster').sort({ time: 1 })
    res.json({ shows })
  } catch {
    res.json({ shows: [] })
  }
})

module.exports = router
