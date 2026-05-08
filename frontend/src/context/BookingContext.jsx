import { createContext, useContext, useState } from 'react'

const BookingContext = createContext(null)

export function BookingProvider({ children }) {
  const [selectedMovie,  setSelectedMovie]  = useState(null)
  const [selectedShow,   setSelectedShow]   = useState(null)
  const [selectedTheater,setSelectedTheater]= useState(null)
  const [selectedSeats,  setSelectedSeats]  = useState([])
  const [totalAmount,    setTotalAmount]    = useState(0)
  const [bookingConfirm, setBookingConfirm] = useState(null)

  const resetBooking = () => {
    setSelectedMovie(null)
    setSelectedShow(null)
    setSelectedTheater(null)
    setSelectedSeats([])
    setTotalAmount(0)
  }

  return (
    <BookingContext.Provider value={{
      selectedMovie, setSelectedMovie,
      selectedShow, setSelectedShow,
      selectedTheater, setSelectedTheater,
      selectedSeats, setSelectedSeats,
      totalAmount, setTotalAmount,
      bookingConfirm, setBookingConfirm,
      resetBooking,
    }}>
      {children}
    </BookingContext.Provider>
  )
}

export const useBooking = () => {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking must be used within BookingProvider')
  return ctx
}
