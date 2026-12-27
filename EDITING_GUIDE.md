# Editing Guide

This site is a zero-build static page. Edit files, refresh the browser, and push to `main` to publish.

## File structure

```
index.html                 Visible tabs, figures, and links
styles.css                 Stylesheet entry
styles/*.css               Color tokens, tabs, components, robot arm
js/main.js                 Boots interactions
js/tabs.js                 Hash-routed Home / Research / Publications / News
js/lightbox.js             Figure lightbox and BibTeX copy
js/motion/                 6-DoF arm, motes, springs, live BM and CATFISH scenes
data/config.js             Name, verified links, tab ids
data/research.js           Thesis, TraceGen, Sequential-EQA, figures, BibTeX
data/industry.js           CATFISH Vanguard, Bright Machines, RAPID
data/news.js               Chronological news
data/credits.js            Education and Scholar line
images/dat-dao-robot.png   Home portrait
images/figures/            Public paper and project figures
images/logos/              Logos, including Bright Machines light lockup and CATFISH Vanguard SVGs
videos/tracegen.mp4        TraceGen video
fonts/                     Self-hosted type
```

## How to edit content

1. Change the structured record in the matching `data/` file.
2. Change the same fact in `index.html` so the page, lightbox, and BibTeX stay aligned.
3. Keep CATFISH Vanguard styled exactly that way, and keep industry copy surface-level.
4. Do not add `#` placeholder links. If a URL is unknown, omit the button.
5. Use only verified metrics, dates, advisors, and venues.

### Tabs

Primary navigation uses `#home`, `#research`, `#publications`, and `#news`. Research cards on Home can deep-link to `#research-tracegen`, `#research-seqeqa`, `#research-rapid`, `#research-systems`, `#research-bright-machines`, and `#research-catfish`. Use `images/logos/brightmachines-light.svg` on light lockup slots and `images/logos/brightmachines-mark.png` on square icon slots.

### Links (`data/config.js`)

Verified public links:

- GitHub: `https://github.com/dtdat0194`
- LinkedIn: `https://www.linkedin.com/in/dtdat0194/`
- Email: `mailto:dtdat@umd.edu`
- CV: the Google Drive link already on the site
- TraceGen: `https://tracegen.github.io/`
- Sequential-EQA: `https://sequential-eqa.github.io/`
- Sequential-EQA arXiv: `https://arxiv.org/abs/2607.21571`

### Figures

Put new public-safe stills in `images/figures/`. Add them to the matching `figures` array in `data/research.js` and to the gallery buttons in `index.html`. Keep `width`, `height`, `alt`, and `caption`.

### Video

`videos/tracegen.mp4` is the TraceGen card video. Keep a poster image and a caption. Do not autoplay on mobile.

## Local preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Privacy

Do not add confidential employer source code, proprietary internals, compensation, or immigration details.
