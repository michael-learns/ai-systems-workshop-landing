# AI + Systems Workshop — Landing Page

Landing page for the **AI + Systems Workshop** (March 21, 2026).

Built with Next.js 16 + Tailwind CSS. Deploy-ready for Vercel.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import the repo
3. Hit Deploy — Vercel auto-detects Next.js, no config needed

Or via CLI:
```bash
npm i -g vercel
vercel
```

## Customise

- **Content:** Edit `app/page.tsx` — all copy is in the component
- **Colors:** Tailwind classes in `app/page.tsx` (search for hex codes like `#8b5cf6`)
- **Sign-up form:** Currently a local state demo — wire up to Mailchimp, ConvertKit, Resend, or any email provider
- **Host bios/photos:** Replace the emoji placeholders in the Hosts section with real images

## Stack

- [Next.js 16](https://nextjs.org) with App Router
- [Tailwind CSS](https://tailwindcss.com)
- TypeScript
- Vercel (deployment)
