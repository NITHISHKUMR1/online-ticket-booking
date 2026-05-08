import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiUser, FiMail, FiFilm, FiClock, FiMapPin, FiCalendar, FiLogOut } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import { getMyBookings } from '../services/api'
import toast from 'react-hot-toast'
import './profile.css'

const DEMO_BOOKINGS = [
  { _id:'b1', movie:{ title:'Interstellar', poster:'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', genre:['Sci-Fi'] }, theater:{ name:'ARRS Multiplex' }, showTime:'7:00 PM', showDate: new Date(Date.now()-86400000*2), seats:[{row:'E',number:5,tier:'gold'},{row:'E',number:6,tier:'gold'}], totalAmount:530, status:'confirmed', paymentId:'pay_demo001' },
  { _id:'b2', movie:{ title:'Dune: Part Two', poster:'https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg', genre:['Sci-Fi'] }, theater:{ name:'Sri Sakthi Cinemas' }, showTime:'4:30 PM', showDate: new Date(Date.now()-86400000*5), seats:[{row:'B',number:3,tier:'platinum'}], totalAmount:380, status:'confirmed', paymentId:'pay_demo002' },
]

export default function Profile() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState('upcoming')

  useEffect(() => {
    getMyBookings()
      .then(res => setBookings(res.data?.bookings || res.data || []))
      .catch(() => setBookings(DEMO_BOOKINGS))
      .finally(() => setLoading(false))
  }, [])

  const handleLogout = () => {
    logout(); toast.success('Logged out'); navigate('/')
  }

  const now = new Date()
  const upcoming = bookings.filter(b => new Date(b.showDate) >= now)
  const past     = bookings.filter(b => new Date(b.showDate) < now)
  const shown    = tab === 'upcoming' ? upcoming : past

  const fmtDate = (d) => new Date(d).toLocaleDateString('en-IN',{ day:'numeric', month:'short', year:'numeric' })

  return (
    <div className="page profile">
      <div className="container">
        {/* Profile Header */}
        <motion.div className="profile__header" initial={{ opacity:0,y:-20 }} animate={{ opacity:1,y:0 }}>
          <div className="profile__avatar-wrap">
            <div className="profile__avatar">{user?.name?.charAt(0).toUpperCase()}</div>
            <div className="profile__avatar-ring" />
          </div>
          <div className="profile__user">
            <h1 className="profile__name">{user?.name}</h1>
            <p className="profile__email"><FiMail /> {user?.email}</p>
            <div className="profile__stats">
              <div className="profile__stat">
                <strong>{bookings.length}</strong>
                <span>Total Bookings</span>
              </div>
              <div className="profile__stat">
                <strong>{bookings.reduce((s,b)=>s+(b.seats?.length||0),0)}</strong>
                <span>Seats Booked</span>
              </div>
              <div className="profile__stat">
                <strong>₹{bookings.reduce((s,b)=>s+(b.totalAmount||0),0)}</strong>
                <span>Total Spent</span>
              </div>
            </div>
          </div>
          <button className="btn btn-ghost profile__logout" onClick={handleLogout} id="profile-logout-btn">
            <FiLogOut /> Logout
          </button>
        </motion.div>

        {/* Tabs */}
        <div className="profile__tabs">
          <button className={`profile__tab ${tab==='upcoming'?'profile__tab--active':''}`} onClick={() => setTab('upcoming')} id="upcoming-tab">
            Upcoming ({upcoming.length})
          </button>
          <button className={`profile__tab ${tab==='past'?'profile__tab--active':''}`} onClick={() => setTab('past')} id="past-tab">
            Past ({past.length})
          </button>
        </div>

        {/* Bookings */}
        {loading ? (
          <div className="spinner-wrap"><div className="spinner" /></div>
        ) : shown.length === 0 ? (
          <div className="profile__empty">
            <FiFilm className="profile__empty-icon" />
            <h3>No {tab} bookings</h3>
            <p>{tab === 'upcoming' ? 'Book your next movie experience!' : 'Your past bookings will appear here'}</p>
            <button className="btn btn-primary" onClick={() => navigate('/')} id="browse-movies-btn">Browse Movies</button>
          </div>
        ) : (
          <div className="profile__bookings">
            {shown.map((booking, i) => (
              <motion.div
                key={booking._id}
                className="profile__booking"
                initial={{ opacity:0, y:20 }}
                animate={{ opacity:1, y:0 }}
                transition={{ delay: i*0.08 }}
              >
                <img src={booking.movie?.poster} alt={booking.movie?.title} className="profile__booking-poster" />
                <div className="profile__booking-info">
                  <div className="profile__booking-top">
                    <h3>{booking.movie?.title}</h3>
                    <span className={`badge ${booking.status==='confirmed'?'badge-cyan':'badge-gold'}`}>
                      {booking.status || 'Confirmed'}
                    </span>
                  </div>
                  <div className="profile__booking-meta">
                    <span><FiMapPin /> {booking.theater?.name}</span>
                    <span><FiClock /> {booking.showTime}</span>
                    <span><FiCalendar /> {fmtDate(booking.showDate)}</span>
                  </div>
                  <div className="profile__booking-seats">
                    {booking.seats?.map((s,j) => (
                      <span key={j} className={`confirm__seat-badge confirm__seat-badge--${s.tier}`}>
                        {s.row}{s.number}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="profile__booking-amount">
                  <span className="profile__booking-total">₹{booking.totalAmount}</span>
                  <span className="profile__booking-id">{booking.paymentId?.slice(0,16)}</span>
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => navigate(`/booking/confirmation/${booking._id}`)}
                    id={`view-ticket-${booking._id}`}
                  >
                    View Ticket
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
