const router = require('express').Router()
const Movie  = require('../models/Movie')

// Fallback demo movies when DB is unavailable
const DEMO_MOVIES = [
  { _id:'m1', title:'Interstellar', genre:['Sci-Fi','Drama'], rating:9.1, duration:169, language:'English', releaseDate:'2014-11-07', director:'Christopher Nolan', cast:['Matthew McConaughey','Anne Hathaway'], poster:'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', backdrop:'https://image.tmdb.org/t/p/original/xJHokMbljvjADYdit5fK5VQsXEG.jpg', trailerKey:'zSWdZVtXT7E', description:'A team of explorers travel through a wormhole in space.', aiReview:'A stunning cinematic masterpiece blending science and emotion.', isNew:false, isTrending:true },
  { _id:'m2', title:'Kalki 2898-AD', genre:['Action','Sci-Fi'], rating:8.4, duration:181, language:'Telugu', releaseDate:'2024-06-27', director:'Nag Ashwin', cast:['Prabhas','Deepika Padukone','Amitabh Bachchan'], poster:'https://image.tmdb.org/t/p/w500/7zQmXKWAeI4GiIrOr9BaRJcqS3d.jpg', backdrop:'https://image.tmdb.org/t/p/original/eENEf62tMXbhyVvdcosL6DsnoNa.jpg', trailerKey:'PuGFhDm4kfA', description:'Set in 2898 AD blending mythology with futuristic technology.', aiReview:'A visually spectacular epic with outstanding world-building.', isNew:true, isTrending:true },
  { _id:'m3', title:'Dune: Part Two', genre:['Sci-Fi','Adventure'], rating:8.6, duration:167, language:'English', releaseDate:'2024-03-01', director:'Denis Villeneuve', cast:['Timothée Chalamet','Zendaya'], poster:'https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg', backdrop:'https://image.tmdb.org/t/p/original/eeijXm3553xvuFbkPFkDG6CLCbQ.jpg', trailerKey:'Way9Dexny3w', description:'Paul Atreides unites with the Fremen while seeking revenge.', aiReview:'Denis Villeneuve delivers an awe-inspiring sci-fi epic.', isNew:false, isTrending:true },
  { _id:'m4', title:'Oppenheimer', genre:['Drama','History'], rating:8.9, duration:180, language:'English', releaseDate:'2023-07-21', director:'Christopher Nolan', cast:['Cillian Murphy','Emily Blunt','Matt Damon'], poster:'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg', backdrop:'https://image.tmdb.org/t/p/original/rLb2cwF3Pazuxaj0sRXQ037tGI1.jpg', trailerKey:'uYPbbksJxIg', description:'The story of the Manhattan Project and its controversial creator.', aiReview:'A monumental achievement in filmmaking. Cillian Murphy is extraordinary.', isNew:false, isTrending:true },
  { _id:'m5', title:'Leo', genre:['Action','Thriller'], rating:7.8, duration:164, language:'Tamil', releaseDate:'2023-10-19', director:'Lokesh Kanagaraj', cast:['Vijay','Trisha','Sanjay Dutt'], poster:'https://image.tmdb.org/t/p/w500/3bUhEZrFkdGGAuqZePUrEX3QKRJ.jpg', backdrop:'https://image.tmdb.org/t/p/original/nm0eMXjVNEAOx3H3DCCN6MOxBfj.jpg', trailerKey:'vZoGmPRhkU0', description:'A mild-mannered restaurateur gets thrust into a world of crime.', aiReview:'Lokesh Kanagaraj delivers a stylish action thriller with Vijay at his best.', isNew:false, isTrending:false },
  { _id:'m6', title:'Pushpa 2: The Rule', genre:['Action','Drama'], rating:8.3, duration:190, language:'Telugu', releaseDate:'2024-12-05', director:'Sukumar', cast:['Allu Arjun','Rashmika Mandanna','Fahadh Faasil'], poster:'https://image.tmdb.org/t/p/w500/xvk2SKPxjkcxnQT4J7pEj3bFE3X.jpg', backdrop:'https://image.tmdb.org/t/p/original/euYIwmwkmz95mnXvufEmbL6ovhZ.jpg', trailerKey:'yxLN-OXpJXI', description:'Pushpa Raj expands his red sandalwood smuggling empire.', aiReview:'Allu Arjun is a force of nature. A high-octane entertainer.', isNew:false, isTrending:true },
  { _id:'m7', title:'Deadpool & Wolverine', genre:['Action','Comedy'], rating:8.1, duration:128, language:'English', releaseDate:'2024-07-26', director:'Shawn Levy', cast:['Ryan Reynolds','Hugh Jackman'], poster:'https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg', backdrop:'https://image.tmdb.org/t/p/original/yDHYTfA3R0jFYba16jBB1ef8oIt.jpg', trailerKey:'73_1biulkYk', description:'Deadpool teams up with Wolverine in a multiverse adventure.', aiReview:'The most fun superhero film in years. Reynolds and Jackman are electric.', isNew:false, isTrending:true },
  { _id:'m8', title:'KGF Chapter 3', genre:['Action','Drama'], rating:8.5, duration:185, language:'Kannada', releaseDate:'2026-04-01', director:'Prashanth Neel', cast:['Yash','Srinidhi Shetty'], poster:'https://image.tmdb.org/t/p/w500/l4vYEUPiK2GBMM0mJiGo5EiZ1qj.jpg', backdrop:'https://image.tmdb.org/t/p/original/rNBs1MuMxm28WqiMfFQb38IHMuc.jpg', trailerKey:'wEZPbOQa5r8', description:'Rocky continues his rule over the gold mines of Kolar.', aiReview:'A visual spectacle that raises the bar for Indian action cinema.', isNew:true, isTrending:true },
]

// GET /api/movies
router.get('/', async (req, res) => {
  try {
    const { genre, language, search, limit = 20, page = 1 } = req.query
    let query = { isActive: true }
    if (genre)    query.genre = genre
    if (language) query.language = language
    if (search)   query.$text = { $search: search }

    const movies = await Movie.find(query)
      .sort({ isTrending: -1, rating: -1 })
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit))
    const total = await Movie.countDocuments(query)
    res.json({ movies, total, page: Number(page) })
  } catch {
    res.json({ movies: DEMO_MOVIES, total: DEMO_MOVIES.length })
  }
})

// GET /api/movies/trending
router.get('/trending', async (req, res) => {
  try {
    const movies = await Movie.find({ isTrending: true, isActive: true }).sort({ rating: -1 }).limit(10)
    res.json({ movies })
  } catch {
    res.json({ movies: DEMO_MOVIES.filter(m => m.isTrending) })
  }
})

// GET /api/movies/:id
router.get('/:id', async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id)
    if (!movie) return res.status(404).json({ message: 'Movie not found' })
    res.json({ movie })
  } catch {
    const demo = DEMO_MOVIES.find(m => m._id === req.params.id) || DEMO_MOVIES[0]
    res.json({ movie: demo })
  }
})

module.exports = router
