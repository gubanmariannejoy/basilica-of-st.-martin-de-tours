# Taal, Batangas Cultural Heritage Guide

A multi-page Astro website for the Basilica of St. Martin de Tours, Marcela Agoncillo Museum, Villavicencio House, and the El Pasubat Festival.

## Pages

- `/` — destination overview
- `/landmarks` — heritage landmarks
- `/festivals` — cultural calendar
- `/visit` — visitor information and inquiry form

## Development

```sh
npm install
npm run dev
```

## Contact form email setup

The contact form submits to `/api/contact`, which sends submissions through Resend. Copy
`.env.example` to `.env` and set:

- `RESEND_API_KEY` — your Resend API key
- `CONTACT_TO_EMAIL` — the inbox that receives submissions

The configured Resend test sender only delivers to the email address registered with Resend.
Keep `.env` private; never commit API keys. Add the same variables in your Vercel project's
Environment Variables settings and redeploy. The API key and recipient are declared as
server-only environment secrets in Astro.

## Production

```sh
npm run build
```

`npm run preview` is not supported with the Vercel adapter. Test locally with `npm run dev` and
deploy the server route to Vercel to test live.
