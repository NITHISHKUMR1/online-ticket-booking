# 🎬 CineVerse — AI-Powered Movie Theater Booking Platform

> A full-stack cinematic booking platform with AI features, real-time seat selection, and Razorpay payment integration.

![Tech Stack](https://img.shields.io/badge/React-18-blue) ![Vite](https://img.shields.io/badge/Vite-5-purple) ![Node.js](https://img.shields.io/badge/Node.js-20-green) ![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-brightgreen)

---

## ✨ Features

| Feature | Status |
|---------|--------|
| 🎭 Hero Slider with trending movies | ✅ |
| 🎬 Movie Detail with cast, rating, trailer | ✅ |
| ✨ AI-generated reviews (Gemini) | ✅ |
| 🤖 AI Chatbot (CineBot) | ✅ |
| 📺 YouTube Trailer embed | ✅ |
| 🗺️ Google Maps theater location | ✅ |
| 🎭 Nearby theaters (ARRS Multiplex, Salem) | ✅ |
| 💺 Interactive seat booking | ✅ |
| 💰 Dynamic pricing (Silver/Gold/Platinum) | ✅ |
| 💳 Razorpay payment integration | ✅ |
| 🎫 Booking confirmation with QR code | ✅ |
| 🔐 JWT Authentication | ✅ |
| 📱 Responsive cinematic dark UI | ✅ |

---

## 📁 Project Structure

```
├── frontend/          # React + Vite
│   ├── src/
│   │   ├── components/    # Navbar, HeroSlider, MovieCard, SeatMap, ChatBot, Footer
│   │   ├── pages/         # Home, MovieDetail, Theaters, SeatBooking, Checkout, Confirmation, Login, Register, Profile
│   │   ├── context/       # AuthContext, BookingContext
│   │   └── services/      # api.js (Axios)
│   └── vite.config.js
│
└── backend/           # Node.js + Express
    ├── models/            # User, Movie, Theater, Show, Booking
    ├── routes/            # auth, movies, theaters, bookings, payment, chatbot
    ├── middleware/        # auth.js, errorHandler.js
    ├── config/            # db.js
    ├── seed/              # seedData.js
    └── server.js
```

---

## 🚀 Quick Start

### 1. Frontend

```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

### 2. Backend

```bash
cd backend
npm install
# Edit .env with your credentials (see .env.example)
npm run dev
# → http://localhost:5000
```

### 3. Seed Database (optional)

```bash
cd backend
npm run seed
```

---

## ⚙️ Environment Variables

### Backend `.env`

```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<pass>@cluster0.mongodb.net/cineverse
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=7d
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxx
GEMINI_API_KEY=AIzaSy...
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### Frontend `.env`

```env
VITE_API_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxx
```

---

## 🎨 Color Palette

| Token | Color | Use |
|-------|-------|-----|
| `--gold-500` | `#f59e0b` | Primary accent, CTAs |
| `--crimson-500` | `#ef4444` | Secondary, alerts |
| `--violet-500` | `#8b5cf6` | AI/chatbot accents |
| `--cyan-400` | `#22d3ee` | Show times, info |
| `--bg-void` | `#020408` | Deep background |
| `--bg-card` | `#1a2235` | Cards, panels |

---

## 💳 Seat Pricing

| Tier | Rows | Price |
|------|------|-------|
| 🥈 Silver | E, F, G | ₹150 |
| 🥇 Gold | C, D | ₹250 |
| 💎 Platinum | A, B | ₹350 |

Convenience fee: **₹30 per ticket**

---

## 🤖 AI Features

### Chatbot (CineBot)
- Powered by **Google Gemini 1.5 Flash**
- Smart keyword fallback when API key is missing
- Context-aware cinema queries

### AI Reviews
- Auto-generated movie reviews via Gemini API
- Stored in MongoDB for caching

---

## 🎭 Nearby Theaters

- **ARRS Multiplex** — Saradha College Rd, Salem (Dolby Atmos, 5 screens)
- **Sri Sakthi Cinemas** — Junction, Salem (3 screens)
- **Galaxy Theatre** — Mettur Road, Salem (2 screens)
- **SPI Palazzo** — Chennai (IMAX, 4DX, 8 screens)
- **Vasan Cinemas** — Trichy (4 screens)

---

## 🔒 Demo Mode

No MongoDB or Razorpay keys? No problem!

- Backend runs with **fallback demo data**
- Login with any email + 6+ character password
- Payment uses **demo flow** (no real charges)
- Chatbot uses **smart keyword responses**

---

## 📡 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | — | Register |
| POST | `/api/auth/login` | — | Login |
| GET | `/api/auth/profile` | ✅ | Profile |
| GET | `/api/movies` | — | All movies |
| GET | `/api/movies/trending` | — | Trending |
| GET | `/api/movies/:id` | — | Movie detail |
| GET | `/api/theaters` | — | All theaters |
| GET | `/api/theaters/:id/shows` | — | Shows |
| POST | `/api/bookings` | ✅ | Create booking |
| GET | `/api/bookings/my` | ✅ | My bookings |
| POST | `/api/payment/create-order` | ✅ | Razorpay order |
| POST | `/api/payment/verify` | ✅ | Verify payment |
| POST | `/api/chatbot/message` | — | Chat with AI |

---

## 🛠️ Built With

**Frontend:** React 18, Vite 5, Framer Motion, React Router DOM, Axios, React Icons, React Hot Toast

**Backend:** Node.js, Express.js, MongoDB + Mongoose, JWT, Bcrypt, Razorpay SDK, Google Generative AI

**Design:** Custom CSS design system, Playfair Display + Outfit fonts, Cinematic dark theme

---

*Made with ❤️ for Salem cinema lovers 🎬*
