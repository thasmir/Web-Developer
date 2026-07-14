# Thasmeer — Full-Stack Web Developer Portfolio

A fully responsive, modern, premium-quality personal portfolio website built with **HTML5, CSS3, and Vanilla JavaScript** only. No frameworks, no build step — just open and go.

![Portfolio Preview](assets/og-image.svg)

---

## ✨ Features

- 🌗 **Dark / Light theme** toggle (saved to `localStorage`, no flash on reload)
- 🪟 **Glassmorphism** UI with subtle gradients & soft shadows
- 📱 **Mobile-first responsive** layout (480 → 1400px breakpoints)
- 🎬 **Smooth scrolling** + professional scroll-reveal animations
- ⌨️ **Typing animation** in the hero
- 📊 **Animated skill bars** and **counters** (trigger on scroll)
- 🧩 **Portfolio filtering** by category
- 💬 **Testimonials slider** (auto-play, swipe, dots, keyboard)
- ✉️ **Contact form** with inline validation
- 🎯 **Custom animated cursor** (desktop only, auto-disabled on touch)
- 📈 **Scroll progress bar**, **back-to-top** button, **sticky navbar**
- ⚡ **Loading screen**, **lazy-loaded images**
- ♿ **Accessible**: ARIA labels, keyboard nav, `prefers-reduced-motion` support
- 🔍 **SEO-ready**: meta tags, Open Graph, Twitter cards, JSON-LD structured data

---

## 📁 Folder Structure

```
portfolio/
├── index.html              # All 11 sections, semantic HTML5
├── css/
│   ├── style.css           # Themes, components, sections, animations
│   └── responsive.css      # Mobile-first breakpoints
├── js/
│   └── script.js           # All interactivity (vanilla JS)
├── assets/                 # SVG placeholders (favicon, profile, projects, OG image)
├── images/                 # Drop your real photos/screenshots here
└── README.md
```

---

## 🚀 Getting Started

No installation or build tools required.

### Option 1 — Open directly
Double-click `index.html`. It opens in your default browser.

### Option 2 — Local dev server (recommended)
A local server avoids CORS quirks with `localStorage` and fonts.

```bash
# Python 3
python -m http.server 8000

# or Node
npx serve

# or VS Code: install "Live Server" extension → Right-click index.html → "Open with Live Server"
```
Then visit `http://localhost:8000`.

---

## 🎨 Customization Guide

### 1. Personal info
Edit text directly in `index.html`:
- Name, roles, description → **Hero section**
- Email, phone, location → **About** and **Contact** sections
- Social links → search for `href="https://github.com/thasmeer"` etc.

### 2. Colors & theme
Open `css/style.css` → **Section 1: CSS Variables**.
```css
:root {
  --accent: #00D9FF;        /* primary accent */
  --accent-2: #6C5CE7;      /* secondary accent */
  --bg: #0a0e17;            /* page background */
  /* ...and more tokens */
}
```
Change `--accent` once and the whole site updates.

### 3. Skills
In `index.html`, the **Skills** section has bar elements driven by data attributes:
```html
<div class="skill-bar" data-skill="JavaScript" data-level="90"></div>
```
JS reads `data-skill` and `data-level` to build + animate each bar. No manual markup needed.

### 4. Projects
Each `<article class="project-card" data-category="...">` has:
- `data-category` — `web`, `fullstack`, or `website` (used by the filter)
- Image, title, description, tech tags, Live Demo + GitHub links

Add a new card by copying an existing one and changing the content/category.

### 5. Replace placeholder images
The `assets/*.svg` files are lightweight placeholders. Swap them for real screenshots:
- `profile.svg` → your photo (420×420 recommended)
- `project-*.svg` → project screenshots (16:10 ratio)
- `favicon.svg` → your logo

Put originals in `images/` and update the `src` in `index.html`.

### 6. CV download
Save your CV as `assets/Thasmeer-CV.pdf` — the "Download CV" button already points there.

### 7. Contact form backend
The form currently **simulates** a submit (shows a success message). To make it real, edit the `submit` handler in `js/script.js` (Section 16) and POST to your endpoint, or wire up a service like [Formspree](https://formspree.io):

```js
fetch('https://formspree.io/f/yourID', {
  method: 'POST',
  headers: { 'Accept': 'application/json' },
  body: new FormData(form)
}).then(/* show success */);
```

---

## 🌐 Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge). Uses progressive enhancement — older browsers gracefully skip advanced features like `backdrop-filter` and lazy loading.

---

## ⚡ Performance Notes

- **No frameworks or build step** — zero JS dependencies
- **SVG placeholders** are tiny and scale perfectly
- **Lazy-loaded images** (`loading="lazy"`) keep initial paint fast
- **`requestAnimationFrame`** drives the cursor + counters for 60 FPS
- **`IntersectionObserver`** powers reveals/animations (no scroll-listener jank)
- **`prefers-reduced-motion`** disables animations for users who request it

---

## 📝 License

Free to use and modify for personal portfolios. Attribution appreciated but not required.

---

Built with ❤️ & clean code by **Thasmeer**.
