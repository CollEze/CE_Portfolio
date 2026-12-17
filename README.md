# CE Portfolio — Engineering Student Template

A dependency-free static site (HTML + CSS + JS). No build step, no framework — edit the files and host anywhere. Deployed via GitHub Pages.

## Structure

```
├── index.html   # All page content; every editable spot is marked with [brackets]
├── styles.css   # Colors/spacing live in the :root and [data-theme="dark"] blocks
├── script.js    # Dark-mode toggle, mobile nav, footer year
├── .nojekyll    # Tells GitHub Pages to serve files as-is
└── images/      # Create this folder for project photos (project-1.webp, portrait.webp)
```

## Fill it in

1. **Identity**: search `index.html` for `Your Name`, `your-handle`, and `you@example.com`, and edit the hero eyebrow (`Electrical Engineering · Class of 2026`). Adjust the discipline wording for mechanical, civil, software, etc.
2. **Résumé**: save your résumé as `resume.pdf` next to `index.html` so the hero button works.
3. **Projects**: keep 3–4 strongest cards. Each card uses Problem → My work → Result, plus tags and links. Remove the placeholder comments before publishing.
4. **Experience**: timeline entries work for internships, research, clubs, and education.
5. **Images**: create `images/`, then replace each `<div class="project-media">` emoji block with
   `<img src="images/project-1.webp" alt="Short description of the photo">`. Photos of real hardware beat stock images.

## Preview locally

Open `index.html` in a browser, or run a tiny server so relative paths behave like production:

```powershell
python -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to GitHub Pages

1. Push to `main` — this repo's remote is `CollEze/CE_Portfolio`.
2. In the repo's **Settings → Pages**, set the source to **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. The site will publish at `https://colleze.github.io/CE_Portfolio/`. Update that URL anywhere you reference it (résumé header, LinkedIn).

## Design notes

- Dark mode follows the visitor's system preference until they toggle it; the choice persists in `localStorage`.
- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`) and a skip link keep the page navigable by keyboard and screen readers.
- Colors, radii, and fonts are CSS variables at the top of `styles.css` — change the site's look by editing two blocks.
