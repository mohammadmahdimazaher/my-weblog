# MMD. — Personal Digital Space

A Persian-first, bilingual (Persian / English) personal website built with plain HTML, CSS, and JavaScript.

## Features

- Responsive single-page layout with Persian RTL and English LTR support
- Dark and light themes, saved locally in the visitor's browser
- Intro animation, mobile navigation, reveal effects, and interactive article previews
- Three portfolio video slots
- Contact form that prepares an email in the visitor's default mail application

## Run locally

Open `index.html` with VS Code Live Server.

## Project structure

```text
.
├── index.html
├── style.css
├── script.js
└── assets/
    ├── images/
    │   └── mmdprofile.jpg
    └── videos/
        ├── project-01.mp4
        ├── project-02.mp4
        └── project-03.mp4
```

Add your own video files using the exact names above. If a video is missing or cannot load, its portfolio card displays a fallback message instead of a broken player.

## Deployment

This is a static website. Publish the repository root with a static hosting provider such as Cloudflare Pages or GitHub Pages; no build command or server-side runtime is required.

## Notes

- The contact form uses a `mailto:` link. It does not send messages through a backend.
- Theme and language preferences are stored in the visitor's browser using local storage.
- Replace the starter article and journey copy with your own final content before public launch.
