import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiTrendingUp, FiAward, FiFilm, FiRefreshCw } from 'react-icons/fi'
import HeroSlider from '../components/HeroSlider'
import MovieCard from '../components/MovieCard'
import { getMovies } from '../services/api'
import './home.css'

const GENRES = ['All', 'Action', 'Drama', 'Comedy', 'Thriller', 'Sci-Fi', 'Horror', 'Romance', 'Animation']

const FALLBACK_MOVIES = [
  { _id:'m1',  title:'Interstellar',        genre:['Sci-Fi','Drama'],      rating:9.1, duration:169, language:'English', releaseDate:'2014-11-07', poster:'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', backdrop:'https://image.tmdb.org/t/p/original/xJHokMbljvjADYdit5fK5VQsXEG.jpg', trailerKey:'zSWdZVtXT7E', isTrending:true, isNewRelease:false },
  { _id:'m2',  title:'Kalki 2898-AD',        genre:['Action','Sci-Fi'],     rating:8.4, duration:181, language:'Telugu',  releaseDate:'2024-06-27', poster:'https://image.tmdb.org/t/p/w500/7zQmXKWAeI4GiIrOr9BaRJcqS3d.jpg', backdrop:'https://image.tmdb.org/t/p/original/eENEf62tMXbhyVvdcosL6DsnoNa.jpg', trailerKey:'PuGFhDm4kfA', isTrending:true, isNewRelease:true },
  { _id:'m3',  title:'Dune: Part Two',        genre:['Sci-Fi','Adventure'],  rating:8.6, duration:167, language:'English', releaseDate:'2024-03-01', poster:'https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg', backdrop:'https://image.tmdb.org/t/p/original/eeijXm3553xvuFbkPFkDG6CLCbQ.jpg', trailerKey:'Way9Dexny3w', isTrending:true, isNewRelease:false },
  { _id:'m4',  title:'Oppenheimer',           genre:['Drama','History'],     rating:8.9, duration:180, language:'English', releaseDate:'2023-07-21', poster:'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg', backdrop:'https://image.tmdb.org/t/p/original/rLb2cwF3Pazuxaj0sRXQ037tGI1.jpg', trailerKey:'uYPbbksJxIg', isTrending:true, isNewRelease:false },
  { _id:'m5',  title:'Leo',                   genre:['Action','Thriller'],   rating:7.8, duration:164, language:'Tamil',   releaseDate:'2023-10-19', poster:'https://image.tmdb.org/t/p/w500/3bUhEZrFkdGGAuqZePUrEX3QKRJ.jpg', backdrop:'https://image.tmdb.org/t/p/original/nm0eMXjVNEAOx3H3DCCN6MOxBfj.jpg', trailerKey:'WyaXM1vLJW0', isTrending:false, isNewRelease:false },
  { _id:'m6',  title:'Jawan',                 genre:['Action','Drama'],      rating:7.9, duration:170, language:'Hindi',   releaseDate:'2023-09-07', poster:'https://image.tmdb.org/t/p/w500/oFRB5UZniYMo7xKIpAiVnlERsYm.jpg', backdrop:'https://image.tmdb.org/t/p/original/5a4JdoFwll5DRtKMe7JLuGUD9dB.jpg', trailerKey:'oKM0x45Yg7M', isTrending:false, isNewRelease:false },
  { _id:'m7',  title:'Pathaan',               genre:['Action','Thriller'],   rating:7.5, duration:146, language:'Hindi',   releaseDate:'2023-01-25', poster:'https://image.tmdb.org/t/p/w500/5dEBBttCnzN1uDGRFg0QcJZUPOJ.jpg', backdrop:'https://image.tmdb.org/t/p/original/5a4JdoFwll5DRtKMe7JLuGUD9dB.jpg', trailerKey:'vqu4z3Se4KQ', isTrending:false, isNewRelease:false },
  { _id:'m8',  title:'Ponniyin Selvan 2',     genre:['Drama','History'],     rating:8.0, duration:160, language:'Tamil',   releaseDate:'2023-04-28', poster:'https://image.tmdb.org/t/p/w500/2kTRH1fMhpzMkZvtYdFIhqVIhiO.jpg', backdrop:'https://image.tmdb.org/t/p/original/5a4JdoFwll5DRtKMe7JLuGUD9dB.jpg', trailerKey:'SQ18JMW3h1Y', isTrending:false, isNewRelease:false },
  { _id:'m9',  title:'Deadpool & Wolverine',  genre:['Action','Comedy'],     rating:8.1, duration:128, language:'English', releaseDate:'2024-07-26', poster:'https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg', backdrop:'https://image.tmdb.org/t/p/original/yDHYTfA3R0jFYba16jBB1ef8oIt.jpg', trailerKey:'73_1biulkYk', isTrending:true, isNewRelease:false },
  { _id:'m10', title:'KGF Chapter 3',         genre:['Action','Drama'],      rating:8.5, duration:185, language:'Kannada', releaseDate:'2026-04-01', poster:'https://image.tmdb.org/t/p/w500/l4vYEUPiK2GBMM0mJiGo5EiZ1qj.jpg', backdrop:'https://image.tmdb.org/t/p/original/rNBs1MuMxm28WqiMfFQb38IHMuc.jpg', trailerKey:'T8NKQCT1Tj0', isTrending:true, isNewRelease:true },
  { _id:'m11', title:'Pushpa 2: The Rule',    genre:['Action','Drama'],      rating:8.3, duration:190, language:'Telugu',  releaseDate:'2024-12-05', poster:'https://image.tmdb.org/t/p/w500/xvk2SKPxjkcxnQT4J7pEj3bFE3X.jpg', backdrop:'https://image.tmdb.org/t/p/original/euYIwmwkmz95mnXvufEmbL6ovhZ.jpg', trailerKey:'yxLN-OXpJXI', isTrending:true, isNewRelease:false },
  { _id:'m12', title:'Avengers: Secret Wars', genre:['Action','Sci-Fi'],     rating:8.7, duration:175, language:'English', releaseDate:'2026-05-01', poster:'https://image.tmdb.org/t/p/w500/tMefBSflR6PGQLv7WvFPpKLZkyk.jpg', backdrop:'https://image.tmdb.org/t/p/original/rNBs1MuMxm28WqiMfFQb38IHMuc.jpg', trailerKey:'uYPbbksJxIg', isTrending:true, isNewRelease:true },
]

export default function Home() {
  const [movies,     setMovies]     = useState([])
  const [filtered,   setFiltered]   = useState([])
  const [genre,      setGenre]      = useState('All')
  const [loading,    setLoading]    = useState(true)
  const [searchParams] = useSearchParams()
  const search = searchParams.get('search') || ''
  const filterParam = searchParams.get('filter') || ''

  useEffect(() => {
    let mounted = true
    setLoading(true)
    getMovies()
      .then(res => {
        if (mounted) {
          const data = res.data?.movies || res.data || []
          setMovies(data.length ? data : FALLBACK_MOVIES)
        }
      })
      .catch(() => { if (mounted) setMovies(FALLBACK_MOVIES) })
      .finally(() => { if (mounted) setLoading(false) })
    return () => { mounted = false }
  }, [])

  useEffect(() => {
    let result = [...movies]
    if (search) result = result.filter(m => m.title.toLowerCase().includes(search.toLowerCase()) || m.genre?.some(g => g.toLowerCase().includes(search.toLowerCase())))
    if (genre !== 'All') result = result.filter(m => m.genre?.includes(genre))
    if (filterParam === 'upcoming') result = result.filter(m => new Date(m.releaseDate) > new Date())
    if (filterParam === 'top') result = result.sort((a,b) => b.rating - a.rating)
    setFiltered(result)
  }, [movies, genre, search, filterParam])

  const trending  = movies.filter(m => m.rating >= 8.0).slice(0, 6)
  const newMovies = movies.filter(m => m.isNew).slice(0, 4)

  return (
    <div className="home">
      {/* Hero */}
      <HeroSlider movies={movies.slice(0, 5)} />

      {/* Stats Bar */}
      <div className="home__stats">
        <div className="container">
          <div className="home__stats-inner">
            {[
              { icon: <FiFilm />,      val: '500+',  label: 'Movies' },
              { icon: <FiTrendingUp />,val: '50+',   label: 'Theaters' },
              { icon: <FiAward />,     val: '1M+',   label: 'Bookings' },
              { icon: <FiRefreshCw />, val: '24/7',  label: 'Support' },
            ].map((s, i) => (
              <motion.div
                key={i}
                className="home__stat"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <span className="home__stat-icon">{s.icon}</span>
                <span className="home__stat-val">{s.val}</span>
                <span className="home__stat-label">{s.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Trending */}
      {trending.length > 0 && !search && genre === 'All' && (
        <section className="section container">
          <div className="section-header">
            <div>
              <div className="home__section-label"><FiTrendingUp /> Trending Now</div>
              <h2 className="section-title">Most Popular</h2>
              <div className="section-divider" />
            </div>
          </div>
          <div className="movies-grid">
            {trending.map((m, i) => <MovieCard key={m._id} movie={m} index={i} />)}
          </div>
        </section>
      )}

      {/* New Releases */}
      {newMovies.length > 0 && !search && genre === 'All' && (
        <section className="section container">
          <div className="section-header">
            <div>
              <div className="home__section-label" style={{ color: 'var(--crimson-400)' }}><FiAward /> Fresh & New</div>
              <h2 className="section-title">New Releases</h2>
              <div className="section-divider" style={{ background: 'var(--grad-crimson)' }} />
            </div>
          </div>
          <div className="home__new-grid">
            {newMovies.map((m, i) => (
              <motion.div
                key={m._id}
                className="home__new-card"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <img src={m.poster} alt={m.title} />
                <div className="home__new-info">
                  <span className="badge badge-crimson">NEW</span>
                  <h3>{m.title}</h3>
                  <p>{m.genre?.join(' • ')}</p>
                  <p className="home__new-lang">{m.language} • {m.duration} min</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* All Movies with filters */}
      <section className="section container">
        <div className="section-header">
          <div>
            <div className="home__section-label"><FiFilm /> Full Collection</div>
            <h2 className="section-title">
              {search ? `Results for "${search}"` : 'All Movies'}
            </h2>
            <div className="section-divider" />
          </div>
        </div>

        {/* Genre filter */}
        {!search && (
          <div className="home__genres">
            {GENRES.map(g => (
              <button
                key={g}
                className={`home__genre-btn ${genre === g ? 'home__genre-btn--active' : ''}`}
                onClick={() => setGenre(g)}
                id={`genre-${g.toLowerCase()}`}
              >
                {g}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="movies-grid">
            {Array(8).fill(0).map((_, i) => (
              <div key={i} className="home__skeleton">
                <div className="skeleton" style={{ aspectRatio: '2/3', borderRadius: 'var(--radius-lg)' }} />
                <div className="skeleton" style={{ height: 16, marginTop: 12, borderRadius: 4, width: '80%' }} />
                <div className="skeleton" style={{ height: 12, marginTop: 8, borderRadius: 4, width: '50%' }} />
              </div>
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <div className="movies-grid">
            {filtered.map((m, i) => <MovieCard key={m._id} movie={m} index={i} />)}
          </div>
        ) : (
          <div className="home__empty">
            <FiFilm className="home__empty-icon" />
            <h3>No movies found</h3>
            <p>Try a different genre or search term</p>
            <button className="btn btn-secondary" onClick={() => setGenre('All')}>Clear Filters</button>
          </div>
        )}
      </section>

      {/* AI Picks Banner */}
      <section className="home__ai-banner container">
        <div className="home__ai-banner-inner">
          <div className="home__ai-badge">✨ AI-Powered</div>
          <h2>Let CineBot Pick Your Movie</h2>
          <p>Our AI analyzes your preferences to recommend the perfect movie experience — just ask CineBot!</p>
          <button
            className="btn btn-primary btn-lg"
            onClick={() => document.getElementById('chatbot-toggle')?.click()}
            id="ai-picks-btn"
          >
            Chat with CineBot
          </button>
        </div>
      </section>
    </div>
  )
}
