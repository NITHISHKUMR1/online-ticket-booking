import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMessageSquare, FiX, FiSend, FiCpu, FiUser } from 'react-icons/fi'
import './chatbot.css'

const WELCOME = {
  role: 'assistant',
  content: "🎬 Hey! I'm **CineBot** — your AI movie companion!\n\nAsk me:\n• 🎥 Movie recommendations\n• 🎭 Show timings & theaters\n• 🎫 Booking help\n• 💰 Ticket prices",
  time: new Date(),
}

// ── Knowledge base ────────────────────────────────────────────────────────────
const KB = {
  movies: [
    { title: 'Interstellar', rating: 9.1, genre: 'Sci-Fi', lang: 'Hollywood' },
    { title: 'Dune: Part Two', rating: 8.6, genre: 'Sci-Fi', lang: 'Hollywood' },
    { title: 'Oppenheimer', rating: 8.9, genre: 'Drama', lang: 'Hollywood' },
    { title: 'Kalki 2898-AD', rating: 8.4, genre: 'Action', lang: 'Tollywood' },
    { title: 'Pushpa 2', rating: 8.3, genre: 'Action', lang: 'Tollywood' },
    { title: 'Animal', rating: 7.8, genre: 'Thriller', lang: 'Bollywood' },
    { title: 'Vettaiyan', rating: 7.5, genre: 'Action', lang: 'Tamil' },
    { title: 'The Dark Knight', rating: 9.0, genre: 'Action', lang: 'Hollywood' },
    { title: 'Avengers: Endgame', rating: 8.4, genre: 'Action', lang: 'Hollywood' },
    { title: 'RRR', rating: 8.0, genre: 'Action', lang: 'Tollywood' },
    { title: 'Inception', rating: 8.8, genre: 'Sci-Fi', lang: 'Hollywood' },
    { title: 'Jailer', rating: 7.6, genre: 'Action', lang: 'Tamil' },
  ],
  theaters: [
    { name: 'ARRS Multiplex', screens: 5, features: 'Dolby Atmos, 4K Laser', city: 'Salem', shows: ['9:30 AM','12:00 PM','3:00 PM','6:30 PM','9:30 PM'] },
    { name: 'Sri Sakthi Cinemas', screens: 3, features: 'Dolby Digital', city: 'Salem', shows: ['10:00 AM','1:00 PM','4:00 PM','7:00 PM','10:00 PM'] },
    { name: 'Galaxy Theatre', screens: 2, features: 'HD', city: 'Salem', shows: ['10:30 AM','2:00 PM','5:30 PM','9:00 PM'] },
    { name: 'SPI Palazzo', screens: 8, features: 'IMAX, Dolby Atmos', city: 'Chennai', shows: ['9:00 AM','12:00 PM','3:00 PM','6:00 PM','9:00 PM'] },
  ],
  prices: { Silver: 150, Gold: 250, Platinum: 350, convenience: 30 },
}

function buildReply(msg) {
  const m = msg.toLowerCase()

  // Greetings
  if (/^(hi|hello|hey|good\s*(morning|evening|afternoon)|namaste)/i.test(m))
    return "Hey there! 👋 Welcome to CineVerse!\n\nI'm CineBot, ready to help you find movies, check showtimes, or guide you through booking. What can I do for you today?"

  // Thanks
  if (/thank|thanks|thx|great|awesome|perfect/i.test(m))
    return "You're welcome! 😊 Happy to help anytime. Enjoy your movie at CineVerse! 🍿"

  // How are you
  if (/how are you|how r u|wassup|what's up/i.test(m))
    return "I'm doing great, thanks for asking! 🤖✨ Ready to help you book an amazing movie experience. What are you looking for today?"

  // Ticket prices
  if (/price|cost|rate|₹|rupee|silver|gold|platinum|cheap|expensive/i.test(m))
    return `💰 **CineVerse Ticket Prices:**\n\n• **Silver** — ₹${KB.prices.Silver} (Rows E, F, G)\n• **Gold** — ₹${KB.prices.Gold} (Rows C, D)\n• **Platinum** — ₹${KB.prices.Platinum} (Rows A, B — Premium)\n\n+ ₹${KB.prices.convenience} convenience fee per ticket\n\n*Platinum seats offer the best view with recliner-style comfort!* 🛋️`

  // Booking process
  if (/how.*book|book.*ticket|steps|process|purchase|buy ticket/i.test(m))
    return "🎫 **How to Book Tickets on CineVerse:**\n\n1️⃣ Browse movies on the home page\n2️⃣ Click **'Book Tickets'** on any movie\n3️⃣ Select your **date & showtime**\n4️⃣ Pick your **seats** (Silver / Gold / Platinum)\n5️⃣ Pay securely via **Razorpay**\n   _(UPI, Cards, NetBanking, Wallets)_\n\nYou'll get a booking confirmation via email! 📧"

  // Payment
  if (/payment|pay|upi|card|razorpay|netbanking|wallet|phonepe|gpay|paytm/i.test(m))
    return "💳 **Payment Options on CineVerse:**\n\n• **UPI** — PhonePe, GPay, Paytm, BHIM\n• **Debit/Credit Cards** — Visa, Mastercard, RuPay\n• **Net Banking** — All major banks\n• **Wallets** — Paytm, Amazon Pay\n\nAll payments are secured via **Razorpay** 🔒\n_Refunds processed within 5-7 business days._"

  // ARRS theater
  if (/arrs/i.test(m))
    return `🎭 **ARRS Multiplex — Salem**\n\n• 5 Premium Screens\n• Dolby Atmos & 4K Laser Projection\n• Fully air-conditioned\n\n**Show Timings:** ${KB.theaters[0].shows.join(' | ')}\n\n_ARRS is our most popular theater with the best sound experience!_ 🔊`

  // Sri Sakthi
  if (/sri sakthi|sakthi cinema/i.test(m))
    return `🎭 **Sri Sakthi Cinemas — Salem**\n\n• 3 Screens\n• Dolby Digital Sound\n• Family-friendly atmosphere\n\n**Show Timings:** ${KB.theaters[1].shows.join(' | ')}`

  // Galaxy
  if (/galaxy/i.test(m))
    return `🎭 **Galaxy Theatre — Salem**\n\n• 2 Screens\n• HD Quality\n• Budget-friendly tickets\n\n**Show Timings:** ${KB.theaters[2].shows.join(' | ')}`

  // SPI / Chennai
  if (/spi|palazzo|chennai/i.test(m))
    return `🎭 **SPI Palazzo — Chennai**\n\n• 8 Premium Screens\n• IMAX & Dolby Atmos\n• Luxury seating\n\n**Show Timings:** ${KB.theaters[3].shows.join(' | ')}\n\n_Chennai's most premium cinema experience!_ ✨`

  // All theaters
  if (/theater|theatre|multiplex|cinema|screen|where.*watch|near/i.test(m))
    return `🎭 **CineVerse Theaters:**\n\n${KB.theaters.map(t => `• **${t.name}** (${t.city}) — ${t.features}`).join('\n')}\n\nAll theaters have comfortable seating, fresh popcorn & more! 🍿\n\nAsk me about a specific theater for timings!`

  // Showtimes / timings
  if (/show|timing|time|schedule|when|slot/i.test(m))
    return `⏰ **Today's Show Timings:**\n\n**ARRS Multiplex:** ${KB.theaters[0].shows.slice(0,4).join(' | ')}\n**Sri Sakthi:** ${KB.theaters[1].shows.slice(0,4).join(' | ')}\n**Galaxy Theatre:** ${KB.theaters[2].shows.join(' | ')}\n\nShows run daily from 9:30 AM to 11:00 PM 🕘`

  // Genre recommendations
  if (/thriller|suspense/i.test(m))
    return `🔪 **Top Thrillers for You:**\n\n• **Oppenheimer** (8.9⭐) — Intense historical drama\n• **The Dark Knight** (9.0⭐) — Best superhero thriller ever\n• **Animal** (7.8⭐) — Gripping Bollywood thriller\n• **Inception** (8.8⭐) — Mind-bending masterpiece\n\nAll available to book at CineVerse! 🎬`

  if (/action/i.test(m))
    return `💥 **Top Action Movies:**\n\n• **Kalki 2898-AD** (8.4⭐) — Epic Tollywood action\n• **Pushpa 2** (8.3⭐) — Mass entertainer\n• **RRR** (8.0⭐) — Spectacular action drama\n• **Avengers: Endgame** (8.4⭐) — Ultimate superhero action\n• **Vettaiyan** (7.5⭐) — Tamil action blockbuster\n\nBook your seats now! 🎫`

  if (/sci.?fi|science fiction|space/i.test(m))
    return `🚀 **Top Sci-Fi Movies:**\n\n• **Interstellar** (9.1⭐) — Mind-blowing space epic\n• **Dune: Part Two** (8.6⭐) — Stunning sci-fi saga\n• **Inception** (8.8⭐) — Dream within a dream\n• **Kalki 2898-AD** (8.4⭐) — Futuristic Indian epic\n\nInterstellar is our #1 rated movie — don't miss it! 🌌`

  if (/drama|emotional|family/i.test(m))
    return `🎭 **Top Drama & Family Movies:**\n\n• **Oppenheimer** (8.9⭐) — Powerful historical drama\n• **RRR** (8.0⭐) — Emotional friendship saga\n• **The Dark Knight** (9.0⭐) — Deep character drama\n\nPerfect for a family movie night! 👨‍👩‍👧‍👦`

  if (/hindi|bollywood/i.test(m))
    return `🎬 **Top Bollywood Movies:**\n\n• **Animal** (7.8⭐) — Intense family thriller\n• **Pushpa 2** (8.3⭐) — Mass action entertainer\n• **Kalki 2898-AD** (8.4⭐) — Epic multi-language blockbuster\n\nAll shows available in Hindi at CineVerse! 🇮🇳`

  if (/tamil|kollywood|vijay|rajini|ajith/i.test(m))
    return `🌟 **Top Tamil Movies:**\n\n• **Vettaiyan** (7.5⭐) — Rajinikanth's power-packed action\n• **Jailer** (7.6⭐) — Superstar's blockbuster\n• **Kalki 2898-AD** (8.4⭐) — Available in Tamil\n\nAll Tamil shows at ARRS Multiplex & Sri Sakthi Cinemas! 🎭`

  // Trending / top movies
  if (/trend|top|best|popular|highest|rated|recommend/i.test(m)) {
    const top = [...KB.movies].sort((a, b) => b.rating - a.rating).slice(0, 5)
    return `🏆 **Top Rated Movies Right Now:**\n\n${top.map((m, i) => `${i + 1}. **${m.title}** (${m.rating}⭐) — ${m.genre}`).join('\n')}\n\nAll available for booking at CineVerse! 🎫`
  }

  // Specific movie lookup
  for (const movie of KB.movies) {
    if (m.includes(movie.title.toLowerCase())) {
      return `🎬 **${movie.title}**\n\n• ⭐ Rating: ${movie.rating}/10\n• 🎭 Genre: ${movie.genre}\n• 🌍 Language: ${movie.lang}\n\nAvailable at all CineVerse theaters!\n\n**Ticket Prices:**\n• Silver ₹${KB.prices.Silver} | Gold ₹${KB.prices.Gold} | Platinum ₹${KB.prices.Platinum}\n\nReady to book? Head to the movie page! 🎫`
    }
  }

  // Cancellation / refund
  if (/cancel|refund|return/i.test(m))
    return "❌ **Cancellation & Refund Policy:**\n\n• Cancel **4+ hours before** showtime → Full refund\n• Cancel **1-4 hours before** → 50% refund\n• Cancel **< 1 hour** → No refund\n\nRefunds are credited within **5-7 business days** to your original payment method 💳"

  // Food / snacks
  if (/food|snack|popcorn|drink|eat|concession/i.test(m))
    return "🍿 **Snacks & Beverages at CineVerse:**\n\n• Popcorn (Regular/Caramel/Cheese)\n• Nachos with salsa\n• Cold drinks & juices\n• Coffee & hot chocolate\n• Combo meals available\n\nPre-order at the counter before your show! 🥤"

  // Contact / support
  if (/contact|support|help|number|email|phone/i.test(m))
    return "📞 **CineVerse Support:**\n\n• 📧 Email: support@cineverse.in\n• 📱 Phone: +91 98765 43210\n• ⏰ Available: 9 AM – 11 PM daily\n• 💬 Or just keep chatting with me!\n\nI'm here to help 24/7! 🤖"

  // Default
  const suggestions = ['movie recommendations', 'theater timings', 'ticket prices', 'how to book']
  const pick = suggestions[Math.floor(Math.random() * suggestions.length)]
  return `I'm not sure I understood that 🤔\n\nI can help you with:\n• 🎬 Movie recommendations\n• 🎭 Theater timings in Salem & Chennai\n• 💰 Ticket prices\n• 🎫 Booking guidance\n\nTry asking about **${pick}**!`
}

export default function ChatBot() {
  const [open,     setOpen]     = useState(false)
  const [messages, setMessages] = useState([WELCOME])
  const [input,    setInput]    = useState('')
  const [loading,  setLoading]  = useState(false)
  const endRef   = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])
  useEffect(() => { if (open) setTimeout(() => inputRef.current?.focus(), 300) }, [open])

  const fmt = (d) => new Date(d).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })

  const send = (override) => {
    const text = (override ?? input).trim()
    if (!text || loading) return
    setInput('')
    const userMsg = { role: 'user', content: text, time: new Date() }
    setMessages(prev => [...prev, userMsg])
    setLoading(true)
    // Simulate typing delay for realism
    setTimeout(() => {
      const reply = buildReply(text)
      setMessages(prev => [...prev, { role: 'assistant', content: reply, time: new Date() }])
      setLoading(false)
    }, 600 + Math.random() * 400)
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() }
  }

  const QUICK = ['Trending movies', 'ARRS Multiplex timings', 'Ticket prices', 'Recommend a thriller']

  return (
    <>
      <motion.button className="chatbot__bubble" onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
        id="chatbot-toggle" aria-label="Open chatbot">
        <AnimatePresence mode="wait">
          {open
            ? <motion.span key="x"    initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}><FiX /></motion.span>
            : <motion.span key="chat" initial={{ rotate:  90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate:-90, opacity: 0 }}><FiMessageSquare /></motion.span>}
        </AnimatePresence>
        {!open && <span className="chatbot__pulse" />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div className="chatbot__panel"
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1,    y: 0  }}
            exit={{    opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}>

            <div className="chatbot__header">
              <div className="chatbot__header-info">
                <div className="chatbot__avatar"><FiCpu /><span className="chatbot__online" /></div>
                <div><h3>CineBot AI</h3><p>Always online • Smart movie assistant</p></div>
              </div>
              <button className="chatbot__close" onClick={() => setOpen(false)} id="chatbot-close"><FiX /></button>
            </div>

            <div className="chatbot__messages">
              {messages.map((msg, i) => (
                <motion.div key={i} className={`chatbot__msg chatbot__msg--${msg.role}`}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
                  {msg.role === 'assistant' && <div className="chatbot__msg-avatar"><FiCpu /></div>}
                  <div className="chatbot__msg-body">
                    <p className="chatbot__msg-text" dangerouslySetInnerHTML={{
                      __html: msg.content
                        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                        .replace(/\n/g, '<br/>')
                    }} />
                    <span className="chatbot__msg-time">{fmt(msg.time)}</span>
                  </div>
                  {msg.role === 'user' && <div className="chatbot__msg-avatar chatbot__msg-avatar--user"><FiUser /></div>}
                </motion.div>
              ))}
              {loading && (
                <div className="chatbot__msg chatbot__msg--assistant">
                  <div className="chatbot__msg-avatar"><FiCpu /></div>
                  <div className="chatbot__typing"><span /><span /><span /></div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {messages.length <= 1 && (
              <div className="chatbot__quick">
                {QUICK.map(q => (
                  <button key={q} className="chatbot__quick-btn"
                    onClick={() => send(q)}
                    id={`quick-${q.replace(/\s+/g, '-').toLowerCase()}`}>{q}</button>
                ))}
              </div>
            )}

            <div className="chatbot__input-area">
              <textarea ref={inputRef} className="chatbot__input"
                placeholder="Ask about movies, showtimes, theaters..."
                value={input} onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey} rows={1} id="chatbot-input" />
              <button className={`chatbot__send ${input.trim() ? 'chatbot__send--active' : ''}`}
                onClick={() => send()} disabled={!input.trim() || loading} id="chatbot-send">
                <FiSend />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
