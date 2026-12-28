# Starlocus Robotics website

Next.js 15 · React 19 · TypeScript (strict).

## Run locally
```
npm install
npm run dev        # http://localhost:3000
```

## Production
```
npm run lint && npm run typecheck && npm run build
npm start
```

## Configuration
Copy `.env.example` to `.env.local` and fill it in. The contact form (`/api/contact`) sends email over SMTP;
without `SMTP_*` it responds with a friendly "unavailable" message. Set `NEXT_PUBLIC_SITE_URL` to the live domain.

## Content
All editable content (contact details, nav, products, team, partner logos, protocols) lives in `src/data/site.ts`.
Logos are in `public/logos`, photos in `public/images`.

## Deploy
Works on Vercel as-is (add the env vars in project settings). Elsewhere: `npm run build && npm start` behind HTTPS.
