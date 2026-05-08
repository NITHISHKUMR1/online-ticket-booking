import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiStar, FiClock, FiPlay } from 'react-icons/fi'
import './moviecard.css'

export default function MovieCard({ movie, index = 0 }) {
  const navigate = useNavigate()

  const handleBook = (e) => {
    e.preventDefault()
    navigate(`/movie/${movie._id}`, { state: { movie } })
  }

  return (
    <motion.div
      className="movie-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={{ y: -6 }}
      id={`movie-card-${movie._id}`}
    >
      <Link to={`/movie/${movie._id}`} state={{ movie }} className="movie-card__link">
        {/* Poster */}
        <div className="movie-card__poster">
          <img
            src={movie.poster || 'https://via.placeholder.com/200x300?text=No+Image'}
            alt={movie.title}
            loading="lazy"
          />
          {/* Overlay */}
          <div className="movie-card__overlay">
            <button
              className="movie-card__play"
              onClick={handleBook}
              id={`play-btn-${movie._id}`}
              aria-label={`Book ${movie.title}`}
            >
              <FiPlay />
            </button>
            <button
              className="btn btn-primary btn-sm movie-card__book"
              onClick={handleBook}
              id={`book-btn-${movie._id}`}
            >
              Book Now
            </button>
          </div>
          {/* Badges */}
          <div className="movie-card__badges">
            {movie.genre?.[0] && (
              <span className="badge badge-gold">{movie.genre[0]}</span>
            )}
            {(movie.isNewRelease || movie.isNew) && <span className="badge badge-crimson">NEW</span>}
          </div>
          {/* Rating */}
          <div className="movie-card__rating">
            <FiStar /> {movie.rating?.toFixed(1) || 'N/A'}
          </div>
        </div>

        {/* Info */}
        <div className="movie-card__info">
          <h3 className="movie-card__title">{movie.title}</h3>
          <div className="movie-card__meta">
            <span><FiClock /> {movie.duration} min</span>
            <span className="movie-card__lang">{movie.language || 'EN'}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
