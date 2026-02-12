# 🚀 PSGMX Forks – Grand Open Source Launch

> **A cinematic, no-scroll desktop experience for the grand unveiling of PSGMX Forks** – the Open Source Community by the Department of Computer Applications, PSG Tech.

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://psgmxforks-launch.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-psgmxforks-181717?style=for-the-badge&logo=github)](https://github.com/psgmxforks)

---

## ✨ What Is This?

This is a **grand reveal landing page** – a single-screen, cinematic launch experience designed to unveil the PSGMX Forks open source community. Think Apple keynote energy meets hackathon adrenaline.

### 🎭 The Experience

1. **Page loads** → Opening animation: black screen, neon line, abstract symbol, taglines
2. **Identity is hidden** → The community name is **nowhere in the DOM** until reveal
3. **User clicks "INITIATE LAUNCH"** → Screen intensifies, particles accelerate
4. **15-second countdown** → Glitch effects, screen shake, rising tension
5. **At zero** → 💥 Explosive reveal of **PSGMX Forks** with confetti and sound

---

## 🎨 Design

| Feature | Detail |
|---------|--------|
| **Theme** | Deep navy / black with electric neon accents (cyan, purple) |
| **Typography** | Space Grotesk, Inter, Orbitron (countdown) |
| **Effects** | Glassmorphism, neon glow, 3D SVG symbol, particles |
| **Animation** | GSAP 3.x timelines, 60fps canvas rendering |
| **Audio** | Web Audio API – ambient drones, bass ticks, ignition burst |
| **Layout** | Fixed 100vh, no scrolling, 1920×1080 optimized |

---

## 🛠 Tech Stack

- **HTML5** – Semantic, accessible structure
- **CSS3** – Custom properties, glassmorphism, keyframe animations
- **Vanilla JavaScript** – Modular, IIFE pattern
- **GSAP 3.12** – Animation orchestration (via CDN)
- **Canvas API** – Particle system with cursor reactivity
- **Web Audio API** – Procedural sound effects

---

## 📁 Project Structure

```
psgmxforks-launch/
├── index.html      # Main page – name hidden from DOM
├── styles.css      # Dark theme, glassmorphism, animations
├── script.js       # GSAP timelines, particles, countdown, audio
└── README.md       # This file
```

---

## 🚀 Getting Started

### Run Locally

```bash
# Clone the repository
git clone https://github.com/psgmxforks/psgmxforks-launch.git
cd psgmxforks-launch

# Serve with any static server
npx serve .

# Open http://localhost:3000
```

### Deploy

This is a static site – deploy to **any** static hosting:

- **Vercel** – Push to GitHub, import in Vercel (zero config)
- **GitHub Pages** – Enable Pages in repo settings
- **Netlify** – Drag and drop the folder

---

## 🎧 Audio

Sound effects auto-activate when **"INITIATE LAUNCH"** is clicked (requires user gesture per browser policy). Use the 🔊 toggle in the bottom-right corner to mute/unmute.

| Sound | When |
|-------|------|
| Ambient drones | After launch click |
| Bass tick | Each countdown beat |
| Rising tension | Throughout countdown |
| Ignition burst | At name reveal (sweep + sub bass + noise) |

---

## 🎯 Features

- [x] No-scroll fixed viewport (100vh)
- [x] Hidden identity – name injected dynamically after countdown
- [x] 15-second countdown with glitch and shake effects
- [x] Canvas particle system with cursor reactivity
- [x] Floating code fragment animations
- [x] Magnetic launch button with ripple effect
- [x] Procedural audio (Web Audio API)
- [x] GSAP-driven opening ceremony
- [x] Confetti + digital spark explosion on reveal
- [x] Light sweep effect on name reveal
- [x] SEO meta tags (OG, Twitter Card)
- [x] Production-ready for Vercel / GitHub Pages

---

## 📸 Experience Flow

```
[Black Screen] → [Neon Line Expands] → [Abstract Symbol Appears]
       ↓
[Taglines Reveal] → ["INITIATE LAUNCH" Button Pulses]
       ↓
[Click Launch] → [Screen Intensifies] → [Countdown Overlay]
       ↓
[15...14...13...] → [Glitch at 7s] → [Shake at 4s] → [0!]
       ↓
[Energy Burst] → [PSGMX Forks Revealed] → [Confetti] → [WE ARE LIVE.]
```

---

## 📄 License

MIT © [PSGMX Forks](https://github.com/psgmxforks) – Department of Computer Applications, PSG Tech

---

<p align="center">
  <strong>Fork the Future. Build Together. Code Without Boundaries.</strong>
</p>
