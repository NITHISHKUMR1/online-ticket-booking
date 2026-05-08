import { useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiCheckCircle, FiDownload, FiHome, FiFilm, FiMapPin, FiClock, FiCalendar, FiUser } from 'react-icons/fi'
import { useBooking } from '../context/BookingContext'
import { useAuth } from '../context/AuthContext'
import './confirmation.css'

export default function BookingConfirmation() {
  const { id }    = useParams()
  const navigate  = useNavigate()
  const { bookingConfirm } = useBooking()
  const { user }  = useAuth()
  const confettiRef = useRef(false)

  // Generate QR-like pattern from booking ID
  const qrCode = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=CINEVERSE-${id}&bgcolor=0c0f1a&color=f59e0b&margin=10`

  const booking = bookingConfirm || {
    _id: id,
    movie: { title: 'Your Movie', genre: ['Cinema'], poster: null },
    theater: { name: 'ARRS Multiplex' },
    show: { time: '7:00 PM', date: new Date() },
    seats: [{ row:'E', number:5, tier:'gold' },{ row:'E', number:6, tier:'gold' }],
    totalAmount: 560,
    paymentId: 'pay_demo123',
  }

  const fmtDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long', year:'numeric' }) : 'Today'

  return (
    <div className="page confirm">
      <div className="container confirm__container">
        {/* Success animation */}
        <motion.div
          className="confirm__success"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        >
          <div className="confirm__check-ring">
            <FiCheckCircle className="confirm__check-icon" />
          </div>
          <motion.h1 initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.3 }}>
            Booking Confirmed!
          </motion.h1>
          <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.5 }}>
            Your tickets are ready. Enjoy the show! 🎬
          </motion.p>
        </motion.div>

        {/* Ticket */}
        <motion.div
          className="confirm__ticket"
          initial={{ opacity:0, y:40 }}
          animate={{ opacity:1, y:0 }}
          transition={{ delay:0.4, type:'spring', stiffness:150, damping:20 }}
        >
          {/* Ticket top */}
          <div className="confirm__ticket-top">
            {booking.movie?.poster && (
              <img src={booking.movie.poster} alt={booking.movie?.title} className="confirm__ticket-poster" />
            )}
            <div className="confirm__ticket-info">
              <div className="badge badge-gold" style={{ marginBottom: 8 }}>CONFIRMED</div>
              <h2 className="confirm__ticket-movie">{booking.movie?.title}</h2>
              <div className="confirm__ticket-meta">
                <div className="confirm__ticket-row">
                  <FiMapPin /><span>{booking.theater?.name || 'ARRS Multiplex'}</span>
                </div>
                <div className="confirm__ticket-row">
                  <FiClock /><span>{booking.show?.time || '7:00 PM'}</span>
                </div>
                <div className="confirm__ticket-row">
                  <FiCalendar /><span>{fmtDate(booking.show?.date)}</span>
                </div>
                <div className="confirm__ticket-row">
                  <FiUser /><span>{user?.name}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Divider with circles */}
          <div className="confirm__ticket-divider">
            <div className="confirm__circle confirm__circle--left" />
            <div className="confirm__dashes" />
            <div className="confirm__circle confirm__circle--right" />
          </div>

          {/* Ticket bottom */}
          <div className="confirm__ticket-bottom">
            <div className="confirm__ticket-seats">
              <span className="confirm__label">Seats</span>
              <div className="confirm__seats-list">
                {booking.seats?.map((s,i) => (
                  <span key={i} className={`confirm__seat-badge confirm__seat-badge--${s.tier}`}>
                    {s.row}{s.number}
                  </span>
                ))}
              </div>
              <span className="confirm__label" style={{ marginTop: 12 }}>Booking ID</span>
              <span className="confirm__booking-id">{id?.slice(0,20)}</span>
              <span className="confirm__label" style={{ marginTop: 12 }}>Amount Paid</span>
              <span className="confirm__amount">₹{booking.totalAmount}</span>
            </div>
            <div className="confirm__qr">
              <img src={qrCode} alt="QR Code" />
              <span>Scan at entry</span>
            </div>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          className="confirm__actions"
          initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.7 }}
        >
          <button className="btn btn-ghost" id="download-ticket-btn"
            onClick={() => window.print()}
          >
            <FiDownload /> Download Ticket
          </button>
          <button className="btn btn-secondary" id="view-bookings-btn"
            onClick={() => navigate('/profile')}
          >
            <FiFilm /> My Bookings
          </button>
          <button className="btn btn-primary" id="go-home-btn"
            onClick={() => navigate('/')}
          >
            <FiHome /> Browse More Movies
          </button>
        </motion.div>

        {/* Confetti dots */}
        <div className="confirm__confetti" aria-hidden="true">
          {Array.from({length:20}).map((_,i) => (
            <div key={i} className="confirm__dot" style={{
              left: `${Math.random()*100}%`,
              animationDelay: `${Math.random()*1.5}s`,
              background: ['#f59e0b','#8b5cf6','#ef4444','#22d3ee'][i%4],
              width: `${6+Math.random()*8}px`,
              height: `${6+Math.random()*8}px`,
            }} />
          ))}
        </div>
      </div>
    </div>
  )
}
