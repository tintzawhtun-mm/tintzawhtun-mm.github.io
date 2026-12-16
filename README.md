# tintzawhtun-mm.github.io

Portfolio of Tint Zaw Htun, UI/UX designer. Built from the "Portfolio — E2 Signal" page in the Figma file *Grand Portfolio*.

Live at **https://tintzawhtun-mm.github.io**

Plain HTML, CSS and a little JavaScript. No build step: edit a file, commit, and GitHub Pages updates the site in a minute or two.

## Where things are

| What | File |
| --- | --- |
| Colors, spacing, radius, font sizes (the Figma variables and text styles) | `assets/css/tokens.css` |
| All layout and component styles | `assets/css/style.css` |
| Menu bar, "Let's talk" footer, your email / LinkedIn / Behance / CV links, Bangkok clock | `assets/js/site.js` (edit the `SITE` object at the top) |
| Home | `index.html` |
| Work index | `work/index.html` |
| CafePOS Tablet (full case study) | `work/cafepos-tablet.html` |
| Short case studies | `work/cafepos-exe.html`, `web-dashboard.html`, `qr-self-order.html`, `fastfood-cloud.html`, `design-system.html`, `food-court.html` |
| About and contact | `about.html` |
| Playground | `playground.html` |
| One-line drawing (used instead of a photo) | `assets/img/tint-one-line.svg` |
| Line drawings of screens (used instead of real product screens) | `assets/img/sketches/` |

## Filling in placeholders

Anything not written yet shows on the site as **[Placeholder: …]** in grey, so nothing invented goes live. Search the project for `Placeholder` to find them all.

- **Contact links and CV:** fill in `SITE.email`, `SITE.linkedin`, `SITE.social` and `SITE.cv` in `assets/js/site.js`. Put a CV PDF in `assets/` and point `SITE.cv.href` to it (for example `/assets/cv/tint-cv.pdf`).
- **Images:** put pictures in `assets/img/` and replace a placeholder box with `<img src="/assets/img/your-file.jpg" alt="what it shows">`. Product screens are shown as simple line drawings in `assets/img/sketches/`, not real Galaxy Software screens.
- **Change a color everywhere:** edit its value in `assets/css/tokens.css`.

## Preview on your computer

Links start with `/`, so open the site through a small local server rather than double-clicking a file:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.
