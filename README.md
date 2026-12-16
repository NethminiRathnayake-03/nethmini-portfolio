# Nethmini Rathnayake — Portfolio

A study room you can explore. Next.js · TypeScript · Tailwind CSS · Framer Motion.

- `/` — the room: cards pinned on the wall. Click one to enlarge it, then **View** or **Back**.
- `/about`, `/skills`, `/projects`, `/projects/[slug]`, `/competitions`, `/competitions/[slug]`, `/contact`

## Where to edit things
- `src/data/content.ts` — projects (videos, screenshots, links), competitions, skills, CV text
- `src/data/wall.ts` — which cards hang where on the wall (`string`, `cx`, `r`)
- `public/videos/` — compressed promo/demo videos + poster frames
- `public/photos/projects/<name>/` — screenshots; add SwiftDrop/JogyLink images here, then list them in `images`

## Run
```
npm install
npm run dev
```
