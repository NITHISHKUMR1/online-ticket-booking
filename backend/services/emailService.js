const nodemailer = require('nodemailer')

// Create transporter - uses Gmail App Password (not regular password)
const createTransporter = () => {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    return null
  }
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD, // 16-char App Password from Google Account
    },
  })
}

// ─── Booking Confirmation Email ───────────────────────────────────────────────
const sendBookingConfirmation = async (booking) => {
  const transporter = createTransporter()
  if (!transporter) {
    console.log('⚠️  Email skipped: GMAIL_USER / GMAIL_APP_PASSWORD not set in .env')
    return false
  }

  const { userEmail, userName, movie, theater, showTime, date, seats, totalAmount, bookingId } = booking

  const seatList = seats?.join(', ') || 'N/A'
  const formattedDate = date ? new Date(date).toLocaleDateString('en-IN', { weekday:'long', year:'numeric', month:'long', day:'numeric' }) : 'N/A'
  const formattedAmount = `₹${totalAmount?.toLocaleString('en-IN') || '0'}`

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Booking Confirmation - CineVerse</title>
</head>
<body style="margin:0;padding:0;background:#020408;font-family:'Segoe UI',Arial,sans-serif;">
  <div style="max-width:600px;margin:0 auto;background:#0d1520;border-radius:16px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,0.5);">

    <!-- Header -->
    <div style="background:linear-gradient(135deg,#1a1530,#0d1520);padding:40px 32px;text-align:center;border-bottom:1px solid rgba(245,158,11,0.2);">
      <div style="font-size:32px;margin-bottom:8px;">🎬</div>
      <h1 style="margin:0;font-size:28px;font-weight:900;background:linear-gradient(135deg,#f59e0b,#ef4444);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">CineVerse</h1>
      <p style="margin:8px 0 0;color:#8b9ab5;font-size:14px;letter-spacing:2px;text-transform:uppercase;">Booking Confirmed ✅</p>
    </div>

    <!-- Ticket Card -->
    <div style="margin:28px 28px 0;background:linear-gradient(135deg,rgba(245,158,11,0.08),rgba(139,92,246,0.06));border:1px solid rgba(245,158,11,0.2);border-radius:16px;overflow:hidden;">
      <!-- Ticket Top -->
      <div style="padding:24px 28px;border-bottom:2px dashed rgba(245,158,11,0.15);">
        <p style="margin:0 0 4px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:2px;color:#8b9ab5;">Movie</p>
        <h2 style="margin:0 0 16px;font-size:22px;font-weight:900;color:#fff;">${movie?.title || 'N/A'}</h2>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${movie?.genre?.map(g => `<span style="background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.25);color:#f59e0b;padding:3px 12px;border-radius:20px;font-size:12px;font-weight:600;">${g}</span>`).join('') || ''}
        </div>
      </div>

      <!-- Ticket Details Grid -->
      <div style="padding:24px 28px;">
        <table style="width:100%;border-collapse:collapse;">
          <tr>
            <td style="padding:10px 0;width:50%;vertical-align:top;">
              <p style="margin:0 0 4px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#8b9ab5;">Theater</p>
              <p style="margin:0;font-size:14px;font-weight:600;color:#e2e8f0;">${theater?.name || 'N/A'}</p>
              <p style="margin:2px 0 0;font-size:12px;color:#8b9ab5;">${theater?.address || ''}</p>
            </td>
            <td style="padding:10px 0;width:50%;vertical-align:top;">
              <p style="margin:0 0 4px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#8b9ab5;">Show Time</p>
              <p style="margin:0;font-size:14px;font-weight:600;color:#22d3ee;">${showTime || 'N/A'}</p>
              <p style="margin:2px 0 0;font-size:12px;color:#8b9ab5;">${formattedDate}</p>
            </td>
          </tr>
          <tr>
            <td style="padding:10px 0;vertical-align:top;">
              <p style="margin:0 0 4px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#8b9ab5;">Seats</p>
              <p style="margin:0;font-size:14px;font-weight:700;color:#f59e0b;">${seatList}</p>
            </td>
            <td style="padding:10px 0;vertical-align:top;">
              <p style="margin:0 0 4px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#8b9ab5;">Total Paid</p>
              <p style="margin:0;font-size:18px;font-weight:900;color:#10b981;">${formattedAmount}</p>
            </td>
          </tr>
        </table>
      </div>

      <!-- Booking ID Bar -->
      <div style="background:rgba(245,158,11,0.06);border-top:1px solid rgba(245,158,11,0.15);padding:14px 28px;display:flex;align-items:center;justify-content:space-between;">
        <span style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#8b9ab5;">Booking ID</span>
        <span style="font-size:13px;font-weight:700;font-family:monospace;color:#f59e0b;letter-spacing:1px;">${bookingId || 'N/A'}</span>
      </div>
    </div>

    <!-- Greeting -->
    <div style="padding:28px 32px;">
      <p style="color:#c4cdd8;line-height:1.7;font-size:14px;">
        Hello <strong style="color:#f59e0b;">${userName || 'Cinephile'}</strong>! 👋<br><br>
        Your booking is <strong style="color:#10b981;">confirmed</strong>. Please arrive at least <strong>15 minutes</strong> before the show time. Carry a valid ID and this confirmation email.
      </p>

      <!-- Instructions -->
      <div style="margin-top:20px;background:#1a2235;border-radius:12px;padding:18px 20px;">
        <p style="margin:0 0 10px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#8b9ab5;">📋 Important Reminders</p>
        <ul style="margin:0;padding-left:18px;color:#c4cdd8;font-size:13px;line-height:1.9;">
          <li>Show this email or your booking ID at the counter</li>
          <li>Outside food & beverages are not permitted</li>
          <li>Mobile phones must be on silent during the show</li>
          <li>Cancellations allowed up to 2 hours before show time</li>
        </ul>
      </div>
    </div>

    <!-- Footer -->
    <div style="background:#0a0f1a;padding:24px 32px;text-align:center;border-top:1px solid rgba(255,255,255,0.06);">
      <p style="margin:0 0 8px;font-size:13px;color:#8b9ab5;">Enjoy your movie experience! 🍿</p>
      <p style="margin:0;font-size:11px;color:#4a5568;">© 2024 CineVerse · Salem, Tamil Nadu · All rights reserved</p>
    </div>
  </div>
</body>
</html>`

  try {
    await transporter.sendMail({
      from: `"CineVerse 🎬" <${process.env.GMAIL_USER}>`,
      to: userEmail,
      subject: `🎫 Booking Confirmed — ${movie?.title || 'Your Movie'} at ${theater?.name || 'Theater'}`,
      html,
      text: `Booking Confirmed!\nMovie: ${movie?.title}\nTheater: ${theater?.name}\nDate: ${formattedDate}\nTime: ${showTime}\nSeats: ${seatList}\nTotal: ${formattedAmount}\nBooking ID: ${bookingId}`,
    })
    console.log(`✅ Confirmation email sent to ${userEmail}`)
    return true
  } catch (err) {
    console.error('❌ Email send failed:', err.message)
    return false
  }
}

module.exports = { sendBookingConfirmation }
