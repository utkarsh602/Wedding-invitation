# ShubhInvite — Complete Multi-Page Indian Wedding Invitation Website (Invitima-Style)

A complete **9-page HTML/CSS/JS website** packaged in a **single flat folder** (zero subdirectories) featuring 50 Indian & modern wedding themes, couple photo upload & framing, live guest invitation webpage, RSVP & Wishes Dashboard, INR payment checkout flow, 3-page A5 PDF generator, HD PNG cover generator, and an in-browser 9:16 video reel exporter.

## Pages Included (`shubhinvite-website/`)
1. `index.html` — Home / Landing Page (Hero + Interactive Palace Gate & Scratch-to-Reveal Phone Preview, Marquee, 3-in-1 Showcase, Featured Themes)
2. `templates.html` — Full 50-Theme Catalogue with live search & 9 category filters
3. `builder.html` — Live Invitation, Couple Photo, 3-Page A5 PDF, HD PNG & 9:16 Video Studio
4. `invitation.html` — Live Interactive Shareable Guest Wedding Webpage (Palace Gate opener, Scratch-to-Reveal Date, Countdown, Love Story, Ceremonies with Google Maps & Calendar links, RSVP Form, Wishes Wall, Ambient Music)
5. `how-it-works.html` — 4-Step Guide & Comparison Table
6. `pricing.html` — INR Pricing Plans (₹299 / ₹999 / ₹4,999) + Checkout Modal (UPI, Card, Netbanking, Coupons `SHUBH50` & `FREE100`)
7. `dashboard.html` — Host RSVP Tracker, CSV Export, Wishes Moderation & Order Receipts
8. `faq.html` — Interactive FAQ Accordion
9. `contact.html` — Support Form, WhatsApp Desk & Legal Policies

## Shared Assets (All in the Same Folder)
- `styles.css` — Shared Royal Ivory, Maroon & Antique Gold design system
- `themes-data.js` — All 50 curated themes + `localStorage` data & Razorpay config hook
- `pdf-engine.js` — Pure-JS 3-Page A5 PDF generator, HD PNG photo renderer & 9:16 WebM Video exporter
- `app.js` — Shared Navbar, Footer, Mobile Drawer & Toast system

## How to Run / Deploy
- **Local Desktop (Recommended):** Unzip and open `index.html` in Chrome/Edge, or run via VS Code **Live Server** (`npx serve .`).
- **Free Live Hosting (Works great on Android & iPhone):** Drag and drop the unzipped `shubhinvite-website` folder onto **Netlify Drop** (`app.netlify.com/drop`), **Vercel**, or push to **GitHub Pages**.
- **Accepting Live INR Payments:** Open `themes-data.js`, set `window.RAZORPAY_CONFIG.enabled = true`, and add your Razorpay `key_id`.
