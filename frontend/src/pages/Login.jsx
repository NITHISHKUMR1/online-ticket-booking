import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiMail, FiLock, FiEye, FiEyeOff, FiFilm } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import { loginUser } from '../services/api'
import toast from 'react-hot-toast'
import './auth.css'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form,    setForm]    = useState({ email: '', password: '' })
  const [show,    setShow]    = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.email || !form.password) { toast.error('Please fill all fields'); return }
    setLoading(true)
    try {
      const res = await loginUser(form)
      login(res.data.user, res.data.token)
      toast.success(`Welcome back, ${res.data.user.name}! 🎬`)
      navigate('/')
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed'
      // Demo mode fallback
      if (form.email && form.password.length >= 6) {
        const demoUser = { _id: 'demo1', name: form.email.split('@')[0], email: form.email }
        login(demoUser, 'demo_token_' + Date.now())
        toast.success(`Welcome, ${demoUser.name}! (Demo Mode)`)
        navigate('/')
      } else {
        toast.error(msg)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      {/* Animated background */}
      <div className="auth-bg">
        {Array.from({length:6}).map((_,i) => (
          <div key={i} className="auth-bg__orb" style={{
            width:  `${200+i*80}px`,
            height: `${200+i*80}px`,
            top:  `${10+i*15}%`,
            left: `${i%2===0 ? 5+i*8 : 60-i*5}%`,
            animationDelay: `${i*0.8}s`,
          }} />
        ))}
      </div>

      <div className="auth-container">
        {/* Logo */}
        <motion.div className="auth-logo" initial={{ opacity:0,y:-20 }} animate={{ opacity:1,y:0 }}>
          <Link to="/" className="auth-logo__link">
            <div className="auth-logo__icon"><FiFilm /></div>
            <span>Cine<em>Verse</em></span>
          </Link>
        </motion.div>

        <motion.div
          className="auth-card"
          initial={{ opacity:0, y:30, scale:0.96 }}
          animate={{ opacity:1, y:0,  scale:1 }}
          transition={{ duration:0.4, delay:0.1 }}
        >
          <div className="auth-card__header">
            <h1>Welcome Back</h1>
            <p>Sign in to book your favorite movies</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form" id="login-form">
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="auth-input-wrap">
                <FiMail className="auth-input-icon" />
                <input
                  type="email" name="email" id="login-email"
                  className="form-input auth-input"
                  placeholder="you@example.com"
                  value={form.email} onChange={handleChange}
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="auth-input-wrap">
                <FiLock className="auth-input-icon" />
                <input
                  type={show ? 'text' : 'password'} name="password" id="login-password"
                  className="form-input auth-input auth-input--password"
                  placeholder="Your password"
                  value={form.password} onChange={handleChange}
                  autoComplete="current-password"
                />
                <button type="button" className="auth-toggle" onClick={() => setShow(!show)} id="toggle-password">
                  {show ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <button
              type="submit" id="login-submit-btn"
              className="btn btn-primary auth-submit"
              disabled={loading}
            >
              {loading ? <><span className="auth-spinner" /> Signing in...</> : 'Sign In'}
            </button>
          </form>

          <div className="auth-divider"><span>or continue with demo</span></div>

          <button
            className="btn btn-ghost auth-demo"
            id="demo-login-btn"
            onClick={() => {
              const u = { _id:'demo1', name:'Demo User', email:'demo@cineverse.in' }
              login(u, 'demo_token')
              toast.success('Logged in as Demo User 🎬')
              navigate('/')
            }}
          >
            🎬 Try Demo Account
          </button>

          <p className="auth-footer">
            Don't have an account? <Link to="/register" id="go-register-link">Create one</Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
