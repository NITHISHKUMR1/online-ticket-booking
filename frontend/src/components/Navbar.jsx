import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { motion, AnimatePresence } from 'framer-motion'
import { FiFilm, FiUser, FiLogOut, FiMenu, FiX, FiSearch, FiMapPin } from 'react-icons/fi'
import toast from 'react-hot-toast'
import './navbar.css'

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [scrolled,    setScrolled]   = useState(false)
  const [menuOpen,    setMenuOpen]   = useState(false)
  const [profileOpen, setProfileOpen]= useState(false)
  const [searchOpen,  setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery]= useState('')
  const profileRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setProfileOpen(false)
  }, [location])

  useEffect(() => {
    const handleClick = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully')
    navigate('/')
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  const navLinks = [
    { label: 'Movies',   path: '/' },
    { label: 'Theaters', path: '/theaters' },
  ]

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <div className="navbar__logo-icon">
            <FiFilm />
          </div>
          <span className="navbar__logo-text">Cine<span>Verse</span></span>
        </Link>

        {/* Desktop nav links */}
        <ul className="navbar__links">
          {navLinks.map(link => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`navbar__link ${location.pathname === link.path ? 'navbar__link--active' : ''}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="navbar__actions">
          {/* Search */}
          <button className="navbar__icon-btn" onClick={() => setSearchOpen(!searchOpen)} id="search-toggle">
            <FiSearch />
          </button>

          {/* Location */}
          <button className="navbar__icon-btn navbar__location" id="location-btn">
            <FiMapPin />
            <span>Salem, TN</span>
          </button>

          {/* Auth */}
          {isAuthenticated ? (
            <div className="navbar__profile" ref={profileRef}>
              <button
                className="navbar__avatar"
                onClick={() => setProfileOpen(!profileOpen)}
                id="profile-toggle"
              >
                <span>{user?.name?.charAt(0).toUpperCase()}</span>
              </button>
              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    className="navbar__dropdown"
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                  >
                    <div className="navbar__dropdown-header">
                      <p className="navbar__dropdown-name">{user?.name}</p>
                      <p className="navbar__dropdown-email">{user?.email}</p>
                    </div>
                    <Link to="/profile" className="navbar__dropdown-item" id="my-bookings-link">
                      <FiUser /> My Bookings
                    </Link>
                    <button className="navbar__dropdown-item navbar__dropdown-item--danger" onClick={handleLogout} id="logout-btn">
                      <FiLogOut /> Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="navbar__auth-btns">
              <Link to="/login"    className="btn btn-ghost btn-sm" id="login-nav-btn">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm" id="register-nav-btn">Sign Up</Link>
            </div>
          )}

          {/* Mobile menu */}
          <button className="navbar__hamburger" onClick={() => setMenuOpen(!menuOpen)} id="mobile-menu-btn">
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            className="navbar__search"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <form onSubmit={handleSearch} className="navbar__search-form">
              <FiSearch className="navbar__search-icon" />
              <input
                autoFocus
                type="text"
                placeholder="Search movies, genres, actors..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="navbar__search-input"
                id="search-input"
              />
              <button type="button" onClick={() => setSearchOpen(false)} className="navbar__search-close">
                <FiX />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="navbar__mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            {navLinks.map(link => (
              <Link key={link.path} to={link.path} className="navbar__mobile-link">
                {link.label}
              </Link>
            ))}
            {isAuthenticated ? (
              <>
                <Link to="/profile" className="navbar__mobile-link">My Bookings</Link>
                <button onClick={handleLogout} className="navbar__mobile-link navbar__mobile-link--danger">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login"    className="navbar__mobile-link">Login</Link>
                <Link to="/register" className="navbar__mobile-link">Sign Up</Link>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
