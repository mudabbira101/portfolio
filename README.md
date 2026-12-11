# Mudabbir Ali — MERN Portfolio

A responsive portfolio built with MongoDB, Express, React, and Node.js. The dark graphite and lime workshop aesthetic was designed for Mudabbir and takes only broad inspiration from the supplied portfolio reference; it does not reuse its artwork or implementation.

Live site: [mudabbir-ali.vercel.app](https://mudabbir-ali.vercel.app/).

## Requirements

- Node.js 18 or newer
- A Gmail App Password to enable direct contact-form email delivery

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env`. For direct email delivery, set `GMAIL_USER`, `GMAIL_APP_PASSWORD`, and `CONTACT_EMAIL`. `MONGODB_URI` is optional and only archives messages.
3. Run `npm run dev`.
4. Open the Vite URL shown in the terminal (usually `http://localhost:5173`).

The Express API serves the live public GitHub profile, repositories, and recent activity for `GITHUB_USERNAME`. GitHub data is cached for five minutes. With Gmail configured, the contact form sends submissions directly to `CONTACT_EMAIL`, with the visitor's address set as the reply-to address. MongoDB is optional and only archives a copy of delivered messages. If Gmail is not configured, the form offers a prepared Gmail draft rather than showing a false sent status.

To create a Gmail App Password, enable 2-Step Verification on the sending Google account, then create an App Password in the Google Account security settings. Put the generated password in `GMAIL_APP_PASSWORD`; do not use or commit your normal Gmail password. Keep `.env` private.

## Enable contact email on Vercel

The contact API already sends mail through Gmail when its server-side environment variables are set. To enable it in production:

1. On the Gmail account used to send portfolio messages, enable 2-Step Verification and create an App Password.
2. In Vercel, open the `mudabbir-ali-portfolio` project and go to **Settings → Environment Variables**. Add `GMAIL_USER`, `GMAIL_APP_PASSWORD`, and `CONTACT_EMAIL` for the **Production** environment. Set `GMAIL_USER` to the sending Gmail address and `CONTACT_EMAIL` to the inbox that should receive messages.
3. Keep `GMAIL_APP_PASSWORD` in Vercel's encrypted environment-variable settings only. Do not add a `VITE_` prefix, paste it into chat, or commit it to the repository.
4. Redeploy the production deployment so the serverless function receives the new variables, then send a test message through the form.

Until these variables are configured, the form intentionally offers a Gmail draft instead of claiming the message was sent. MongoDB is optional and is only used to archive a copy.

The portfolio uses the details and project summaries from the supplied CV. Its CV preview opens at page width, with direct open and download links to the original `public/Mudabbir_Ali_CV.pdf` and a link to Mudabbir's LinkedIn. Replace the PDF with an updated copy to publish a new CV.

For production, run `npm run build`, set `NODE_ENV=production`, `GMAIL_USER`, and `GMAIL_APP_PASSWORD` (plus optional `CONTACT_EMAIL` and `MONGODB_URI`), then start the server with `npm start`.
