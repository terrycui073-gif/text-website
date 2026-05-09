# TwistJoy Wholesale Website Prototype

This is a first-version bilingual website prototype for an overseas B2B twist toy wholesale business.

## What Is Included

- Bilingual English / Chinese landing page
- 15 starter product SKUs with category filtering
- Scroll-driven 3D product demo built with Three.js / React Three Fiber
- AI asset upgrade workflow section for poor source images
- AI-style wholesale customer service widget
- Wholesale inquiry form
- Local lead saving API at `data/leads.json`
- Mobile responsive layout

## Run Locally

```bash
npm install --legacy-peer-deps --cache ./.npm-cache
npm run dev
```

Open:

```text
http://localhost:3000
```

## Production Notes

The current lead API writes to a local JSON file for prototype validation. For production, replace it with:

- CMS: Strapi, Sanity, Directus, or Payload
- Database: PostgreSQL / MySQL
- File storage: Cloudflare R2, AWS S3, Aliyun OSS, or Tencent COS
- CDN: Cloudflare or cloud vendor CDN
- AI chat: OpenAI / enterprise chatbot provider / CRM chatbot

## Asset Replacement

Current product visuals and 3D model are placeholders. Replace them with:

- AI-enhanced WebP / AVIF product photos
- Desktop and mobile hero crops
- Compressed `.glb` 3D model files
- Final logo and brand colors

## Verified

- `npm run build` passes
- Desktop and mobile Playwright checks pass
- 3D canvas area is nonblank in screenshot pixel checks
- Mobile has no horizontal overflow
- English / Chinese toggle works
- Chat and lead APIs respond locally
