import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiMapPin, FiStar, FiClock, FiWifi, FiMonitor, FiZap } from 'react-icons/fi'
import './theaters.css'

const THEATERS_DATA = [
  {
    _id: 't1', name: 'ARRS Multiplex', city: 'Salem',
    address: 'Saradha College Road, Salem, Tamil Nadu 636016',
    phone: '+91 427 245 6789',
    rating: 4.5, screens: 5, totalSeats: 850,
    amenities: ['Dolby Atmos','4K Laser','Recliner Seats','F&B','Parking','WiFi'],
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3909.987!2d78.1465!3d11.6643!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDM5JzUxLjUiTiA3OMKwMDgnNDcuNCJF!5e0!3m2!1sen!2sin!4v1678000000000',
    image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=600&q=80',
    shows: { morning:['9:30 AM','10:00 AM'], afternoon:['1:00 PM','2:30 PM'], evening:['5:00 PM','6:30 PM'], night:['9:00 PM','10:30 PM'] },
    isPopular: true,
  },
  {
    _id: 't2', name: 'Sri Sakthi Cinemas', city: 'Salem',
    address: 'Omalur Main Road, Junction, Salem 636004',
    phone: '+91 427 222 3456',
    rating: 4.1, screens: 3, totalSeats: 550,
    amenities: ['Dolby Digital','HD Screen','F&B','Parking'],
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3910.2!2d78.157!3d11.654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDM5JzE0LjQiTiA3OMKwMDknMjUuMiJF!5e0!3m2!1sen!2sin!4v1678000000001',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&q=80',
    shows: { morning:['10:30 AM'], afternoon:['2:00 PM','3:30 PM'], evening:['6:00 PM'], night:['9:30 PM'] },
    isPopular: false,
  },
  {
    _id: 't3', name: 'Galaxy Theatre', city: 'Salem',
    address: 'Mettur Road, Ammapet, Salem 636011',
    phone: '+91 427 234 5678',
    rating: 3.9, screens: 2, totalSeats: 400,
    amenities: ['HD Screen','F&B','AC'],
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3910.1!2d78.134!3d11.662!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDM5JzQzLjIiTiA3OMKwMDgnMDIuNCJF!5e0!3m2!1sen!2sin!4v1678000000002',
    image: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=600&q=80',
    shows: { morning:['10:00 AM'], afternoon:['1:30 PM'], evening:['5:30 PM'], night:['9:00 PM'] },
    isPopular: false,
  },
  {
    _id: 't4', name: 'SPI Palazzo', city: 'Chennai',
    address: 'Forum Vijaya Mall, Vadapalani, Chennai 600026',
    phone: '+91 44 4204 5678',
    rating: 4.7, screens: 8, totalSeats: 1200,
    amenities: ['IMAX','4DX','Dolby Atmos','Luxury Recliners','Fine Dining','Valet'],
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.5!2d80.212!3d13.052!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAzJzA3LjIiTiA4MMKwMTInNDMuMiJF!5e0!3m2!1sen!2sin!4v1678000000003',
    image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600&q=80',
    shows: { morning:['9:00 AM','11:00 AM'], afternoon:['12:00 PM','2:30 PM','4:00 PM'], evening:['6:30 PM','7:00 PM'], night:['9:30 PM','11:00 PM'] },
    isPopular: true,
  },
  {
    _id: 't5', name: 'Vasan Cinemas', city: 'Trichy',
    address: 'Salai Road, Tiruchirappalli 620001',
    phone: '+91 431 277 8900',
    rating: 4.0, screens: 4, totalSeats: 700,
    amenities: ['Dolby Digital','3D Screen','F&B','Parking','AC'],
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.2!2d78.693!3d10.797!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDQ3JzQ5LjIiTiA3OMKwNDEnMzMuNiJF!5e0!3m2!1sen!2sin!4v1678000000004',
    image: 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=600&q=80',
    shows: { morning:['10:00 AM'], afternoon:['1:30 PM','3:00 PM'], evening:['6:00 PM','7:30 PM'], night:['10:00 PM'] },
    isPopular: false,
  },
  {
    _id: 't6', name: 'Escape Cinemas', city: 'Chennai',
    address: 'Express Avenue, Royapettah, Chennai 600002',
    phone: '+91 44 4302 1111',
    rating: 4.4, screens: 6, totalSeats: 900,
    amenities: ['Dolby Atmos','4K','Recliners','F&B','Parking','WiFi'],
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.9!2d80.268!3d13.045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAyJzQyLjIiTiA4MMKwMTYnMDQuOCJF!5e0!3m2!1sen!2sin!4v1678000000005',
    image: 'https://images.unsplash.com/photo-1502374285606-6b6e40f8d39c?w=600&q=80',
    shows: { morning:['9:30 AM','11:00 AM'], afternoon:['2:00 PM','4:00 PM'], evening:['6:30 PM'], night:['9:15 PM','11:30 PM'] },
    isPopular: true,
  },
  {
    _id: 't7', name: 'Sree Theatre', city: 'Coimbatore',
    address: 'Oppanakara Street, Coimbatore 641001',
    phone: '+91 422 223 4567',
    rating: 4.0, screens: 3, totalSeats: 600,
    amenities: ['Dolby Digital','AC','F&B','Parking'],
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.5!2d76.9558!3d11.0168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859af2f971cb5%3A0x2fc1c81e183ed282!2sCoimbatore!5e0!3m2!1sen!2sin!4v1678000000006',
    image: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=600&q=80',
    shows: { morning:['9:30 AM'], afternoon:['1:00 PM','3:30 PM'], evening:['6:30 PM'], night:['9:45 PM'] },
    isPopular: false,
  },
  {
    _id: 't8', name: 'Cinepolis', city: 'Coimbatore',
    address: 'Fun Republic Mall, Peelamedu, Coimbatore 641004',
    phone: '+91 422 430 5678',
    rating: 4.5, screens: 5, totalSeats: 900,
    amenities: ['Dolby Atmos','4K','Recliners','F&B','Parking','WiFi'],
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.5!2d76.9558!3d11.0168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859af2f971cb5%3A0x2fc1c81e183ed282!2sCoimbatore!5e0!3m2!1sen!2sin!4v1678000000007',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&q=80',
    shows: { morning:['10:00 AM','11:30 AM'], afternoon:['1:15 PM','3:45 PM'], evening:['6:00 PM','7:45 PM'], night:['10:15 PM'] },
    isPopular: true,
  },
  {
    _id: 't9', name: 'Abirami Mega Mall', city: 'Madurai',
    address: 'North Veli Street, Madurai 625001',
    phone: '+91 452 233 4567',
    rating: 4.1, screens: 4, totalSeats: 750,
    amenities: ['Dolby Digital','3D Screen','F&B','AC','Parking'],
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3921.1!2d78.1198!3d9.9252!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c582b1189633%3A0xd736bb5a9db48ef!2sMadurai!5e0!3m2!1sen!2sin!4v1678000000008',
    image: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=600&q=80',
    shows: { morning:['10:00 AM'], afternoon:['1:30 PM','4:00 PM'], evening:['6:30 PM'], night:['9:30 PM'] },
    isPopular: false,
  },
  {
    _id: 't10', name: 'Sree Karthik Cinemas', city: 'Madurai',
    address: 'Bypass Road, Madurai 625010',
    phone: '+91 452 260 1234',
    rating: 3.8, screens: 2, totalSeats: 380,
    amenities: ['HD Screen','AC','F&B'],
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3921.1!2d78.1198!3d9.9252!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c582b1189633%3A0xd736bb5a9db48ef!2sMadurai!5e0!3m2!1sen!2sin!4v1678000000009',
    image: 'https://images.unsplash.com/photo-1585647347483-22b66260dfff?w=600&q=80',
    shows: { morning:['11:00 AM'], afternoon:['2:30 PM'], evening:['6:00 PM'], night:['9:00 PM'] },
    isPopular: false,
  },
]

const AMENITY_ICONS = { 'WiFi':<FiWifi/>, 'IMAX':<FiMonitor/>, 'Dolby Atmos':<FiZap/>, '4DX':<FiZap/>, '4K Laser':<FiMonitor/> }
const CITIES = ['All', 'Salem', 'Chennai', 'Trichy', 'Coimbatore', 'Madurai']

export default function Theaters() {
  const navigate = useNavigate()
  const [city, setCity] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered = city === 'All' ? THEATERS_DATA : THEATERS_DATA.filter(t => t.city === city)

  return (
    <div className="page theaters">
      <div className="container">
        {/* Header */}
        <motion.div className="theaters__header" initial={{ opacity:0,y:-20 }} animate={{ opacity:1,y:0 }}>
          <div>
            <div className="home__section-label"><FiMapPin /> Find Theaters</div>
            <h1 className="section-title">Theaters Near You</h1>
            <div className="section-divider" />
          </div>
          {/* City filter */}
          <div className="theaters__cities">
            {CITIES.map(c => (
              <button key={c} className={`home__genre-btn ${city===c?'home__genre-btn--active':''}`} onClick={() => setCity(c)} id={`city-${c.toLowerCase()}`}>
                {c}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Grid */}
        <div className="theaters-grid">
          {filtered.map((theater, i) => (
            <motion.div
              key={theater._id}
              className={`theater-card ${selected===theater._id?'theater-card--selected':''}`}
              initial={{ opacity:0, y:30 }}
              animate={{ opacity:1, y:0 }}
              transition={{ delay: i*0.07 }}
              onClick={() => setSelected(selected===theater._id ? null : theater._id)}
              id={`theater-card-${theater._id}`}
            >
              {/* Image */}
              <div className="theater-card__img-wrap">
                <img src={theater.image} alt={theater.name} loading="lazy" />
                <div className="theater-card__img-overlay" />
                {theater.isPopular && <span className="badge badge-gold theater-card__popular">⭐ Popular</span>}
                <div className="theater-card__rating">
                  <FiStar /> {theater.rating}
                </div>
              </div>

              {/* Info */}
              <div className="theater-card__body">
                <div className="theater-card__header">
                  <h3 className="theater-card__name">{theater.name}</h3>
                  <span className="theater-card__city">{theater.city}</span>
                </div>
                <p className="theater-card__addr"><FiMapPin /> {theater.address}</p>
                <div className="theater-card__meta">
                  <span><FiMonitor /> {theater.screens} Screens</span>
                  <span><FiClock /> {theater.totalSeats} Seats</span>
                </div>

                {/* Amenities */}
                <div className="theater-card__amenities">
                  {theater.amenities.slice(0,4).map(a => (
                    <span key={a} className="theater-card__amenity">
                      {AMENITY_ICONS[a] || '•'} {a}
                    </span>
                  ))}
                  {theater.amenities.length > 4 && (
                    <span className="theater-card__amenity">+{theater.amenities.length-4} more</span>
                  )}
                </div>

                {/* Show times preview */}
                <div className="theater-card__shows">
                  {Object.entries(theater.shows).flatMap(([,times]) => times).slice(0,5).map(t => (
                    <button
                      key={t}
                      className="movie-detail__show-btn"
                      onClick={(e) => { e.stopPropagation(); navigate('/') }}
                      id={`theater-show-${theater._id}-${t.replace(/\s+/g,'-')}`}
                    >{t}</button>
                  ))}
                </div>
              </div>

              {/* Expanded map */}
              {selected === theater._id && (
                <motion.div
                  className="theater-card__map"
                  initial={{ height:0, opacity:0 }}
                  animate={{ height:280, opacity:1 }}
                  exit={{ height:0, opacity:0 }}
                  transition={{ duration:0.35 }}
                >
                  <iframe
                    src={theater.mapSrc}
                    title={theater.name}
                    allowFullScreen loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
