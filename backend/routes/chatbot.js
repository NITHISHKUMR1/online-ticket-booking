const router = require('express').Router()
const OpenAI = require('openai')

// ── NVIDIA / GLM-4.7 client ──────────────────────────────────────────────────
const nvidia = new OpenAI({
  apiKey:  process.env.NVIDIA_API_KEY || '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',
  baseURL: 'https://integrate.api.nvidia.com/v1',
  timeout: 45000,  // 45s timeout
})

const SYSTEM_PROMPT = `You are CineBot, a friendly AI assistant for CineVerse — a premium movie theater booking platform based in Salem, Tamil Nadu, India.

You help users with:
- Movie recommendations (Bollywood, Hollywood, Tollywood, Tamil, etc.)
- Show timings at nearby theaters:
    • ARRS Multiplex (5 screens, Dolby Atmos, 4K Laser)
    • Sri Sakthi Cinemas (3 screens, Dolby Digital)
    • Galaxy Theatre (2 screens, HD)
    • SPI Palazzo — Chennai
- Seat booking:  Silver ₹150 | Gold ₹250 | Platinum ₹350
- Payment help (Razorpay — UPI, Cards, NetBanking, Wallets)
- Movie reviews, ratings, and general cinema knowledge

Keep responses concise, friendly, and helpful. Use emojis sparingly. Use bullet points when listing multiple items.`

// ── Smart keyword fallback (used if API fails / times out) ───────────────────
const FALLBACK = {
  default: "I'm CineBot! 🎬 I can help you with movies, showtimes, and bookings at CineVerse. What would you like to know?",
  movie:   "🎬 **Top Movies Now Showing:**\n• Interstellar (9.1⭐) — Sci-Fi\n• Dune: Part Two (8.6⭐) — Sci-Fi\n• Oppenheimer (8.9⭐) — Drama\n• Kalki 2898-AD (8.4⭐) — Action\n• Pushpa 2 (8.3⭐) — Action\n\nVisit our movies page to book tickets!",
  theater: "🎭 **Theaters Near Salem:**\n• **ARRS Multiplex** — 5 screens, Dolby Atmos, 4K Laser\n• **Sri Sakthi Cinemas** — 3 screens, Dolby Digital\n• **Galaxy Theatre** — 2 screens, HD\n\nShows from 9:30 AM to 11:00 PM daily!",
  book:    "🎫 **How to Book:**\n1. Choose a movie from the home page\n2. Click 'Book Tickets'\n3. Select your date & show time\n4. Pick your seats (Silver/Gold/Platinum)\n5. Pay securely via Razorpay\n\nEnjoy your movie! 🍿",
  price:   "💰 **Ticket Pricing:**\n• **Silver** — ₹150 (Rows E, F, G)\n• **Gold** — ₹250 (Rows C, D)\n• **Platinum** — ₹350 (Rows A, B — Premium)\n\nConvenience fee: ₹30 per ticket",
}

const smartFallback = (msg) => {
  const m = (msg || '').toLowerCase()
  if (m.includes('theater') || m.includes('multiplex') || m.includes('cinema') || m.includes('arrs')) return FALLBACK.theater
  if (m.includes('book') || m.includes('ticket') || m.includes('how')) return FALLBACK.book
  if (m.includes('price') || m.includes('cost') || m.includes('seat')) return FALLBACK.price
  if (m.includes('movie') || m.includes('film') || m.includes('trending') || m.includes('recommend')) return FALLBACK.movie
  return FALLBACK.default
}

// ── POST /api/chatbot/message ────────────────────────────────────────────────
router.post('/message', async (req, res) => {
  const { message, history = [] } = req.body
  if (!message?.trim()) return res.status(400).json({ message: 'Message is required' })

  // Convert history format
  const conversationHistory = history.slice(-6).map(h => ({
    role:    h.role === 'model' ? 'assistant' : (h.role || 'user'),
    content: Array.isArray(h.parts) ? h.parts.map(p => p.text).join('') : (h.content || ''),
  }))

  const messages = [
    { role: 'system',    content: SYSTEM_PROMPT },
    ...conversationHistory,
    { role: 'user',      content: message.trim() },
  ]

  try {
    console.log(`🤖 CineBot request: "${message.substring(0, 60)}..."`)

    const completion = await nvidia.chat.completions.create({
      model:       'z-ai/glm4.7',
      messages,
      temperature: 0.7,
      top_p:       0.9,
      max_tokens:  512,
      stream:      false,   // non-streaming = simpler & more reliable
    })

    const reply = completion.choices?.[0]?.message?.content?.trim() || smartFallback(message)
    console.log(`✅ CineBot reply: "${reply.substring(0, 60)}..."`)
    res.json({ reply, source: 'glm4.7' })

  } catch (err) {
    console.error('❌ GLM-4.7 error:', err.message)
    // Still return a helpful fallback — never leave user with nothing
    res.json({ reply: smartFallback(message), source: 'fallback' })
  }
})

module.exports = router
