# Ishaque Anas Shaikh — Profile Card

## Local development

1. Install the Vercel CLI: `npm i -g vercel`.
2. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` and `CONTACT_TO_EMAIL`.
3. Run `vercel dev` and open the URL shown (usually `http://localhost:3000`).

The static page can also be opened directly, but `vercel dev` is required to exercise `/api/contact.js` locally.

## Deploy to Vercel

```bash
git init
git add .
git commit -m "Build personal profile card website"
vercel login
vercel --prod
```

In Vercel Project Settings → Environment Variables, add `RESEND_API_KEY` and `CONTACT_TO_EMAIL` for Production (and Preview if needed). Do not commit `.env.local` or the API key. The Resend account must have a verified sending domain for production delivery; update the `from` address in `api/contact.js` to that verified domain.
