# 🌸 Birthday Website — Setup Guide

## Folder Structure

```
birthday-website/
├── index.html
├── style.css
├── script.js
├── README.md
├── images/
│   └── photo1.jpg   ← Your one photo for "A Memory Journey"
└── music/
    └── birthday.mp3
```

## Steps to Personalise

### 1. Add Your Photo
Place one image inside the `images/` folder named `photo1.jpg`.
It appears as a single framed photo at the top of the "A Memory Journey" section.
If the image is missing, a heart placeholder fills in automatically.

### 2. Add Background Music
Place your MP3 inside a `music/` folder as `birthday.mp3`.
Any romantic instrumental works beautifully (Studio Ghibli OSTs are perfect 🎵).

### 3. Set the "Day We Met" Date
In `script.js`, find this line near the countdown section:

```js
const MET_DATE = new Date('2024-08-26T19:30:00');
```

Change it to your actual date and time.

### 4. Customise the Journey Card Titles
In `index.html`, find the `<section id="journey">` block.
Each card has a `<h3>` title and an emoji icon — edit them freely to match your own memories.

---

## Serving the Website

Because of browser security, open via a local server rather than double-clicking the HTML:

**Option A — VS Code Live Server**
Install the "Live Server" extension, right-click `index.html` → Open with Live Server.

**Option B — Python**
```bash
cd birthday-website
python -m http.server 8080
# open http://localhost:8080
```

**Option C — Node**
```bash
npx serve .
```

---

## Features Included

- ✅ Animated loading screen
- ✅ Custom heart cursor + sparkle trail
- ✅ Animated star background (hero)
- ✅ Drifting clouds
- ✅ Interactive music player button
- ✅ 7-chapter memory journey timeline with one shared photo
- ✅ Live countdown from your "day we met"
- ✅ 5 hidden hearts secret hunt → confetti reveal
- ✅ Cinematic dark finale with lanterns & shooting stars
- ✅ Grand Wish modal with fireworks + confetti
- ✅ Floating hearts generator
- ✅ Parallax scrolling
- ✅ Animated gradient background
- ✅ Glassmorphism cards throughout
- ✅ Fully responsive (mobile + desktop)

---

Made with ❤️ — may it make her cry happy tears.
