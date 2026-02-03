# Pokemon Pixel Design System - Skill Package

A complete, production-ready design system inspired by classic Pokémon games with retro 8-bit pixel art aesthetics.

## 📦 Package Contents

This skill package includes:

1. **`pokemon-pixel-design-system.md`** - Complete skill documentation (SKILL.md format)
2. **`pokemon-pixel-template.html`** - Ready-to-use HTML template
3. **`ozskills/`** - Full reference implementation (complete website)
4. **This README** - Quick start guide

---

## 🚀 Quick Start

### Option 1: Use the Template (Fastest)

1. Open `pokemon-pixel-template.html` in your browser
2. Copy the CSS and HTML you need
3. Customize colors, text, and content
4. Deploy!

### Option 2: Reference the Full Implementation

1. Browse the `ozskills/` directory
2. See a complete production website using the design system
3. Extract components, layouts, or entire sections
4. Adapt to your project

### Option 3: Read the Documentation

1. Open `pokemon-pixel-design-system.md`
2. Learn about:
   - Color palette and usage guidelines
   - Typography system
   - Component library
   - Animation patterns
   - Best practices
   - Export functions (for AI agents)

---

## 🎨 Design System Highlights

### Color Palette (NO BLUE/PURPLE)

```css
--pokemon-red: #EE1515;        /* Primary CTA */
--pokemon-yellow: #FFDE00;     /* Accents */
--grass-green: #78C850;        /* Success/AI category */
--fire-orange: #F08030;        /* Web Dev category */
--electric-gold: #F8D030;      /* Ratings/Premium */
--ground-brown: #E0C068;       /* Data category */
--bg-cream: #FFF8DC;           /* Background */
```

### Key Features

✅ **Retro Gaming Aesthetic** - 8-bit pixel art style  
✅ **Pokémon-Inspired Colors** - Vibrant red-yellow-orange-green palette  
✅ **Complete Component Library** - Buttons, cards, navigation, forms, etc.  
✅ **Fully Responsive** - Mobile-first design  
✅ **Smooth Animations** - Hover effects, floating characters, transitions  
✅ **Production Ready** - Used in live website (ozskills)  
✅ **Accessible** - WCAG AA compliant  

---

## 📖 Component Examples

### Pixel Button

```html
<button class="pixel-btn">Get Started</button>
<button class="pixel-btn pixel-btn-secondary">Learn More</button>
```

### Skill Card

```html
<div class="skill-card">
  <div class="skill-header">
    <img src="icon.png" class="skill-icon">
    <div class="skill-info">
      <div class="skill-name">Component Name</div>
      <div class="skill-stars">★ 2.4K</div>
    </div>
  </div>
  <p class="skill-description">Description here...</p>
  <div class="skill-footer">
    <span class="skill-badge badge-ai">AI/ML</span>
  </div>
</div>
```

### Hero Section

```html
<section class="hero">
  <h1 class="hero-title"># &gt;Your Title<span class="cursor">_</span></h1>
  <p class="hero-subtitle">YOUR TAGLINE</p>
  <button class="pixel-btn">Explore</button>
</section>
```

---

## 🎯 Use Cases

Perfect for:

- 🛒 **Marketplaces** - Skills, products, services (like ozskills.dev)
- 🎮 **Gaming Sites** - Game portals, communities, tournaments
- 📚 **Learning Platforms** - Educational sites with fun aesthetic
- 🚀 **Landing Pages** - High-conversion pages that stand out
- 💼 **Portfolio Sites** - Creative developer/designer portfolios
- 🎉 **Event Pages** - Hackathons, gaming events, retro parties

---

## 🛠️ Customization Guide

### Changing Colors

Edit the CSS custom properties in `:root`:

```css
:root {
  --pokemon-red: #YOUR_COLOR;
  --pokemon-yellow: #YOUR_COLOR;
  /* ... */
}
```

### Adjusting Spacing

Modify the base spacing unit:

```css
:root {
  --spacing-unit: 8px; /* Change to 4px, 10px, etc. */
}
```

All spacing uses multiples of this unit for consistency.

### Swapping Fonts

Replace the Google Fonts link with your preferred fonts:

```html
<link href="https://fonts.googleapis.com/css2?family=YOUR_FONT&display=swap" rel="stylesheet">
```

Update the CSS variables:

```css
:root {
  --font-pixel: 'YourPixelFont', cursive;
  --font-body: 'YourBodyFont', sans-serif;
}
```

---

## 📱 Responsive Design

Built mobile-first with three breakpoints:

- **Mobile**: < 640px (1-column layout)
- **Tablet**: 640px - 1024px (2-column layout)
- **Desktop**: > 1024px (3-column layout)

All components automatically adapt to screen size.

---

## ♿ Accessibility

- ✅ WCAG AA compliant color contrast
- ✅ Keyboard navigation support
- ✅ Semantic HTML structure
- ✅ ARIA labels where needed
- ✅ Focus indicators on all interactive elements
- ✅ Alt text for images

---

## 🎨 Pixel Art Asset Guidelines

### Creating Compatible Icons

1. **Size**: Use 32x32, 64x64, or 128x128 pixels
2. **Colors**: Stick to the approved palette (4-8 colors max)
3. **Style**: Clean, recognizable, 8-bit aesthetic
4. **Export**: PNG with transparency
5. **CSS**: Apply `image-rendering: pixelated;`

### Recommended Tools

- **Aseprite** - Professional pixel art editor
- **Piskel** - Free online pixel art tool
- **GIMP** - Free, with pixel art capabilities
- **Photoshop** - Set canvas to low resolution

---

## 🚀 Deployment

The design system works everywhere:

- ✅ Static hosting (Netlify, Vercel, GitHub Pages)
- ✅ WordPress (custom theme)
- ✅ React/Vue/Angular (extract components)
- ✅ Email templates (inline styles)
- ✅ Any HTML/CSS environment

---

## 📊 Browser Support

- ✅ Chrome/Edge (latest 2 versions)
- ✅ Firefox (latest 2 versions)
- ✅ Safari (latest 2 versions)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

### CSS Features Used

- CSS Custom Properties (variables)
- CSS Grid & Flexbox
- CSS Animations
- Backdrop Filter (with fallback)

---

## 🤝 Integration with Frameworks

### React Example

```jsx
import './pokemon-pixel-styles.css';

function Button({ children, variant = 'primary' }) {
  return (
    <button className={`pixel-btn pixel-btn-${variant}`}>
      {children}
    </button>
  );
}
```

### Vue Example

```vue
<template>
  <button :class="['pixel-btn', `pixel-btn-${variant}`]">
    <slot />
  </button>
</template>

<style scoped>
@import './pokemon-pixel-styles.css';
</style>
```

---

## 📝 License

**MIT License** - Free to use, modify, and distribute with attribution.

### Attribution

When using this design system, please include:

```
Design System: Pokemon Pixel Design System
Inspired by: Pokémon Red/Yellow (Game Freak/Nintendo)
Created by: Matrix Agent
```

---

## 🎮 Credits & Inspiration

- **Pokémon Red/Yellow** - Game Freak/Nintendo (color palette, UI style)
- **Classic 8-bit Gaming** - Retro gaming era aesthetics
- **skillsmp.com** - Layout structure inspiration
- **Press Start 2P** - Pixel font by CodeMan38

---

## 📚 Additional Resources

### Fonts

- [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) - Pixel font
- [Inter](https://fonts.google.com/specimen/Inter) - Body font
- [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) - Code font

### Pixel Art Tools

- [Aseprite](https://www.aseprite.org/) - $19.99
- [Piskel](https://www.piskelapp.com/) - Free
- [Lospec](https://lospec.com/) - Pixel art community & resources

### Color Palette Tools

- [Coolors](https://coolors.co/) - Palette generator
- [Adobe Color](https://color.adobe.com/) - Color wheel
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) - Accessibility

---

## 🐛 Troubleshooting

### Issue: Fonts not loading

**Solution**: Ensure Google Fonts link is in `<head>` before your CSS.

### Issue: Pixel art looks blurry

**Solution**: Add `image-rendering: pixelated;` to all pixel art images in CSS.

### Issue: Colors look wrong

**Solution**: Check if you have color filters or dark mode enabled in your browser/OS.

### Issue: Mobile layout broken

**Solution**: Ensure viewport meta tag is present: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`

---

## 📞 Support

For questions, issues, or feedback:

1. Check the full documentation (`pokemon-pixel-design-system.md`)
2. Review the reference implementation (`ozskills/`)
3. Open an issue on GitHub (if applicable)
4. Contact: [Your contact info]

---

## 🔄 Changelog

### v1.0.0 (2026-02-03)

- ✨ Initial release
- 🎨 Complete color palette system
- 🧩 8 core components (buttons, cards, navigation, etc.)
- 📱 Fully responsive design
- ♿ WCAG AA accessibility
- 🎮 Pixel art asset guidelines
- 📖 Comprehensive documentation
- 🚀 Production-ready reference site (ozskills)

---

## 🎯 What's Next?

### Suggested Enhancements

- [ ] Dark mode variant
- [ ] Additional component variations
- [ ] Figma design system file
- [ ] React/Vue component library
- [ ] Animation library expansion
- [ ] More pixel art assets

---

**Remember: NO BLUE OR PURPLE! Keep it retro, keep it Pokémon! 🎮⚡**

---

Made with ❤️ and nostalgia for the Pokémon Red/Yellow era.
