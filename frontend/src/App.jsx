import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { BookingProvider } from './context/BookingContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ChatBot from './components/ChatBot'
import Home from './pages/Home'
import MovieDetail from './pages/MovieDetail'
import Theaters from './pages/Theaters'
import SeatBooking from './pages/SeatBooking'
import Checkout from './pages/Checkout'
import BookingConfirmation from './pages/BookingConfirmation'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import { useAuth } from './context/AuthContext'

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth()
  if (loading) return <div className="spinner-wrap"><div className="spinner" /></div>
  return isAuthenticated ? children : <Navigate to="/login" replace />
}

function AppRoutes() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/"                    element={<Home />} />
        <Route path="/movie/:id"           element={<MovieDetail />} />
        <Route path="/theaters"            element={<Theaters />} />
        <Route path="/login"               element={<Login />} />
        <Route path="/register"            element={<Register />} />
        <Route path="/book/:showId"        element={<ProtectedRoute><SeatBooking /></ProtectedRoute>} />
        <Route path="/checkout"            element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
        <Route path="/booking/confirmation/:id" element={<ProtectedRoute><BookingConfirmation /></ProtectedRoute>} />
        <Route path="/profile"             element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="*"                    element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
      <ChatBot />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <BookingProvider>
          <AppRoutes />
        </BookingProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
