<div align="center">

<img src="assets/img/mascot.webp" width="96" alt="Sharbatly Club mascot">

# Sharbatly Club — Interactive Redesign

**A concept redesign of an Arabic fresh-produce e-commerce landing page, built around scroll-driven storytelling, 3D and micro-interactions.**

[Live Demo](https://YOUR-USERNAME.github.io/sharbatly-club-redesign/) · [Case Study](#) · [Contact](#-author)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?logo=greensock&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-000000?logo=threedotjs&logoColor=white)
![RTL](https://img.shields.io/badge/Arabic-RTL-1B2A7A)

</div>

---

## Overview

Sharbatly Club sells fresh fruit, vegetables and flowers with same-day delivery in Riyadh. This project reimagines its landing page as a premium, motion-led shopping experience while keeping the original brand identity: the navy, red and green palette, the mascot and the Arabic voice.

> **Disclaimer:** This is an independent, non-commercial concept redesign for portfolio purposes. It is not affiliated with or endorsed by Sharbatly Club. All brand names, logos and trademarks belong to their respective owners.

## Highlights

| Section | What it does |
|---|---|
| **Hero** | The mascot's cap lifts on scroll to reveal the brand, with fruit bursting out, synced frame by frame to the scroll position. |
| **Quality scenes** | A pinned, four-scene "film" driven by ScrollTrigger: the delivery van drives in and parks, the vegetable box opens with produce flying out in layers, the fruit box appears with a working clock, and a phone shows the order flow. |
| **Product shelves** | Store-style carousels where every product swaps from whole to sliced on hover or tap, with a live offers countdown. |
| **3D flowers** | Procedural Three.js flowers you can drag and spin, paired with real product cards that change with each flower. |
| **Cart** | Every add-to-cart action flies the product image into the cart, with a bump animation and a live total. |
| **Footer** | A full-width, structured RTL footer with clear information architecture. |

## Tech Stack

- **Vanilla HTML, CSS and JavaScript**, with no build step.
- **[GSAP](https://gsap.com/) + ScrollTrigger** for scroll-scrubbed timelines and pinned scenes.
- **[Lenis](https://lenis.darkroom.engineering/)** for smooth scrolling.
- **[Motion](https://motion.dev/)** for spring physics on micro-interactions.
- **[Three.js](https://threejs.org/)** for the interactive 3D flowers, including PBR lighting, soft shadows and drag inertia.
- A small in-house **motion system** (`assets/js/motion-system.js`) that provides word reveals, parallax, magnetic buttons, press feedback, tilt and fly-to-cart.

## Project Structure

```
sharbatly-club-redesign/
├── index.html
├── assets/
│   ├── css/style.css
│   ├── js/
│   │   ├── motion-system.js   # reusable animation helpers
│   │   └── main.js            # page logic, scenes, cart, 3D flowers
│   └── img/                   # optimized WebP assets
└── README.md
```

## Design Decisions

- **Brand first:** the colors, mascot, typography (Alexandria and IBM Plex Sans Arabic) and copy are preserved. The motion supports the story and never replaces it.
- **RTL-native:** layouts, carousels and animations are built for Arabic from the ground up.
- **Performance:** images are WebP and lazy-loaded, aspect ratios are reserved so the layout doesn't shift, the 3D scene starts only when it scrolls into view, and animations run on transforms only.
- **Accessibility:** `prefers-reduced-motion` is respected, semantic landmarks and ARIA labels are used throughout, controls are keyboard-reachable, and there is a static fallback when the libraries are unavailable.
- **Responsive:** each scene has dedicated desktop and mobile compositions.

## Run Locally

No installation is needed. Clone the repo and open `index.html`, or serve it locally:

```bash
git clone https://github.com/YOUR-USERNAME/sharbatly-club-redesign.git
cd sharbatly-club-redesign
python3 -m http.server 8000   # then open http://localhost:8000
```

## Author

**Alshaimaa Alamer**, Product Designer

- Portfolio / Behance: [add link](#)
- LinkedIn: [add link](#)


## Live Demo

[Explore the Live Website](https://alshaimaa00.github.io/Alsharbatly-club-redesign/)
