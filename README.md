# Aleksandar Kamenev

Personal portfolio: data and AI engineering, published research, software, and creative code.

**Live site: [alex-kamenev.github.io](https://alex-kamenev.github.io/)**

This repository is both the source and the published site. GitHub Pages serves the root of `main`, so a push to `main` is a release. There is no build step and no runtime dependency.

## What is where

- `index.html`, `styles.css`, `script.js`: the portfolio page.
- `work/`: the case studies (ATLAS, Local developer platform, Frontage) and their shared `case-studies.css`.
- `assets/`, `images/`: pictures and the portrait.
- https://alex-kamenev.github.io/site-scout/ is not in this repository. It is published from [its own](https://github.com/Alex-Kamenev/site-scout), so never add a `site-scout/` folder here.
- `tools/version-assets.mjs`: stamps the stylesheet and script links with a content hash, so browsers never mix a new page with an old cached file.

## Change something

1. Preview with any static server, for example `python -m http.server 8765 --bind 127.0.0.1`, and open http://127.0.0.1:8765.
2. After a change to a `.css` or `.js` file, run `node tools/version-assets.mjs`.
3. Check phone and desktop width, then push.

## Behavior worth keeping

- Content and links work without JavaScript. Filters and motion controls appear only once it runs.
- Animation follows the reduced-motion setting of the visitor's system, and the footer has a pause control.
- Small labels stay at 10px or more on phones and tablets.

## Content and privacy

The site contains only public portfolio content and assets. Project graphics are conceptual artwork, not screenshots of employer systems. Project links credit their original owners and collaborators.
