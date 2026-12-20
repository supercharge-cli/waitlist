# Ryzo Bot waitlist

Run as a Next.js server with Node 24. Use npm ci, npm run build, then npm start. For development use npm run dev. The standalone out/page.html is a UI preview only. Its form needs the server's same-origin POST /api/waitlist.

## Configuration

Set these server-side variables in .env.local or the host's secret settings. Never commit values.

- MONGODB_URI and optionally MONGODB_DB (defaults to vectrabot_waitlist). Use a restricted database user with permission to create indexes.
- EMAIL_SMTP_HOST, EMAIL_SMTP_PORT (465 for implicit TLS or 587 for STARTTLS), EMAIL_SMTP_TLS (true for implicit TLS, false for STARTTLS).
- EMAIL_USERNAME, EMAIL_PASSWORD and EMAIL_FROM (verified bare sender address).

The form sends email and website (honeypot) as URL-encoded fields. Valid signups are stored in the waitlist collection with email, createdAt, attempts and status. The normalized address hash is the unique document ID. A sent status means SMTP accepted the message. It does not verify inbox ownership. Repeated signups do not resend after success.

Use MongoDB Compass with authorized access to view or export the waitlist collection. There is no public read endpoint. Requests are limited to 10 per IP per 10-minute bucket. Behind a shared reverse proxy outside Vercel, configure trusted client IP handling before launch.

## Delivery retries

Schedule npm run retry every five minutes on a worker with the same secrets. Until scheduled, run it manually. It processes up to 50 due pending confirmations per invocation, stopping after six automated attempts per address. Monitor pending entries and check SMTP settings on failures. A crash between SMTP acceptance and database acknowledgement can cause a duplicate.

## Local integration test

Run npm run build, install Playwright Chromium, start an isolated local MongoDB on port 27881, then run node scripts/test-mail.mjs. The test uses a randomly named temporary database, loopback SMTP and a local Next server. It does not send external mail.

## Launch film

The player loads the hosted master on request and uses public/ryzo.mp4 as a smaller fallback. Run npm run build first to prepare the self-contained artwork and fonts used by the renderer. Run python film/score.py with NumPy, then node film/render.mjs with Playwright Chromium and FFmpeg installed. CHROME_BIN can select a local Chromium executable. The master is film/Ryzo-Fast.mp4. To refresh the smaller site copy run:

    ffmpeg -y -i film/Ryzo-Fast.mp4 -vf scale=1280:720 -preset veryfast -crf 20 -c:a copy -movflags +faststart public/ryzo.mp4
