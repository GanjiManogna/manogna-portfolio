# Ganji Manogna — Portfolio

A responsive personal portfolio built with Next.js App Router, React, TypeScript, Tailwind CSS, and CSS. It includes project case studies, technical skills, education, credentials, Resume links, and light/dark themes.

## Run locally

```bash
npm ci
npm run dev
```

Open the local address printed by Next.js.

## Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Metadata configuration

Set `PORTFOLIO_SITE_URL` to the public origin when using a custom domain. Vercel deployments use Vercel's deployment URL automatically when that variable is not set.

The Resume and approved portfolio images in `public/` are served as public website assets. Do not add environment files, private credential originals, or local review artifacts to the repository.
