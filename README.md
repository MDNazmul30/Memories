# Amader Golpo — A Little Corner for Two Friends

A modular, GitHub-ready, non-romantic friendship memory web application featuring **Humayun Ahmed** Bangla quotes/poetry, an interactive memory timeline, photo gallery with lightbox, Web Audio API chill lo-fi ambient loop, and a starry twilight finale.

## Project Structure

```text
amader-golpo/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── config.js
│   ├── audio.js
│   ├── gallery.js
│   └── main.js
├── assets/
│   ├── images/
│   ├── music/
│   └── icons/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── .gitignore
└── README.md
```

## Quick Start

1. Open `index.html` using a local static server (e.g., VS Code Live Server or `python -m http.server 8080`).
2. Edit `js/config.js` to customize friend names, memories, Bangla quotes, gallery images, and final note.
3. Optional: Drop an MP3 into `assets/music/` and set `audio.src` in `js/config.js`.

## Push to GitHub & Enable Pages

```bash
git init
git add .
git commit -m "feat: initialize Amader Golpo friendship web app"
git branch -M main
git remote add origin https://github.com/<your-username>/amader-golpo.git
git push -u origin main
```

In GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
