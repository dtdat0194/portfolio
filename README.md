# Dat Dao — Portfolio

A zero-build static portfolio for GitHub Pages. The page is a short-film color script for Physical AI and robotics, using the CATFISH Vanguard navy and crimson palette across the opening, research, industry, workshop, and credits.

Live site: [https://dtdat0194.github.io/portfolio/](https://dtdat0194.github.io/portfolio/)

## What this is

- Native HTML, modular CSS, and ES modules. No bundler and no runtime libraries.
- Relative asset paths, so the same files work at `/` locally and at `/portfolio/` on GitHub Pages.
- Structured facts in `data/` for links, publications, industry roles, workshop tools, and credits.
- Public-safe copy only. CATFISH Vanguard and Bright Machines stay at a high-level walkthrough.

## Local preview

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000/](http://localhost:8000/). ES modules need HTTP; opening `index.html` as a file will not load the scripts.

## Layout

```
index.html              Page structure and story copy
styles.css              Imports the modular stylesheets
styles/                 Tokens, scenes, components, Luxo-Arm, motion
js/                     Main entry, lightbox, motion modules
data/                   Editable structured records
fonts/                  Self-hosted Archivo, Source Sans 3, IBM Plex Mono
images/figures/         Public research figures
images/logos/           Existing logos
videos/tracegen.mp4     TraceGen hook video
```

## Editing

See [EDITING_GUIDE.md](EDITING_GUIDE.md). Update the matching `data/` file and the visible copy in `index.html` together.

## Deployment

GitHub Pages: deploy from `main`, folder `/ (root)`. Details are in [GITHUB_SETUP.md](GITHUB_SETUP.md).
