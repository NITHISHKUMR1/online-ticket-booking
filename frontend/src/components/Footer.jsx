import './footer.css'
import { Link } from 'react-router-dom'
import { FiFilm, FiMail, FiPhone, FiMapPin, FiInstagram, FiTwitter, FiYoutube } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top container">
        {/* Brand */}
        <div className="footer__brand">
          <div className="footer__logo">
            <div className="footer__logo-icon"><FiFilm /></div>
            <span>Cine<span>Verse</span></span>
          </div>
          <p className="footer__tagline">
            Experience cinema like never before. AI-powered movie discovery, seamless booking, and unforgettable experiences.
          </p>
          <div className="footer__socials">
            <a href="#" className="footer__social" id="footer-instagram" aria-label="Instagram"><FiInstagram /></a>
            <a href="#" className="footer__social" id="footer-twitter" aria-label="Twitter"><FiTwitter /></a>
            <a href="#" className="footer__social" id="footer-youtube" aria-label="YouTube"><FiYoutube /></a>
          </div>
        </div>

        {/* Quick links */}
        <div className="footer__col">
          <h4 className="footer__col-title">Explore</h4>
          <ul className="footer__links">
            <li><Link to="/">Now Showing</Link></li>
            <li><Link to="/?filter=upcoming">Coming Soon</Link></li>
            <li><Link to="/theaters">Theaters</Link></li>
            <li><Link to="/?filter=top">Top Rated</Link></li>
          </ul>
        </div>

        {/* Theaters */}
        <div className="footer__col">
          <h4 className="footer__col-title">Nearby Theaters</h4>
          <ul className="footer__links">
            <li><a href="#">ARRS Multiplex, Salem</a></li>
            <li><a href="#">Sri Sakthi Cinemas, Salem</a></li>
            <li><a href="#">Vasan Cinemas, Trichy</a></li>
            <li><a href="#">SPI Palazzo, Chennai</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer__col">
          <h4 className="footer__col-title">Contact</h4>
          <ul className="footer__contact">
            <li><FiMail /> support@cineverse.in</li>
            <li><FiPhone /> +91 98765 43210</li>
            <li><FiMapPin /> Salem, Tamil Nadu, India</li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom container">
        <p>© {new Date().getFullYear()} CineVerse. All rights reserved.</p>
        <div className="footer__bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Refund Policy</a>
        </div>
      </div>
    </footer>
  )
}
