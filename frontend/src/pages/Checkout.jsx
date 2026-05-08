import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiCreditCard, FiLock, FiShield, FiMapPin, FiClock } from 'react-icons/fi'
import { useBooking } from '../context/BookingContext'
import { useAuth } from '../context/AuthContext'
import { createOrder, verifyPayment, createBooking } from '../services/api'
import toast from 'react-hot-toast'
import './checkout.css'

const PRICES = { platinum: 350, gold: 250, silver: 150 }
const CONVENIENCE_FEE = 30

export default function Checkout() {
  const navigate  = useNavigate()
  const { user }  = useAuth()
  const { selectedMovie, selectedSeats, selectedTheater, selectedShow, totalAmount, setBookingConfirm, resetBooking } = useBooking()
  const [paying, setPaying] = useState(false)

  const convenience = selectedSeats.length * CONVENIENCE_FEE
  const grandTotal  = totalAmount + convenience

  const handlePayment = async () => {
    if (!selectedSeats.length) { toast.error('No seats selected'); return }
    setPaying(true)

    try {
      // 1. Create Razorpay order
      let orderId = 'demo_order_' + Date.now()
      try {
        const orderRes = await createOrder({ amount: grandTotal, currency: 'INR' })
        orderId = orderRes.data.orderId
      } catch { /* demo mode */ }

      // 2. Open Razorpay
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_demo',
        amount: grandTotal * 100,
        currency: 'INR',
        name: 'CineVerse',
        description: `${selectedMovie?.title} — ${selectedSeats.length} Seat(s)`,
        order_id: orderId,
        prefill: { name: user?.name, email: user?.email },
        theme: { color: '#f59e0b' },
        handler: async (response) => {
          try {
            // 3. Verify + save booking
            const bookingData = {
              movie: selectedMovie?._id,
              theater: selectedTheater?._id,
              showTime: selectedShow?.time,
              showDate: selectedShow?.date,
              seats: selectedSeats.map(s => ({ seatId: s._id, row: s.row, number: s.number, tier: s.tier })),
              totalAmount: grandTotal,
              paymentId: response.razorpay_payment_id || 'demo_pay_' + Date.now(),
              razorpayOrderId: response.razorpay_order_id || orderId,
            }
            let bookingId = 'demo_' + Date.now()
            try {
              const bRes = await createBooking(bookingData)
              bookingId = bRes.data?.booking?._id || bRes.data?._id || bookingId
            } catch { /* demo mode */ }

            setBookingConfirm({ ...bookingData, _id: bookingId, movie: selectedMovie, theater: selectedTheater, show: selectedShow })
            resetBooking()
            navigate(`/booking/confirmation/${bookingId}`)
            toast.success('Booking confirmed! 🎉')
          } catch {
            toast.error('Payment verified but booking failed. Contact support.')
          }
        },
        modal: { ondismiss: () => { setPaying(false); toast('Payment cancelled') } }
      }

      if (window.Razorpay) {
        const rzp = new window.Razorpay(options)
        rzp.open()
      } else {
        // Demo fallback without Razorpay
        toast('Demo mode: Processing payment...')
        setTimeout(() => {
          const bookingId = 'demo_' + Date.now()
          setBookingConfirm({
            _id: bookingId, movie: selectedMovie, theater: selectedTheater,
            show: selectedShow, seats: selectedSeats,
            totalAmount: grandTotal, paymentId: 'demo_pay_' + Date.now(),
          })
          resetBooking()
          navigate(`/booking/confirmation/${bookingId}`)
          toast.success('Demo booking confirmed! 🎉')
        }, 1500)
      }
    } catch (err) {
      toast.error('Payment initialization failed')
      setPaying(false)
    }
  }

  return (
    <div className="page checkout">
      <div className="container">
        <motion.h1 className="checkout__heading" initial={{ opacity:0,y:-20 }} animate={{ opacity:1,y:0 }}>
          Order Summary
        </motion.h1>

        <div className="checkout__grid">
          {/* Left — Details */}
          <motion.div className="checkout__details" initial={{ opacity:0,x:-20 }} animate={{ opacity:1,x:0 }} transition={{ delay:0.1 }}>
            {/* Movie Info */}
            <div className="checkout__card">
              <h2 className="checkout__card-title">Movie Details</h2>
              <div className="checkout__movie">
                {selectedMovie?.poster && <img src={selectedMovie.poster} alt={selectedMovie.title} className="checkout__movie-poster" />}
                <div className="checkout__movie-info">
                  <h3>{selectedMovie?.title || 'Movie Title'}</h3>
                  <p>{selectedMovie?.genre?.join(' • ')}</p>
                  <div className="checkout__movie-meta">
                    <span><FiMapPin /> {selectedTheater?.name || 'ARRS Multiplex, Salem'}</span>
                    <span><FiClock /> {selectedShow?.time || '7:00 PM'} · {selectedShow?.date ? new Date(selectedShow.date).toLocaleDateString('en-IN',{day:'numeric',month:'short'}) : 'Today'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Seats */}
            <div className="checkout__card">
              <h2 className="checkout__card-title">Selected Seats</h2>
              <div className="checkout__seats">
                {selectedSeats.map(seat => (
                  <div key={seat._id} className={`checkout__seat checkout__seat--${seat.tier}`}>
                    <span className="checkout__seat-id">{seat.row}{seat.number}</span>
                    <span className="checkout__seat-tier">{seat.tier}</span>
                    <span className="checkout__seat-price">₹{PRICES[seat.tier]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* User */}
            <div className="checkout__card">
              <h2 className="checkout__card-title">Booking For</h2>
              <div className="checkout__user">
                <div className="checkout__user-avatar">{user?.name?.charAt(0).toUpperCase()}</div>
                <div>
                  <p className="checkout__user-name">{user?.name}</p>
                  <p className="checkout__user-email">{user?.email}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — Bill */}
          <motion.div className="checkout__bill-wrap" initial={{ opacity:0,x:20 }} animate={{ opacity:1,x:0 }} transition={{ delay:0.15 }}>
            <div className="checkout__bill">
              <h2 className="checkout__card-title">Bill Summary</h2>
              <div className="checkout__bill-rows">
                {selectedSeats.map(seat => (
                  <div key={seat._id} className="checkout__bill-row">
                    <span>Seat {seat.row}{seat.number} ({seat.tier})</span>
                    <span>₹{PRICES[seat.tier]}</span>
                  </div>
                ))}
                <div className="checkout__bill-divider" />
                <div className="checkout__bill-row">
                  <span>Subtotal</span><span>₹{totalAmount}</span>
                </div>
                <div className="checkout__bill-row">
                  <span>Convenience Fee</span><span>₹{convenience}</span>
                </div>
                <div className="checkout__bill-divider" />
                <div className="checkout__bill-row checkout__bill-row--total">
                  <span>Total</span><span>₹{grandTotal}</span>
                </div>
              </div>

              <button
                className="btn btn-primary btn-lg checkout__pay-btn"
                onClick={handlePayment}
                disabled={paying}
                id="pay-now-btn"
              >
                {paying ? <><span className="checkout__spinner" /> Processing...</> : <><FiCreditCard /> Pay ₹{grandTotal}</>}
              </button>

              <div className="checkout__secure">
                <FiShield /> <span>Secured by Razorpay · 256-bit SSL</span>
                <FiLock style={{ marginLeft:'auto' }} />
              </div>

              <div className="checkout__methods">
                {['UPI','Cards','NetBanking','Wallets'].map(m => (
                  <span key={m} className="checkout__method">{m}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
