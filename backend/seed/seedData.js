require('dotenv').config()
const mongoose = require('mongoose')
const Movie    = require('../models/Movie')
const Theater  = require('../models/Theater')

const MOVIES = [
  { title:'Interstellar', genre:['Sci-Fi','Drama','Adventure'], language:'English', duration:169, rating:9.1, releaseDate:'2014-11-07', director:'Christopher Nolan', cast:['Matthew McConaughey','Anne Hathaway','Jessica Chastain','Michael Caine'], poster:'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', backdrop:'https://image.tmdb.org/t/p/original/xJHokMbljvjADYdit5fK5VQsXEG.jpg', trailerKey:'zSWdZVtXT7E', description:"A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.", aiReview:'A stunning cinematic masterpiece. Hans Zimmer\'s score and Nolan\'s direction create an unforgettable experience.', isNew:false, isTrending:true },
  { title:'Kalki 2898-AD', genre:['Action','Sci-Fi','Mythology'], language:'Telugu', duration:181, rating:8.4, releaseDate:'2024-06-27', director:'Nag Ashwin', cast:['Prabhas','Deepika Padukone','Amitabh Bachchan','Kamal Haasan'], poster:'https://image.tmdb.org/t/p/w500/7zQmXKWAeI4GiIrOr9BaRJcqS3d.jpg', backdrop:'https://image.tmdb.org/t/p/original/eENEf62tMXbhyVvdcosL6DsnoNa.jpg', trailerKey:'PuGFhDm4kfA', description:'Set in 2898 AD, this epic sci-fi mythological extravaganza blends ancient Hindu mythology with futuristic technology.', aiReview:'A visually spectacular epic that raises the bar for Indian cinema. Prabhas and Deepika deliver career-best performances.', isNew:true, isTrending:true },
  { title:'Dune: Part Two', genre:['Sci-Fi','Adventure','Drama'], language:'English', duration:167, rating:8.6, releaseDate:'2024-03-01', director:'Denis Villeneuve', cast:['Timothée Chalamet','Zendaya','Rebecca Ferguson','Austin Butler'], poster:'https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg', backdrop:'https://image.tmdb.org/t/p/original/eeijXm3553xvuFbkPFkDG6CLCbQ.jpg', trailerKey:'Way9Dexny3w', description:'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.', aiReview:"Denis Villeneuve's magnum opus. Breathtaking visuals and a gripping narrative make this a must-see.", isNew:false, isTrending:true },
  { title:'Oppenheimer', genre:['Drama','History','Biography'], language:'English', duration:180, rating:8.9, releaseDate:'2023-07-21', director:'Christopher Nolan', cast:['Cillian Murphy','Emily Blunt','Matt Damon','Robert Downey Jr.'], poster:'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg', backdrop:'https://image.tmdb.org/t/p/original/rLb2cwF3Pazuxaj0sRXQ037tGI1.jpg', trailerKey:'uYPbbksJxIg', description:"The story of J. Robert Oppenheimer and the development of the atomic bomb during World War II.", aiReview:'A monumental achievement. Cillian Murphy delivers the performance of his career in this gripping historical epic.', isNew:false, isTrending:true },
  { title:'Leo', genre:['Action','Thriller','Crime'], language:'Tamil', duration:164, rating:7.8, releaseDate:'2023-10-19', director:'Lokesh Kanagaraj', cast:['Vijay','Trisha Krishnan','Sanjay Dutt','Arjun Sarja'], poster:'https://image.tmdb.org/t/p/w500/3bUhEZrFkdGGAuqZePUrEX3QKRJ.jpg', backdrop:'https://image.tmdb.org/t/p/original/nm0eMXjVNEAOx3H3DCCN6MOxBfj.jpg', trailerKey:'vZoGmPRhkU0', description:'A mild-mannered restaurateur gets thrust into a world of violence and crime, uncovering a dark past.', aiReview:'Lokesh Kanagaraj masterfully blends action and emotion. Vijay is electrifying in every frame.', isNew:false, isTrending:false },
  { title:'Pushpa 2: The Rule', genre:['Action','Drama','Thriller'], language:'Telugu', duration:190, rating:8.3, releaseDate:'2024-12-05', director:'Sukumar', cast:['Allu Arjun','Rashmika Mandanna','Fahadh Faasil'], poster:'https://image.tmdb.org/t/p/w500/xvk2SKPxjkcxnQT4J7pEj3bFE3X.jpg', backdrop:'https://image.tmdb.org/t/p/original/euYIwmwkmz95mnXvufEmbL6ovhZ.jpg', trailerKey:'yxLN-OXpJXI', description:'Pushpa Raj expands his red sandalwood smuggling empire while facing off against a powerful police officer.', aiReview:'Allu Arjun is a force of nature. A high-octane entertainer with exceptional production values.', isNew:false, isTrending:true },
  { title:'Deadpool & Wolverine', genre:['Action','Comedy','Superhero'], language:'English', duration:128, rating:8.1, releaseDate:'2024-07-26', director:'Shawn Levy', cast:['Ryan Reynolds','Hugh Jackman'], poster:'https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg', backdrop:'https://image.tmdb.org/t/p/original/yDHYTfA3R0jFYba16jBB1ef8oIt.jpg', trailerKey:'73_1biulkYk', description:'Deadpool teams up with Wolverine in a multiverse-hopping adventure to save reality.', aiReview:'The most fun superhero film in years. Reynolds and Jackman are absolutely electric together.', isNew:false, isTrending:true },
  { title:'KGF Chapter 3', genre:['Action','Drama','Crime'], language:'Kannada', duration:185, rating:8.5, releaseDate:'2026-04-01', director:'Prashanth Neel', cast:['Yash','Srinidhi Shetty','Raveena Tandon'], poster:'https://image.tmdb.org/t/p/w500/l4vYEUPiK2GBMM0mJiGo5EiZ1qj.jpg', backdrop:'https://image.tmdb.org/t/p/original/rNBs1MuMxm28WqiMfFQb38IHMuc.jpg', trailerKey:'wEZPbOQa5r8', description:'Rocky continues his dominance over the Kolar Gold Fields as new threats emerge.', aiReview:'Prashanth Neel raises the stakes to breathtaking levels. Yash is iconic as Rocky Bhai.', isNew:true, isTrending:true },
]

const THEATERS = [
  { name:'ARRS Multiplex', city:'Salem', address:'Saradha College Road, Salem, Tamil Nadu 636016', phone:'+91 427 245 6789', screens:5, totalSeats:850, rating:4.5, amenities:['Dolby Atmos','4K Laser','Recliner Seats','F&B','Parking','WiFi'], image:'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=600&q=80', location:{lat:11.6643,lng:78.1465} },
  { name:'Sri Sakthi Cinemas', city:'Salem', address:'Omalur Main Road, Junction, Salem 636004', phone:'+91 427 222 3456', screens:3, totalSeats:550, rating:4.1, amenities:['Dolby Digital','HD Screen','F&B','Parking'], image:'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&q=80', location:{lat:11.654,lng:78.157} },
  { name:'SPI Palazzo', city:'Chennai', address:'Forum Vijaya Mall, Vadapalani, Chennai 600026', phone:'+91 44 4204 5678', screens:8, totalSeats:1200, rating:4.7, amenities:['IMAX','4DX','Dolby Atmos','Luxury Recliners','Fine Dining','Valet'], image:'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600&q=80', location:{lat:13.052,lng:80.212} },
  { name:'Vasan Cinemas', city:'Trichy', address:'Salai Road, Tiruchirappalli 620001', phone:'+91 431 277 8900', screens:4, totalSeats:700, rating:4.0, amenities:['Dolby Digital','3D Screen','F&B','Parking','AC'], image:'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=600&q=80', location:{lat:10.797,lng:78.693} },
]

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('✅ Connected to MongoDB')

    await Movie.deleteMany({})
    await Theater.deleteMany({})

    const movies   = await Movie.insertMany(MOVIES)
    const theaters = await Theater.insertMany(THEATERS)

    console.log(`✅ Seeded ${movies.length} movies`)
    console.log(`✅ Seeded ${theaters.length} theaters`)
    console.log('🎬 Database seeded successfully!')
    process.exit(0)
  } catch (err) {
    console.error('❌ Seed failed:', err.message)
    process.exit(1)
  }
}

seed()
