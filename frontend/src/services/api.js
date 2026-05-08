import axios from 'axios'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 15000,
})

// Separate instance for chatbot — AI models need more time
const CHAT_API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 60000,
})

// Attach JWT on every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('cineverse_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Global error handler
API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('cineverse_token')
      localStorage.removeItem('cineverse_user')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

// ── Movies ──
export const getMovies    = (params) => API.get('/movies', { params })
export const getMovieById = (id)     => API.get(`/movies/${id}`)
export const getTrending  = ()       => API.get('/movies/trending')

// ── Theaters ──
export const getTheaters    = ()   => API.get('/theaters')
export const getTheaterById = (id) => API.get(`/theaters/${id}`)
export const getShowsByTheater = (theaterId, movieId) =>
  API.get(`/theaters/${theaterId}/shows`, { params: { movieId } })

// ── Shows & Seats ──
export const getShowSeats = (showId) => API.get(`/shows/${showId}/seats`)

// ── Bookings ──
export const createBooking = (data)  => API.post('/bookings', data)
export const getMyBookings = ()      => API.get('/bookings/my')
export const getBookingById = (id)   => API.get(`/bookings/${id}`)

// ── Payment ──
export const createOrder       = (data) => API.post('/payment/create-order', data)
export const verifyPayment     = (data) => API.post('/payment/verify', data)

// ── Chatbot ── (60s timeout — AI model needs time)
export const sendChatMessage = (message, history) =>
  CHAT_API.post('/chatbot/message', { message, history })

// ── Auth ──
export const loginUser    = (data) => API.post('/auth/login', data)
export const registerUser = (data) => API.post('/auth/register', data)
export const getProfile   = ()     => API.get('/auth/profile')

export default API
