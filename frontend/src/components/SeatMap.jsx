import { useBooking } from '../context/BookingContext'
import { motion, AnimatePresence } from 'framer-motion'
import './seatmap.css'

const SEAT_TIERS = {
  platinum: { label: 'Platinum', color: '#a78bfa', price: 350 },
  gold:     { label: 'Gold',     color: '#f59e0b', price: 250 },
  silver:   { label: 'Silver',   color: '#94a3b8', price: 150 },
}

export default function SeatMap({ seats = [], onSeatChange }) {
  const { selectedSeats, setSelectedSeats, selectedShow } = useBooking()

  const toggleSeat = (seat) => {
    if (seat.isBooked) return
    const isSelected = selectedSeats.some(s => s._id === seat._id)
    let updated
    if (isSelected) {
      updated = selectedSeats.filter(s => s._id !== seat._id)
    } else {
      if (selectedSeats.length >= 10) return
      updated = [...selectedSeats, seat]
    }
    setSelectedSeats(updated)
    onSeatChange?.(updated)
  }

  // Group seats by row
  const rows = seats.reduce((acc, seat) => {
    if (!acc[seat.row]) acc[seat.row] = []
    acc[seat.row].push(seat)
    return acc
  }, {})

  const total = selectedSeats.reduce((sum, s) => sum + (SEAT_TIERS[s.tier]?.price || 150), 0)

  return (
    <div className="seatmap">
      {/* Screen */}
      <div className="seatmap__screen-wrap">
        <div className="seatmap__screen">
          <span>SCREEN</span>
        </div>
        <div className="seatmap__screen-glow" />
      </div>

      {/* Legend */}
      <div className="seatmap__legend">
        {Object.entries(SEAT_TIERS).map(([key, val]) => (
          <div key={key} className="seatmap__legend-item">
            <div className="seatmap__legend-dot" style={{ background: val.color }} />
            <span>{val.label}</span>
            <span className="seatmap__legend-price">₹{val.price}</span>
          </div>
        ))}
        <div className="seatmap__legend-item">
          <div className="seatmap__legend-dot seatmap__legend-dot--booked" />
          <span>Booked</span>
        </div>
        <div className="seatmap__legend-item">
          <div className="seatmap__legend-dot seatmap__legend-dot--selected" />
          <span>Selected</span>
        </div>
      </div>

      {/* Grid */}
      <div className="seatmap__grid">
        {Object.entries(rows).map(([row, rowSeats]) => (
          <div key={row} className="seatmap__row">
            <span className="seatmap__row-label">{row}</span>
            <div className="seatmap__row-seats">
              {rowSeats
                .sort((a, b) => a.number - b.number)
                .map(seat => {
                  const isSelected = selectedSeats.some(s => s._id === seat._id)
                  const tier = SEAT_TIERS[seat.tier] || SEAT_TIERS.silver
                  return (
                    <motion.button
                      key={seat._id}
                      className={`seat ${seat.isBooked ? 'seat--booked' : ''} ${isSelected ? 'seat--selected' : ''}`}
                      style={{ '--seat-color': tier.color }}
                      onClick={() => toggleSeat(seat)}
                      disabled={seat.isBooked}
                      whileTap={!seat.isBooked ? { scale: 0.85 } : {}}
                      title={`${row}${seat.number} - ${tier.label} ₹${tier.price}`}
                      id={`seat-${seat._id}`}
                    >
                      {seat.number}
                    </motion.button>
                  )
                })}
            </div>
          </div>
        ))}
      </div>

      {/* Summary Bar */}
      <AnimatePresence>
        {selectedSeats.length > 0 && (
          <motion.div
            className="seatmap__summary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            <div className="seatmap__summary-seats">
              <span>{selectedSeats.length} seat{selectedSeats.length > 1 ? 's' : ''} selected</span>
              <div className="seatmap__summary-tags">
                {selectedSeats.map(s => (
                  <span key={s._id} className="seatmap__seat-tag">
                    {s.row}{s.number}
                  </span>
                ))}
              </div>
            </div>
            <div className="seatmap__summary-total">
              <span className="seatmap__summary-label">Total</span>
              <span className="seatmap__summary-price">₹{total}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
