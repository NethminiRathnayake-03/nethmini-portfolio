# Nethmini Rathnayake — Portfolio

A study room you can explore. Next.js · TypeScript · Tailwind CSS · Framer Motion.

- `/` — the room: cards pinned on the wall. Click one to enlarge it, then **View** or **Back**.
- The room is a real 3D scene (three.js, react-three-fiber) in `src/components/room3d/`
- Drag the floor lamp's dimmer up/down to change the light; click the record player to play calm music
- `/home` is one long scrolling page with a menu that highlights the section you're in
- `/about`, `/skills`, `/projects`, `/projects/[slug]`, `/competitions`, `/competitions/[slug]`, `/industry`, `/industry/[slug]`, `/experience`, `/contact`

## Where to edit things
- `src/data/content.ts` — projects (videos, screenshots, links), competitions, skills, CV text
- `src/data/wall.ts` — which cards hang where on the wall (rows, positions)
- `src/lib/calmPlayer.ts` — the generated record-player music
- `public/photos/industry/<company>/` — industry visit photos
- `public/videos/` — compressed promo/demo videos + poster frames
- `public/photos/projects/<name>/` — screenshots; add SwiftDrop/JogyLink images here, then list them in `images`

## Run
```
npm install
npm run dev
```

## Certificates
Add a scan to `public/certs/` and set its `file` in `certificates` (src/data/content.ts). Without a file the site shows "Not uploaded yet".
