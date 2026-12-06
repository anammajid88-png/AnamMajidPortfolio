# Anam Majid Portfolio (flat edition)

All files live in ONE folder, next to index.html (no sub-folders), so GitHub web upload cannot break the structure.

## Deploy
1. Upload every file in this folder to the root of your GitHub repo (select all, drag in, Commit).
2. Vercel: import the repo. Framework: Vite. Build: `npm run build`. Output: `dist`.

## Local
npm install && npm run dev

## Edit content
- profile.js    about, skills, experience, education, certifications, social links, CV path
- projects.json all projects (add a new object to add a project)

## Project screenshots
Preferred: ONE image per project showing laptop + phone, named `<slug>-showcase.webp` (this is what the cards use now).
Optional: `<slug>-desktop.webp`, `<slug>-mobile.webp`, `<slug>-gallery-1.webp`, ... (used when there is no showcase image).
`<slug>-gallery-1.webp`, ...  Slugs: anam-ai-studio, resqai-pakistan, mzg-connect, sanitarypro.
Example: resqai-pakistan-desktop.webp  and  resqai-pakistan-mobile.webp   (png/jpg also work)
STILL NEEDED: desktop + mobile screenshots for anam-ai-studio, resqai-pakistan, mzg-connect.

## CV
Upload your PDF (e.g. Anam-Majid-CV.pdf) to the repo root, then in profile.js set cv.file to '/Anam-Majid-CV.pdf'.

## Videos / photo
Replace motherboard.mp4, computer-hardware.mp4, coding-software.mp4 (+ their -poster.jpg) or anam-portrait.jpg
with files of the SAME NAME.

SanitaryPro.html is the original, unchanged SanitaryPro file (kept for reference; the portfolio links to the live GitHub Pages version).
