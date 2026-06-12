# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running the site

No build step. Open any `.html` file directly in a browser, or serve with any static file server:

```
npx serve .
# or
python -m http.server 8080
```

## Architecture

Pure static site — no framework, no bundler, no package manager. Five files total:

| File | Purpose |
|---|---|
| `style.css` | Single shared stylesheet for all pages |
| `index.html` | Overview/landing page |
| `combo.html` | Combo library — champion cards + video modal |
| `skins.html` | Skin shop — static cards with toast notifications |
| `reviews.html` | Community reviews — form + localStorage CRUD |

## Theming system

Light/dark mode is controlled by the `light` class on `<html>`. Each page has an inline script in `<head>` that applies the saved preference before render to avoid flash:

```html
<script>if(localStorage.getItem('2xko_theme')==='light')document.documentElement.classList.add('light');</script>
```

Dark mode variables are in `:root`, light overrides are under `html.light` in `style.css`. The toggle button wires up at the bottom of each page's `<script>` block.

## localStorage keys

| Key | Used by |
|---|---|
| `2xko_theme` | All pages — `'light'` or `'dark'` |
| `2xko_combo_<id>` | `combo.html` — video URL per champion |
| `2xko_reviews` | `reviews.html` — JSON array of review objects |

## Adding a new page

Every page must include:
1. The flash-prevention theme script in `<head>` (see above)
2. The navbar with the `theme-toggle` button after `</ul>` — set `class="active"` on the matching nav link
3. The theme toggle JS block at the bottom of the `<script>` tag (copy from any existing page)

## Champion roster

The `CHARACTERS` array in `combo.html` defines the 10 playable champions for the combo library (Ahri, Darius, Ekko, Illaoi, Jinx, Teemo, Yasuo, Braum, Vi, Akali). `index.html` additionally shows Ambessa and Taliyah as static portrait cards — these are not in the combo array.
