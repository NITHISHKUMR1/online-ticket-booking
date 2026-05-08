import { useState, useEffect } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiStar, FiClock, FiCalendar, FiPlay, FiMapPin, FiGlobe, FiExternalLink } from 'react-icons/fi'
import { getMovieById } from '../services/api'
import './moviedetail.css'

const FALLBACK = {
  _id: 'm1', title: 'Interstellar', genre: ['Sci-Fi','Drama'],
  rating: 9.1, duration: 169, language: 'English', releaseDate: '2014-11-07',
  description: 'A team of explorers travel through a wormhole in space to ensure humanity\'s survival. A visually stunning epic balancing hard science with profound human drama.',
  cast: ['Matthew McConaughey','Anne Hathaway','Jessica Chastain','Michael Caine'],
  director: 'Christopher Nolan',
  poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
  backdrop: 'https://image.tmdb.org/t/p/original/xJHokMbljvjADYdit5fK5VQsXEG.jpg',
  trailerKey: 'zSWdZVtXT7E',
  aiReview: 'A visually stunning and emotionally resonant masterpiece. Christopher Nolan crafts an ambitious space epic that balances hard science with profound human drama. Hans Zimmer\'s score elevates every scene. A must-watch for any cinema enthusiast.',
}

const ALL_THEATERS = {
  Salem: [
    { _id:'t1', name:'ARRS Multiplex',     address:'Saradha College Road, Salem',        distance:'2.1 km', amenities:['Dolby Atmos','4K','Recliners'], shows:['10:00 AM','1:30 PM','4:45 PM','8:00 PM','10:30 PM'] },
    { _id:'t2', name:'Sri Sakthi Cinemas', address:'Omalur Main Road, Junction, Salem',  distance:'3.8 km', amenities:['Dolby Digital','HD'],           shows:['11:00 AM','2:15 PM','6:00 PM','9:15 PM'] },
    { _id:'t3', name:'Galaxy Theatre',     address:'Mettur Road, Ammapet, Salem',         distance:'5.2 km', amenities:['HD Screen','AC'],               shows:['10:30 AM','1:45 PM','5:00 PM','8:30 PM'] },
  ],
  Chennai: [
    { _id:'t4', name:'SPI Palazzo',    address:'Forum Vijaya Mall, Vadapalani, Chennai',  distance:'—', amenities:['IMAX','4DX','Dolby Atmos','Recliners'], shows:['9:00 AM','12:00 PM','3:30 PM','7:00 PM','10:30 PM'] },
    { _id:'t5', name:'Escape Cinemas', address:'Express Avenue, Royapettah, Chennai',     distance:'—', amenities:['Dolby Atmos','4K','Recliners'],         shows:['10:00 AM','1:00 PM','4:15 PM','7:30 PM','10:45 PM'] },
    { _id:'t6', name:'Luxe Cinemas',   address:'VR Chennai, Virugambakkam',               distance:'—', amenities:['Laser 4K','Recliners','Dolby'],         shows:['9:30 AM','12:30 PM','3:45 PM','7:15 PM'] },
  ],
  Trichy: [
    { _id:'t7', name:'Vasan Cinemas',  address:'Salai Road, Tiruchirappalli',  distance:'—', amenities:['Dolby Digital','3D','AC'], shows:['10:00 AM','1:30 PM','5:00 PM','8:30 PM'] },
    { _id:'t8', name:'Sangam Theatre', address:'Promenade Road, Trichy',       distance:'—', amenities:['HD Screen','AC'],          shows:['10:30 AM','2:00 PM','6:00 PM','9:30 PM'] },
  ],
  Coimbatore: [
    { _id:'t9',  name:'Sree Theatre', address:'Oppanakara Street, Coimbatore',       distance:'—', amenities:['Dolby Digital','AC'],           shows:['9:30 AM','1:00 PM','4:30 PM','8:00 PM'] },
    { _id:'t10', name:'Cinepolis',    address:'Fun Republic Mall, Coimbatore',        distance:'—', amenities:['Dolby Atmos','4K','Recliners'],  shows:['10:00 AM','1:15 PM','4:30 PM','7:45 PM','11:00 PM'] },
  ],
  Madurai: [
    { _id:'t11', name:'Abirami Mega Mall', address:'North Veli Street, Madurai', distance:'—', amenities:['Dolby Digital','AC','F&B'], shows:['10:00 AM','2:00 PM','6:30 PM','9:45 PM'] },
    { _id:'t12', name:'Sree Karthik',      address:'Bypass Road, Madurai',       distance:'—', amenities:['HD Screen','AC'],           shows:['11:00 AM','3:00 PM','7:00 PM'] },
  ],
}

const CITIES = Object.keys(ALL_THEATERS)

const CITY_MAPS = {
  Salem:      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125484.8!2d78.1111!3d11.6674!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babf1e40d0a1c5b%3A0x9c62ae7c5a8a0f43!2sSalem!5e0!3m2!1sen!2sin!4v1678000000000',
  Chennai:    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248849.8!2d80.1436!3d13.0827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d3361%3A0x6e61a70b6863d433!2sChennai!5e0!3m2!1sen!2sin!4v1678000000001',
  Trichy:     'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125910.2!2d78.6087!3d10.7905!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baaf50ff7461a85%3A0x8c2ef6d395c377de!2sTiruchirappalli!5e0!3m2!1sen!2sin!4v1678000000002',
  Coimbatore: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125476.5!2d76.9558!3d11.0168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859af2f971cb5%3A0x2fc1c81e183ed282!2sCoimbatore!5e0!3m2!1sen!2sin!4v1678000000003',
  Madurai:    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125869.4!2d78.1198!3d9.9252!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c582b1189633%3A0xd736bb5a9db48ef!2sMadurai!5e0!3m2!1sen!2sin!4v1678000000004',
}

export default function MovieDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const [movie, setMovie] = useState(location.state?.movie || null)
  const [loading, setLoading] = useState(!location.state?.movie)
  const [trailerOpen, setTrailerOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState(0)
  const [selectedCity, setSelectedCity] = useState('Salem')
  const [activeTab, setActiveTab] = useState('about')

  const dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() + i); return d
  })

  useEffect(() => {
    if (location.state?.movie) return  // already have data from navigation state
    setLoading(true)
    getMovieById(id)
      .then(res => setMovie(res.data?.movie || res.data || FALLBACK))
      .catch(() => setMovie(FALLBACK))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="page spinner-wrap"><div className="spinner" /></div>
  if (!movie) return null

  const fmtDate = (d) => new Date(d).toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' })

  return (
    <div className="movie-detail">
      {/* Backdrop Hero */}
      <div className="movie-detail__hero">
        <div className="movie-detail__backdrop" style={{ backgroundImage: `url(${movie.backdrop || movie.poster})` }} />
        <div className="movie-detail__hero-overlay" />
        <div className="container movie-detail__hero-content">
          <motion.div className="movie-detail__poster" initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }}>
            <img src={movie.poster} alt={movie.title} />
            <button className="movie-detail__play-btn" onClick={() => setTrailerOpen(true)} id="play-trailer-btn">
              <FiPlay /> Watch Trailer
            </button>
          </motion.div>
          <motion.div className="movie-detail__info" initial={{ opacity:0, x:30 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.2 }}>
            <div className="movie-detail__badges">
              {movie.genre?.map(g => <span key={g} className="badge badge-gold">{g}</span>)}
            </div>
            <h1 className="movie-detail__title">{movie.title}</h1>
            <div className="movie-detail__meta">
              <span><FiStar style={{color:'var(--gold-400)'}}/> {movie.rating?.toFixed(1)}/10</span>
              <span><FiClock /> {movie.duration} min</span>
              <span><FiCalendar /> {fmtDate(movie.releaseDate)}</span>
              <span><FiGlobe /> {movie.language}</span>
            </div>
            <p className="movie-detail__desc">{movie.description}</p>
            {movie.director && <div className="movie-detail__director"><span>Director:</span> {movie.director}</div>}
            {movie.cast?.length > 0 && (
              <div className="movie-detail__cast">
                <span className="movie-detail__cast-label">Cast</span>
                <div className="movie-detail__cast-list">
                  {movie.cast.map(c => <span key={c} className="movie-detail__cast-tag">{c}</span>)}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Tabs */}
      <div className="container">
        <div className="movie-detail__tabs">
          {[['about','About'],['ai-review','✨ AI Review'],['book','🎫 Book Tickets']].map(([key,label]) => (
            <button key={key} className={`movie-detail__tab ${activeTab===key?'movie-detail__tab--active':''}`} onClick={() => setActiveTab(key)} id={`tab-${key}`}>{label}</button>
          ))}
        </div>

        {activeTab === 'about' && (
          <motion.div className="movie-detail__tab-content" initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }}>
            <div className="movie-detail__about-grid">
              {[['Genre', movie.genre?.join(', ')],['Duration',`${movie.duration} min`],['Language',movie.language],['Release',fmtDate(movie.releaseDate)],['Director',movie.director||'N/A'],['Rating',`${movie.rating?.toFixed(1)} / 10`]].map(([l,v]) => (
                <div key={l} className="movie-detail__about-row">
                  <span className="movie-detail__about-label">{l}</span>
                  <span className="movie-detail__about-val">{v}</span>
                </div>
              ))}
            </div>

            {/* Trailer Section - Always visible */}
            {movie.trailerKey ? (
              <div className="movie-detail__trailer">
                <div className="movie-detail__trailer-header">
                  <h3>🎬 Official Trailer</h3>
                  <a
                    href={`https://www.youtube.com/watch?v=${movie.trailerKey}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="movie-detail__yt-link"
                    id="watch-youtube-btn"
                  >
                    <FiExternalLink /> Watch on YouTube
                  </a>
                </div>
                <div className="movie-detail__trailer-frame">
                  <iframe
                    src={`https://www.youtube.com/embed/${movie.trailerKey}?rel=0&modestbranding=1&color=white`}
                    title={`${movie.title} Official Trailer`}
                    allowFullScreen
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    loading="lazy"
                  />
                </div>
              </div>
            ) : (
              <div className="movie-detail__no-trailer">
                <FiPlay />
                <p>Trailer not available</p>
                <a
                  href={`https://www.youtube.com/results?search_query=${encodeURIComponent(movie.title + ' official trailer')}`}
                  target="_blank" rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <FiExternalLink /> Search on YouTube
                </a>
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'ai-review' && (
          <motion.div className="movie-detail__tab-content" initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }}>
            <div className="movie-detail__ai-review">
              <div className="movie-detail__ai-header">
                <div className="movie-detail__ai-icon">✨</div>
                <div><h3>AI-Generated Review</h3><p>Powered by Gemini AI · Based on audience data</p></div>
              </div>
              <blockquote className="movie-detail__ai-text">{movie.aiReview || 'AI review not available.'}</blockquote>
              <div className="movie-detail__ai-rating">
                <div className="movie-detail__ai-score"><span>{movie.rating?.toFixed(1)}</span><small>AI Score</small></div>
                <div className="movie-detail__ai-verdict">
                  {movie.rating >= 8 ? '🌟 Must Watch' : movie.rating >= 6 ? '👍 Worth Watching' : '😐 Average'}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'book' && (
          <motion.div className="movie-detail__tab-content" initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }}>

            {/* City selector */}
            <div className="movie-detail__city-row">
              <span className="movie-detail__city-label"><FiMapPin /> Select City:</span>
              <div className="movie-detail__city-btns">
                {CITIES.map(city => (
                  <button
                    key={city}
                    className={`movie-detail__city-btn ${selectedCity===city?'movie-detail__city-btn--active':''}`}
                    onClick={() => setSelectedCity(city)}
                    id={`city-btn-${city.toLowerCase()}`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            {/* Date picker */}
            <div className="movie-detail__dates">
              {dates.map((d, i) => (
                <button key={i} className={`movie-detail__date-btn ${selectedDate===i?'movie-detail__date-btn--active':''}`} onClick={() => setSelectedDate(i)} id={`date-btn-${i}`}>
                  <span className="movie-detail__date-day">{i===0?'Today':i===1?'Tomorrow':d.toLocaleDateString('en-IN',{weekday:'short'})}</span>
                  <span className="movie-detail__date-num">{d.getDate()}</span>
                  <span className="movie-detail__date-month">{d.toLocaleDateString('en-IN',{month:'short'})}</span>
                </button>
              ))}
            </div>

            {/* Theaters for selected city */}
            <div className="movie-detail__theaters">
              {(ALL_THEATERS[selectedCity] || []).map(theater => (
                <div key={theater._id} className="movie-detail__theater-card">
                  <div className="movie-detail__theater-info">
                    <div className="movie-detail__theater-header">
                      <h3>{theater.name}</h3>
                      {theater.distance !== '—' && <span className="badge badge-cyan">{theater.distance}</span>}
                    </div>
                    <p className="movie-detail__theater-addr"><FiMapPin /> {theater.address}</p>
                    <div className="movie-detail__theater-amenities">
                      {theater.amenities?.map(a => <span key={a} className="movie-detail__amenity">{a}</span>)}
                    </div>
                  </div>
                  <div className="movie-detail__shows">
                    {theater.shows.map(show => (
                      <button key={show} className="movie-detail__show-btn"
                        onClick={() => navigate(`/book/${theater._id}-${movie._id}`, { state: { movie, theater, showTime: show, date: dates[selectedDate] } })}
                        id={`show-${theater._id}-${show.replace(/\s+/g,'-')}`}
                      >{show}</button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Dynamic Map */}
            <div className="movie-detail__map">
              <h3><FiMapPin /> Theaters in {selectedCity}</h3>
              <div className="movie-detail__map-frame">
                <iframe src={CITY_MAPS[selectedCity]} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title={`Theaters in ${selectedCity}`} />
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {trailerOpen && movie.trailerKey && (
        <div className="movie-detail__modal" onClick={() => setTrailerOpen(false)}>
          <div className="movie-detail__modal-inner" onClick={e => e.stopPropagation()}>
            <button className="movie-detail__modal-close" onClick={() => setTrailerOpen(false)}>✕</button>
            <iframe src={`https://www.youtube.com/embed/${movie.trailerKey}?autoplay=1`} title="trailer" allowFullScreen allow="autoplay" />
          </div>
        </div>
      )}
    </div>
  )
}
