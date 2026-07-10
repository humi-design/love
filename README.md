# 13 Reasons Why I Love You ❤️

A premium animated romantic website perfect for anniversaries, Valentine's Day, or any special occasion to express your love.

## Features

✨ **Landing Page**
- Full-screen hero with animated aurora background
- Glowing "Open My Heart" button
- Floating hearts and particles

📖 **Story Cards**
- 13 unique reasons why you love someone
- Each card has a unique entrance animation
- Glassmorphism design with soft shadows
- Navigation: Next/Previous buttons, keyboard arrows, swipe support

💌 **Confession Letter**
- Dramatic transition from cards
- Handwritten-style letter animation
- Beautiful typography

🎉 **Final Declaration**
- "I LOVE YOU" with beating heart
- Fireworks and confetti celebration
- Rose petals falling
- Replay button

🎵 **Extra Features**
- Background music support (add your own music)
- Mouse trail hearts
- Cursor glow effect
- Sparkle animations
- Progress indicator
- Mobile responsive
- Accessibility support (reduced motion, keyboard navigation)

## How to Use

### 1. Add Your Music

Place your romantic music file in the `assets/` folder and name it `music.mp3`:

```
assets/
├── music.mp3    ← Add your music file here
├── hearts.svg
├── rose.svg
└── petals.svg
```

**Supported formats:** MP3, WAV, OGG

### 2. Customize the Reasons

Edit the `index.html` file to change the 13 reasons. Find each card with `data-card="X"` and update the `<h2 class="card-title">` content.

### 3. Customize the Letter

In `index.html`, find the `letter-content` div and update the text within `<p class="letter-line">` tags.

### 4. Change Colors

All colors are defined as CSS variables in `style.css`:

```css
:root {
    --deep-red: #B3002D;
    --rose-pink: #FF4F81;
    --soft-pink: #FFD6E7;
    --white: #FFFFFF;
    --gold: #FFD700;
}
```

### 5. Host the Website

Upload all files to any web server or hosting service:
- GitHub Pages
- Netlify
- Vercel
- Any standard web hosting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility

- Respects `prefers-reduced-motion` setting
- Full keyboard navigation
- ARIA labels on interactive elements
- High contrast text

## Performance

- GPU-accelerated CSS animations
- Optimized for smooth 60fps
- Lazy loading for effects
- Minimal JavaScript footprint

## File Structure

```
13-reasons-why-i-love-you/
├── index.html      # Main HTML structure
├── style.css       # All styling and animations
├── script.js       # Interactive functionality
├── README.md       # This file
└── assets/
    ├── music.mp3   # Your romantic music (add this)
    ├── hearts.svg  # Heart icon
    ├── rose.svg    # Rose illustration
    └── petals.svg  # Petal illustration
```

## Credits

- Fonts: [Great Vibes](https://fonts.google.com/specimen/Great+Vibes) & [Poppins](https://fonts.google.com/specimen/Poppins) from Google Fonts
- All animations built with pure CSS and vanilla JavaScript

---

Made with ❤️ for love stories everywhere.

---
Updated: Fri Jul 10 17:06:47 UTC 2026
