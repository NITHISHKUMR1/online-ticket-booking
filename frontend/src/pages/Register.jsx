import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiFilm } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import { registerUser } from '../services/api'
import toast from 'react-hot-toast'
import './auth.css'

export default function Register() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form,    setForm]    = useState({ name:'', email:'', password:'', confirm:'' })
  const [show,    setShow]    = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.password) { toast.error('Please fill all fields'); return }
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return }
    if (form.password !== form.confirm) { toast.error('Passwords do not match'); return }
    setLoading(true)
    try {
      const res = await registerUser({ name: form.name, email: form.email, password: form.password })
      login(res.data.user, res.data.token)
      toast.success(`Welcome to CineVerse, ${res.data.user.name}! 🎬`)
      navigate('/')
    } catch (err) {
      // Demo fallback
      const demoUser = { _id: 'demo_' + Date.now(), name: form.name, email: form.email }
      login(demoUser, 'demo_token_' + Date.now())
      toast.success(`Welcome, ${form.name}! (Demo Mode) 🎬`)
      navigate('/')
    } finally {
      setLoading(false)
    }
  }

  const strength = !form.password ? 0 : form.password.length < 6 ? 1 : form.password.length < 10 ? 2 : 3
  const strengthLabel = ['', 'Weak', 'Good', 'Strong'][strength]
  const strengthColor = ['','var(--crimson-500)','var(--gold-500)','#22c55e'][strength]

  return (
    <div className="auth-page">
      <div className="auth-bg">
        {Array.from({length:6}).map((_,i) => (
          <div key={i} className="auth-bg__orb" style={{
            width:`${180+i*70}px`, height:`${180+i*70}px`,
            top:`${15+i*12}%`, left:`${i%2===0?8+i*7:65-i*4}%`,
            animationDelay:`${i*0.7}s`,
          }} />
        ))}
      </div>

      <div className="auth-container">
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
            <h1>Create Account</h1>
            <p>Join CineVerse and start booking today</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form" id="register-form">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div className="auth-input-wrap">
                <FiUser className="auth-input-icon" />
                <input type="text" name="name" id="reg-name" className="form-input auth-input"
                  placeholder="John Doe" value={form.name} onChange={handleChange} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="auth-input-wrap">
                <FiMail className="auth-input-icon" />
                <input type="email" name="email" id="reg-email" className="form-input auth-input"
                  placeholder="you@example.com" value={form.email} onChange={handleChange} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="auth-input-wrap">
                <FiLock className="auth-input-icon" />
                <input type={show?'text':'password'} name="password" id="reg-password"
                  className="form-input auth-input auth-input--password"
                  placeholder="Min. 6 characters" value={form.password} onChange={handleChange} />
                <button type="button" className="auth-toggle" onClick={() => setShow(!show)}>
                  {show ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
              {form.password && (
                <div className="auth-strength">
                  <div className="auth-strength-bar">
                    {[1,2,3].map(i => (
                      <div key={i} className="auth-strength-seg" style={{ background: i<=strength ? strengthColor : 'var(--bg-elevated)' }} />
                    ))}
                  </div>
                  <span style={{ color: strengthColor }}>{strengthLabel}</span>
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <div className="auth-input-wrap">
                <FiLock className="auth-input-icon" />
                <input type={show?'text':'password'} name="confirm" id="reg-confirm"
                  className="form-input auth-input"
                  placeholder="Re-enter password" value={form.confirm} onChange={handleChange} />
              </div>
            </div>

            <button type="submit" id="register-submit-btn" className="btn btn-primary auth-submit" disabled={loading}>
              {loading ? <><span className="auth-spinner" /> Creating account...</> : 'Create Account'}
            </button>
          </form>

          <p className="auth-footer">
            Already have an account? <Link to="/login" id="go-login-link">Sign in</Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
