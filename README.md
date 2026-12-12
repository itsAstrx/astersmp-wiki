# AsterSMP Wiki

The player wiki for AsterSMP, served by GitHub Pages at https://astersmp.fun.

Plain HTML and CSS. There is no build step: edit a page and push.

| File | Page |
|---|---|
| `index.html` | Home |
| `getting-started.html` | Getting started |
| `economy.html` | Economy & Asters |
| `ranks.html` | Ranks, keys & Aster+ |
| `commands.html` | Commands & features |
| `404.html` | Not found |
| `assets/wiki.css` | Styles (store palette and fonts) |
| `assets/wiki.js` | Phone menu, "On this page" highlight, command filter |
| `assets/icons/` | Pixel icons from the store theme |

When you change `assets/wiki.css` or `assets/wiki.js`, raise the `?v=` number on their links in every page, so browsers fetch the new file instead of a cached one.

The header and footer are repeated in every page. Change them in all five pages, and in `404.html`, which uses root-relative links (`/assets/...`).

## Placeholders

Anything still to be filled in is marked `class="ph"`. It shows on the page as a dashed yellow box headed "To fill in". To find them all:

```
grep -n 'class="ph"' *.html
```

Replace each one with the real text, then remove its `ph` class.
