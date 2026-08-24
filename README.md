# Umakanth Jampani — Portfolio

> Full-Stack Developer · Hyderabad, India

My personal portfolio website: dark-mode, single-page, zero dependencies, loads fast everywhere.

🔗 **Live projects:**
| Project | Code | Demo |
|---|---|---|
| Spotify Clone | [GitHub](https://github.com/Uk2317/Spotify) | [spotify-lime-alpha.vercel.app](https://spotify-lime-alpha.vercel.app/) |
| TaskFlow | [GitHub](https://github.com/Uk2317/TaskFlow) | [task-flow-mocha-one-99.vercel.app](https://task-flow-mocha-one-99.vercel.app/) |
| Book Hub | [GitHub](https://github.com/Uk2317/book-hub) | [book-hub-teal.vercel.app](https://book-hub-teal.vercel.app/) |
| NxtWatch | [GitHub](https://github.com/Uk2317/Nxt-Watch) | [nxt-watch-navy.vercel.app](https://nxt-watch-navy.vercel.app/) |

---

## 📁 Project Structure

```
portfolio/
├── index.html                     # Entry point — content & sections
├── assets/
│   ├── css/
│   │   └── style.css              # All styling (design tokens at top)
│   ├── js/
│   │   └── main.js                # Typing effect, scroll reveal, mobile menu
│   └── img/
│       ├── favicon.svg            # Browser tab icon
│       └── og-image.png           # Social share preview (LinkedIn/Twitter)
├── Umakanth_Jampani_Resume.pdf    # Opens from nav & contact buttons
├── site.webmanifest               # PWA metadata
├── robots.txt                     # Search engine rules
├── .gitignore
├── LICENSE                        # MIT
└── README.md
```

## ✨ Features

- ⚡ **Zero dependencies** — pure HTML/CSS/JS, no frameworks, no build step
- 🌑 **Dark mode design** with a single accent color system (CSS variables)
- 📱 **Fully responsive** — hamburger menu + 3 breakpoints
- ⌨️ **Typing animation** in hero + scroll-reveal sections (IntersectionObserver)
- 🔗 **All links verified** — every project has GitHub + live demo
- 📄 **Resume PDF** integrated (nav + hero icon + contact button)
- 🏷️ **SEO & social ready** — meta tags, Open Graph image, favicon, manifest

## 🎨 Customizing

| What | Where |
|---|---|
| Accent / background colors | `assets/css/style.css` → `:root` variables at the top |
| Typing phrases | `assets/js/main.js` → `phrases` array |
| Projects & content | `index.html` → search for `<!-- PROJECT` comments |
| Social share image | Replace `assets/img/og-image.png` (1200×630) |

After deploying, update `og:image` in `index.html` to your full URL
(e.g. `https://your-site.netlify.app/assets/img/og-image.png`).

## 🚀 Run Locally

```bash
# from this folder — then open http://localhost:8000
python3 -m http.server 8000
```

## 📤 Deploy (free)

- **Netlify:** drag this folder onto [app.netlify.com/drop](https://app.netlify.com/drop) → instant live link, then rename the site
- **GitHub Pages:** push to a repo named `Uk2317.github.io` → live at `https://uk2317.github.io`
- **Vercel:** import the repo at [vercel.com](https://vercel.com)

After deploying, update the `og:image` meta tag in `index.html` to your full URL.

## 📬 Contact

- Email: [umakanthjampani734@gmail.com](mailto:umakanthjampani734@gmail.com)
- GitHub: [Uk2317](https://github.com/Uk2317) · LinkedIn: [umakanthj](https://linkedin.com/in/umakanthj)

---

© 2026 Umakanth Jampani · MIT License
