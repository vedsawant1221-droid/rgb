# RGB BUNKER™ (fictional company site)
Static site, no build step. Open index.html, or run `npx serve .` / `python3 -m http.server`.

- css/styles.css, js/main.js: all styling and logic (configurator, GSAP animations, Lenis smooth scroll)
- vendor/: GSAP 3.12.5 + ScrollTrigger, Lenis 1.1.20 (local copies, work offline)
- Fonts (Unbounded, Space Grotesk) load from Google Fonts; fallbacks are set if offline.
- React Bits is NOT used: it needs a React/npm build. Effects here are plain-JS equivalents.
