# Anam Majid — Premium 3D Portfolio

Vite + Three.js + GSAP. Plain JavaScript, no backend. Deploys on Vercel as a static site.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # test the production build
```

## Structure
```
index.html                  page shell, SEO meta, nav, section markup
src/main.js                 router, nav, intro flow, rendering
src/intro.js                Three.js 3D ID card (unfold + rotate), GSAP timeline
src/hero3d.js               hero particles + chip (lazy loaded)
src/projects.js             projects slider, 3D tilt, detail dialog
src/data/profile.js         about, skills, experience, education, certs, socials, CV path
src/data/projects.json      ALL project data (add a project = add an entry)
src/assets/projects/<slug>/ project screenshots (auto-detected)
public/videos/              the 3 videos + posters
public/images/              portrait
public/projects/sanitarypro/index.html   ORIGINAL SanitaryPro file (unchanged)
```

## Videos (public/videos/)
- `motherboard.mp4`: hero background (your "Circuits activating on computer" video)
- `computer-hardware.mp4`: About section
- `coding-software.mp4`: Skills "Web & Software Development" band and the Projects page header
To replace one: overwrite the file with the same name (MP4, H.264, no audio, 1280x720 recommended) and
replace the matching `-poster.jpg` (first frame). ffmpeg example:
`ffmpeg -i new.mp4 -an -vf scale=1280:-2 -c:v libx264 -crf 29 -movflags +faststart public/videos/motherboard.mp4`

## Add a new project
1. Add an object to `src/data/projects.json` (copy an existing one). Fields: title, slug, category,
   shortDescription, description, features[], techStack[], liveUrl, githubUrl, demoUrl, status,
   noLiveLabel, featured, order.
2. Put screenshots in `src/assets/projects/<slug>/`:
   `desktop.webp` (or png/jpg), `mobile.webp`, optional `thumbnail.webp`, `gallery-1.webp`, `gallery-2.webp` ...
3. Done. The card, desktop+mobile mockup, slider and detail view are generated automatically.
Rules: set `liveUrl` to null if there is no live site (the card then shows `noLiveLabel` or "Coming Soon").
Never invent URLs or features.

## Change screenshots
Replace the files in `src/assets/projects/<slug>/` keeping the same names.
**The 3 live projects (Anam AI Studio, ResQAI Pakistan, MZG Connect) still need `desktop` and `mobile`
screenshots.** Until you add them, a neutral placeholder frame is shown. SanitaryPro already has real ones.

## Social links
Edit `socials` in `src/data/profile.js`.

## Profile picture
Replace `public/images/anam-portrait.jpg` (square, 900x900) and `public/images/anam-portrait-sm.jpg` (360x360).
The 3D card and hero both use these.

## CV
1. Copy your real PDF to `public/cv/Anam-Majid-CV.pdf`.
2. In `src/data/profile.js` set `cv: { file: '/cv/Anam-Majid-CV.pdf', ... }`.
Until then the CV buttons read "CV Coming Soon" (no placeholder PDF is created).

## SanitaryPro demo
The original file is still kept at `/projects/sanitarypro/index.html` (unchanged). The portfolio now links to the live GitHub Pages deployment: https://anammajid88-png.github.io/Sanitory-stock-Dashboard/ . To show the bundled copy as an extra "View Demo" button, set `demoUrl` to that path in projects.json.

## GitHub
```bash
git init && git add . && git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo>.git
git push -u origin main
```

## Deploy on Vercel
1. vercel.com -> Add New -> Project -> import the GitHub repo.
2. Framework preset: Vite. Build command `npm run build`. Output directory `dist`.
3. Deploy. Every `git push` redeploys.

## Notes
- Hyperframe: not available in this environment and not part of the project, so it is NOT integrated.
  GSAP + CSS handle all motion instead.
- Intro: "Skip intro" button, Esc key, and it auto-skips on repeat visits in the same browser session
  (add `?intro` to the URL to replay).
- Reduced motion: respected (no card animation, videos show their poster frame).
- No contact form: there is no backend. Contact uses Email / WhatsApp / social links.
- Google Analytics / Search Console: add your tags in `index.html` `<head>` when you have them for this domain.
