# Bhupati — Digital Verse Portfolio

A fresh React + Vite portfolio concept with an original comic-book / multiverse-inspired visual system. It uses bold editorial type, halftone textures, red/cyan offset shadows, angular frames, graphic labels and custom cursor effects. It does not use official Spider-Man artwork or logos.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL Vite prints, usually `http://localhost:5173/`.

Build check:

```bash
npm run build
```

## Personal assets

Your supplied portrait is already included at `public/bhupati-profile.webp`.

Add a résumé at `public/resume.pdf` when ready.

## Add content later

The page currently uses deliberate placeholders for your biography, project case files, research, education, experience and achievements. Replace those when the content is finalized. Search in `src/main.jsx` for:
- `This space is reserved for your story`
- `PROJECT TITLE GOES HERE`
- `RESEARCH & EXPLORATION`
- `YOUR ACADEMIC JOURNEY`

Update the contact email in the `mailto:` link near the contact section.

## GitHub Pages

For a repository named `USERNAME.github.io`, keep `base: '/'` in `vite.config.js`.

1. Create the repository `USERNAME.github.io`.
2. Push this project to the `main` branch.
3. In repository Settings → Pages, select **GitHub Actions**.
4. The included workflow builds and deploys the site automatically.

For a regular repository such as `portfolio`, change Vite `base` to `/portfolio/`.

## Notes

The intro is a designed first screen with an Enter button. The main portfolio appears after the visitor enters. The custom cursor is disabled on touch devices, and reduced-motion preferences are respected.


## Added portfolio content
- Six interactive project dossiers, including CHRONOS and Cyber Resilience Toolkit.
- Aegis-ASD research acceptance details and the supplied ICICV-982 acceptance letter in `public/`.
- EDUNEXA TECH, Shadow Fox and AWS–AICTE internship entries; Secretary campus-discipline leadership profile.
- Text-rendered script-style contact signature and animated intro target travel/lock sequence.
