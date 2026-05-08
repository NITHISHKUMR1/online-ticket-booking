import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiMapPin, FiClock, FiCalendar, FiArrowRight } from 'react-icons/fi'
import SeatMap from '../components/SeatMap'
import { useBooking } from '../context/BookingContext'
import toast from 'react-hot-toast'
import './seatbooking.css'

// Generate a demo seat layout
function generateSeats(rows = ['A','B','C','D','E','F','G'], cols = 10) {
  const seats = []
  rows.forEach(row => {
    for (let i = 1; i <= cols; i++) {
      const tier = row <= 'B' ? 'platinum' : row <= 'D' ? 'gold' : 'silver'
      seats.push({
        _id: `${row}${i}`,
        row, number: i, tier,
        isBooked: Math.random() < 0.25,
      })
    }
  })
  return seats
}

export default function SeatBooking() {
  const location = useLocation()
  const navigate  = useNavigate()
  const { movie, theater, showTime, date } = location.state || {}
  const { selectedSeats, setSelectedSeats, setTotalAmount, setSelectedMovie, setSelectedShow, setSelectedTheater } = useBooking()
  const [seats, setSeats] = useState([])

  useEffect(() => {
    setSeats(generateSeats())
    setSelectedSeats([])
    if (movie)   setSelectedMovie(movie)
    if (theater) setSelectedTheater(theater)
    if (showTime) setSelectedShow({ time: showTime, date })
  }, [])

  const PRICES = { platinum: 350, gold: 250, silver: 150 }
  const total  = selectedSeats.reduce((s, seat) => s + (PRICES[seat.tier] || 150), 0)

  const proceed = () => {
    if (selectedSeats.length === 0) { toast.error('Please select at least one seat'); return }
    setTotalAmount(total)
    navigate('/checkout')
  }

  const fmtDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long' }) : ''

  return (
    <div className="page seatbooking">
      <div className="container">
        {/* Header */}
        <motion.div className="seatbooking__header" initial={{ opacity:0,y:-20 }} animate={{ opacity:1,y:0 }}>
          <div className="seatbooking__movie-info">
            {movie?.poster && <img src={movie.poster} alt={movie?.title} className="seatbooking__poster" />}
            <div>
              <h1 className="seatbooking__title">{movie?.title || 'Movie'}</h1>
              <div className="seatbooking__meta">
                <span><FiMapPin /> {theater?.name || 'Theater'}</span>
                <span><FiClock /> {showTime || '7:00 PM'}</span>
                <span><FiCalendar /> {fmtDate(date) || 'Today'}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Pricing legend */}
        <div className="seatbooking__pricing">
          {[['platinum','Platinum','350',['A','B']],['gold','Gold','250',['C','D']],['silver','Silver','150',['E','F','G']]].map(([tier,label,price,rows]) => (
            <div key={tier} className={`seatbooking__price-card seatbooking__price-card--${tier}`}>
              <span className="seatbooking__price-tier">{label}</span>
              <span className="seatbooking__price-amount">₹{price}</span>
              <span className="seatbooking__price-rows">Rows {rows.join(', ')}</span>
            </div>
          ))}
        </div>

        {/* Seat Map */}
        <motion.div initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.2 }}>
          <SeatMap seats={seats} />
        </motion.div>

        {/* Sticky CTA */}
        {selectedSeats.length > 0 && (
          <motion.div className="seatbooking__cta" initial={{ opacity:0,y:30 }} animate={{ opacity:1,y:0 }}>
            <div className="seatbooking__cta-info">
              <div>
                <span className="seatbooking__cta-seats">{selectedSeats.length} Seat{selectedSeats.length>1?'s':''}</span>
                <span className="seatbooking__cta-list">{selectedSeats.map(s=>`${s.row}${s.number}`).join(', ')}</span>
              </div>
              <div className="seatbooking__cta-total">
                <span>Total</span>
                <strong>₹{total}</strong>
              </div>
            </div>
            <button className="btn btn-primary btn-lg seatbooking__cta-btn" onClick={proceed} id="proceed-checkout-btn">
              Proceed to Pay <FiArrowRight />
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}
