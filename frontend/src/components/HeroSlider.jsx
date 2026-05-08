import { useState, useEffect, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiPlay, FiStar, FiCalendar, FiChevronLeft, FiChevronRight, FiClock } from 'react-icons/fi'
import './heroslider.css'

const FALLBACK_MOVIES = [
  {
    _id: '1',
    title: 'Interstellar: Remastered',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanitys survival in this epic sci-fi masterpiece remastered in stunning 8K.',
    genre: ['Sci-Fi', 'Drama', 'Adventure'],
    rating: 9.1,
    duration: 169,
    releaseDate: '2024-11-07',
    poster: 'https://image.tmdb.org/t/p/original/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/xJHokMbljvjADYdit5fK5VQsXEG.jpg',
    language: 'English',
  },
  {
    _id: '2',
    title: 'Kalki 2898-AD',
    description: 'Set in the distant future of 2898 AD, this epic sci-fi mythological extravaganza blends ancient Hindu mythology with futuristic technology.',
    genre: ['Action', 'Sci-Fi', 'Mythology'],
    rating: 8.4,
    duration: 181,
    releaseDate: '2024-06-27',
    poster: 'https://image.tmdb.org/t/p/original/7zQmXKWAeI4GiIrOr9BaRJcqS3d.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/eENEf62tMXbhyVvdcosL6DsnoNa.jpg',
    language: 'Telugu',
  },
  {
    _id: '3',
    title: 'Dune: Part Two',
    description: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
    genre: ['Sci-Fi', 'Adventure', 'Drama'],
    rating: 8.6,
    duration: 167,
    releaseDate: '2024-03-01',
    poster: 'https://image.tmdb.org/t/p/original/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/eeijXm3553xvuFbkPFkDG6CLCbQ.jpg',
    language: 'English',
  },
]

export default function HeroSlider({ movies = [] }) {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const navigate = useNavigate()

  const slides = movies.length > 0 ? movies.slice(0, 5) : FALLBACK_MOVIES

  const go = useCallback((dir) => {
    setDirection(dir)
    setCurrent(prev => (prev + dir + slides.length) % slides.length)
  }, [slides.length])

  useEffect(() => {
    const timer = setInterval(() => go(1), 6000)
    return () => clearInterval(timer)
  }, [go])

  const movie = slides[current]

  const variants = {
    enter: (d) => ({ opacity: 0, x: d > 0 ? 80 : -80 }),
    center: { opacity: 1, x: 0 },
    exit:  (d) => ({ opacity: 0, x: d > 0 ? -80 : 80 }),
  }

  return (
    <div className="hero">
      {/* Background */}
      <AnimatePresence initial={false} custom={direction} mode="sync">
        <motion.div
          key={`bg-${current}`}
          className="hero__bg"
          initial={{ scale: 1.05, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          style={{ backgroundImage: `url(${movie.backdrop || movie.poster})` }}
        />
      </AnimatePresence>

      <div className="hero__overlay" />
      <div className="hero__overlay-bottom" />

      {/* Content */}
      <div className="hero__content container">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={`content-${current}`}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="hero__info"
          >
            {/* Badges */}
            <div className="hero__badges">
              {movie.genre?.slice(0, 2).map(g => (
                <span key={g} className="badge badge-gold">{g}</span>
              ))}
              <span className="badge badge-cyan">{movie.language || 'English'}</span>
            </div>

            {/* Title */}
            <h1 className="hero__title">{movie.title}</h1>

            {/* Meta */}
            <div className="hero__meta">
              <span className="hero__rating">
                <FiStar /> {movie.rating?.toFixed(1)}
              </span>
              <span className="hero__dot">•</span>
              <span className="hero__duration">
                <FiClock /> {movie.duration} min
              </span>
              <span className="hero__dot">•</span>
              <span className="hero__year">
                <FiCalendar /> {new Date(movie.releaseDate).getFullYear()}
              </span>
            </div>

            {/* Description */}
            <p className="hero__description">{movie.description}</p>

            {/* CTA */}
            <div className="hero__ctas">
              <button
                className="btn btn-primary btn-lg"
                onClick={() => navigate(`/movie/${movie._id}`)}
                id={`hero-book-${movie._id}`}
              >
                Book Tickets
              </button>
              <button
                className="btn btn-ghost btn-lg"
                onClick={() => navigate(`/movie/${movie._id}`)}
                id={`hero-trailer-${movie._id}`}
              >
                <FiPlay /> Watch Trailer
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Poster thumbnail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`poster-${current}`}
            className="hero__poster"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
          >
            <img src={movie.poster} alt={movie.title} />
            <div className="hero__poster-glow" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="hero__controls">
        <button className="hero__arrow" onClick={() => go(-1)} id="hero-prev"><FiChevronLeft /></button>
        <div className="hero__dots">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`hero__dot-btn ${i === current ? 'hero__dot-btn--active' : ''}`}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
              id={`hero-dot-${i}`}
            />
          ))}
        </div>
        <button className="hero__arrow" onClick={() => go(1)} id="hero-next"><FiChevronRight /></button>
      </div>
    </div>
  )
}
