# Saiprranav Segar: portfolio

Next.js (App Router), React, TypeScript and Motion. No backend and no tracking.

## Run it

Needs Node.js 20.9 or newer.

    npm install
    npm run dev

Open http://localhost:3000. Use `npm run build` then `npm start` for the production version.

## Change it

- `lib/data.ts`: all text, jobs, projects, skills and certificates. The site and `/resume` both read from it.
- `app/globals.css`: the six colour themes are at the top.
- `components/`: one file per section.

To add a theme, add its colours in `globals.css`, its swatch in `lib/data.ts`, and its id in the script in `app/layout.tsx`.

## Publish it

Vercel builds every push.

- `main` is the live site.
- `preprod` is the test copy. It has its own preview link and never changes the live site.

Push changes to `preprod`, check the preview, then merge `preprod` into `main` to publish.
