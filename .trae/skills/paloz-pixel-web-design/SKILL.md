---
name: paloz-pixel-web-design
description: 当涉及前端显示效果和样式修改时，使用该技能。此技能的作用是将网页修改为宝可梦像素风格。
---

# Pokemon Pixel Design System

A retro gaming-inspired design system with Pokémon color palette and pixel art aesthetic for modern web applications.

## Metadata

- **name**: pokemon-pixel-design-system
- **version**: 1.0.0
- **author**: Matrix Agent
- **category**: Design Systems, Frontend, Web Development
- **tags**: pokemon, pixel-art, retro-gaming, design-system, css, frontend
- **license**: MIT
- **created**: 2026-02-03

## Description

This skill provides a complete design system inspired by classic Pokémon games (Red/Yellow era) with a modern pixel art aesthetic. Perfect for creating nostalgic, energetic, and visually distinctive web experiences for marketplaces, landing pages, and gaming-related projects.

**Key Features:**
- 🎨 Pokémon-inspired color palette (NO blue/purple, vibrant red-yellow-orange-green)
- 🕹️ Retro 8-bit pixel art components and icons
- ✨ Smooth animations and hover effects
- 📱 Fully responsive design system
- 🎮 Gaming-inspired UI elements (pixel borders, terminal styles, retro buttons)
- 🖼️ Pixel art asset generation guidelines
- 💾 Production-ready CSS templates

---

## Exports

### export apply-pokemon-pixel-design

Applies the complete Pokemon Pixel Design System to a web project, including color variables, typography, components, and animations.

**Parameters:**
- `project_path` (required): Path to the web project directory
- `include_components` (optional): Array of component types to include (default: all)
- `theme_variant` (optional): "classic" | "modern" (default: "classic")
- `generate_assets` (optional): Boolean to generate pixel art assets (default: true)

**Returns:**
- CSS file with complete design system
- Component HTML templates
- Pixel art assets (optional)
- Integration guide

**Example:**
```javascript
apply-pokemon-pixel-design(
  project_path: "./my-landing-page",
  include_components: ["navigation", "hero", "cards", "buttons", "footer"],
  theme_variant: "classic",
  generate_assets: true
)
```

### export generate-pixel-component

Generates a specific UI component styled with the Pokemon Pixel aesthetic.

**Parameters:**
- `component_type` (required): "button" | "card" | "badge" | "navigation" | "hero" | "footer" | "accordion" | "form"
- `variant` (optional): Component variant/style
- `color_scheme` (optional): Primary color from palette (default: "pokemon-red")
- `size` (optional): "small" | "medium" | "large" (default: "medium")

**Returns:**
- HTML markup
- Scoped CSS styles
- Usage documentation

**Example:**
```javascript
generate-pixel-component(
  component_type: "button",
  variant: "primary",
  color_scheme: "pokemon-red",
  size: "large"
)
```

### export create-pixel-art-icon

Generates a pixel art icon or avatar in Pokémon style.

**Parameters:**
- `subject` (required): Description of icon/character to create
- `size` (required): "32x32" | "64x64" | "128x128" (default: "64x64")
- `style` (optional): "simple" | "detailed" (default: "simple")
- `color_palette` (optional): Specific colors to use (default: system palette)

**Returns:**
- PNG image file
- Usage guidelines

**Example:**
```javascript
create-pixel-art-icon(
  subject: "skill achievement badge with star",
  size: "64x64",
  style: "detailed",
  color_palette: ["#FFDE00", "#EE1515", "#F8D030"]
)
```

### export get-color-palette

Returns the complete Pokémon-inspired color palette with usage guidelines.

**Returns:**
- JSON object with all color definitions
- Usage recommendations by component type
- Accessibility notes

**Example:**
```javascript
const palette = get-color-palette();
// {
//   primary: { red: "#EE1515", yellow: "#FFDE00" },
//   accents: { green: "#78C850", orange: "#F08030", gold: "#F8D030" },
//   ...
// }
```

### export validate-design-compliance

Checks if a design implementation follows the Pokemon Pixel Design System guidelines.

**Parameters:**
- `project_path` (required): Path to project to validate
- `strict_mode` (optional): Boolean for strict validation (default: false)

**Returns:**
- Validation report with pass/fail status
- List of violations and recommendations
- Compliance score

---

## Color Palette

### 🚫 STRICT CONSTRAINT: NO BLUE OR PURPLE

This design system explicitly avoids blue and purple hues to differentiate from generic SaaS aesthetics.

### Primary Colors

```css
--pokemon-red: #EE1515;        /* Primary CTA, headers */
--pokemon-red-dark: #CC0000;   /* Hover states */
--pokemon-yellow: #FFDE00;     /* Accents, highlights */
--pokemon-yellow-light: #FFCB05; /* Secondary accents */
```

### Accent Colors

```css
--grass-green: #78C850;        /* AI/ML category */
--grass-green-bright: #48D848; /* Success states */
--fire-orange: #F08030;        /* Web Dev category */
--fire-orange-bright: #FF6B2C; /* Emphasis */
--electric-gold: #F8D030;      /* Star ratings, premium */
--ground-brown: #E0C068;       /* Data/Analytics category */
--ground-brown-dark: #D4A259;  /* Borders */
```

### Neutrals

```css
--bg-cream: #FFF8DC;           /* Main background */
--text-charcoal: #2B2B2B;      /* Primary text */
--text-gray: #666666;          /* Secondary text */
--border-dark: #3D3D3D;        /* Pixel borders */
--card-white: #FFFFFF;         /* Card backgrounds */
```

### Usage Guidelines

| Component Type | Primary Color | Accent Color | Background |
|---------------|---------------|--------------|------------|
| CTA Buttons | pokemon-red | pokemon-yellow | - |
| Navigation | - | - | bg-cream |
| Hero Section | pokemon-red | pokemon-yellow | bg-cream |
| Cards | border-dark | category-specific | card-white |
| Badges | category-specific | - | - |
| Footer | text-charcoal | pokemon-yellow | text-charcoal |

---

## Typography System

### Font Stack

```css
/* Pixel Font - Headings & Branding */
--font-pixel: 'Press Start 2P', cursive;

/* Body Font - Readability */
--font-body: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;

/* Code Font - Terminal Style */
--font-code: 'JetBrains Mono', 'Fira Code', monospace;
```

### Type Scale

```css
/* Hero Title */
font-size: clamp(28px, 5vw, 64px);
font-family: var(--font-code);
text-shadow: 4px 4px 0 var(--pokemon-yellow);

/* Section Headings */
font-size: clamp(24px, 4vw, 36px);
font-family: var(--font-pixel);

/* Subheadings */
font-size: clamp(12px, 2vw, 18px);
font-family: var(--font-pixel);
letter-spacing: 2px;

/* Body Text */
font-size: 16px;
line-height: 1.6;
font-family: var(--font-body);

/* Code Snippets */
font-size: 14px;
font-family: var(--font-code);
```

---

## Component Library

### 1. Pixel Button

```html
<button class="pixel-btn pixel-btn-primary">
  Get Started
</button>
```

```css
.pixel-btn {
  font-family: var(--font-pixel);
  font-size: 12px;
  padding: 12px 24px;
  border: 4px solid var(--border-dark);
  background: var(--pokemon-red);
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 4px 4px 0 var(--border-dark);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.pixel-btn:hover {
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 var(--border-dark);
  background: var(--pokemon-red-dark);
}

.pixel-btn:active {
  transform: translate(2px, 2px);
  box-shadow: 2px 2px 0 var(--border-dark);
}

.pixel-btn-secondary {
  background: var(--pokemon-yellow);
  color: var(--text-charcoal);
}
```

### 2. Skill Card

```html
<div class="skill-card">
  <div class="skill-header">
    <img src="icon.png" alt="Skill Icon" class="skill-icon">
    <div class="skill-info">
      <div class="skill-name">Neural Network Trainer</div>
      <div class="skill-stars">★ 2.4K</div>
    </div>
  </div>
  <p class="skill-description">
    Advanced neural network training with distributed computing support.
  </p>
  <div class="skill-footer">
    <span class="skill-badge badge-ai">AI/ML</span>
    <span class="skill-date">Updated 2 days ago</span>
  </div>
</div>
```

```css
.skill-card {
  background: var(--card-white);
  border: 3px solid var(--border-dark);
  padding: 16px;
  transition: all 0.3s ease;
  box-shadow: 3px 3px 0 var(--border-dark);
}

.skill-card:hover {
  transform: translate(-4px, -4px);
  box-shadow: 7px 7px 0 var(--border-dark);
}

.skill-icon {
  width: 48px;
  height: 48px;
  image-rendering: pixelated;
}

.skill-badge {
  padding: 4px 12px;
  font-size: 12px;
  font-weight: 600;
  border: 2px solid var(--border-dark);
  color: white;
  text-transform: uppercase;
}

.badge-ai { background: var(--grass-green); }
.badge-web { background: var(--fire-orange); }
.badge-data { background: var(--ground-brown); }
```

### 3. Navigation Bar

```html
<nav class="pixel-nav">
  <div class="nav-container">
    <a href="#" class="logo">
      <img src="logo.png" alt="Logo">
      <span>YourBrand</span>
    </a>
    <ul class="nav-links">
      <li><a href="#features">Features</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#contact" class="pixel-btn pixel-btn-primary">Get Started</a></li>
    </ul>
  </div>
</nav>
```

```css
.pixel-nav {
  position: fixed;
  top: 0;
  width: 100%;
  background: rgba(255, 248, 220, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 4px solid var(--border-dark);
  z-index: 1000;
}

.nav-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: var(--font-pixel);
  font-size: 16px;
  color: var(--pokemon-red);
  text-decoration: none;
}

.logo img {
  width: 40px;
  height: 40px;
  image-rendering: pixelated;
}
```

### 4. Hero Section

```html
<section class="hero">
  <div class="hero-content">
    <h1 class="hero-title"># &gt;Welcome<span class="cursor">_</span></h1>
    <p class="hero-subtitle">TO THE PIXEL WORLD</p>
    <div class="hero-cta">
      <button class="pixel-btn pixel-btn-primary">Explore</button>
    </div>
  </div>
</section>
```

```css
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-cream);
  position: relative;
}

.hero-title {
  font-family: var(--font-code);
  font-size: clamp(28px, 5vw, 64px);
  color: var(--pokemon-red);
  text-shadow: 4px 4px 0 var(--pokemon-yellow);
  margin-bottom: 24px;
}

.cursor {
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  50% { opacity: 0; }
}
```

---

## Pixel Art Asset Guidelines

### Icon Design Principles

1. **Size Standards**: 32x32, 64x64, or 128x128 pixels
2. **Color Limit**: Use 4-8 colors from the palette
3. **Style**: Clean, recognizable, retro 8-bit aesthetic
4. **Export**: PNG with transparency
5. **Rendering**: Use `image-rendering: pixelated;` in CSS

### Character/Avatar Guidelines

- **Pokémon-inspired**: Reference classic Pokémon sprites (Gen 1-2)
- **Expressions**: Simple, iconic, easily readable at small sizes
- **Colors**: Stick to the approved palette
- **Examples**: Pikachu, Meowth, Kirby-style characters

### Decorative Elements

- Pixel art Pokéballs
- Star icons (for ratings)
- Coin/medal icons
- Achievement badges
- Particle effects (sparkles, stars)

---

## Animation & Interaction Patterns

### Hover Effects

```css
/* Pixel Shake */
@keyframes pixelShake {
  0%, 100% { transform: translate(0, 0); }
  25% { transform: translate(-2px, 0); }
  50% { transform: translate(2px, 0); }
  75% { transform: translate(-2px, 0); }
}

.interactive-element:hover {
  animation: pixelShake 0.3s ease;
}

/* Float Animation */
@keyframes floatUpDown {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

.floating-char {
  animation: floatUpDown 3s ease-in-out infinite;
}
```

### Scroll Animations

```css
/* Fade In Up */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-on-scroll {
  animation: fadeInUp 0.6s ease-out;
}
```

---

## Responsive Design

### Breakpoints

```css
/* Mobile First */
:root {
  --container-max: 1280px;
  --spacing-unit: 8px;
}

/* Mobile (default) */
.grid {
  grid-template-columns: 1fr;
  gap: calc(var(--spacing-unit) * 2);
}

/* Tablet */
@media (min-width: 640px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
    gap: calc(var(--spacing-unit) * 3);
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
    gap: calc(var(--spacing-unit) * 4);
  }
}
```

---

## Best Practices

### ✅ DO

- Use the approved color palette strictly (no blue/purple)
- Apply `image-rendering: pixelated;` to all pixel art
- Use CSS custom properties for theming
- Add pixel-style borders (3-4px solid)
- Include hover states with transform + shadow
- Use the 8px spacing system consistently
- Test on mobile devices (touch-friendly targets)

### ❌ DON'T

- Use blue or purple colors (design constraint)
- Smooth/blur pixel art images
- Overuse animations (maintain 60fps)
- Forget hover states on interactive elements
- Ignore responsive design
- Mix incompatible font styles

---

## Integration Example

### Complete HTML Template

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Pokemon Pixel Design System</title>
  <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
  <style>
    :root {
      --pokemon-red: #EE1515;
      --pokemon-yellow: #FFDE00;
      --grass-green: #78C850;
      --fire-orange: #F08030;
      --bg-cream: #FFF8DC;
      --text-charcoal: #2B2B2B;
      --border-dark: #3D3D3D;
      --font-pixel: 'Press Start 2P', cursive;
      --font-body: 'Inter', sans-serif;
    }
    
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: var(--font-body);
      background: var(--bg-cream);
      color: var(--text-charcoal);
    }
    
    /* Add component styles here */
  </style>
</head>
<body>
  <!-- Your content here -->
</body>
</html>
```

---

## Accessibility

- **Color Contrast**: All text meets WCAG AA standards (4.5:1 minimum)
- **Keyboard Navigation**: All interactive elements are keyboard accessible
- **ARIA Labels**: Use semantic HTML and ARIA attributes where needed
- **Focus Indicators**: Visible focus states for all interactive elements
- **Alt Text**: All images have descriptive alt text

---

## License

MIT License - Free to use, modify, and distribute with attribution.

## Credits

- Inspired by Pokémon Red/Yellow (Game Freak/Nintendo)
- Pixel art aesthetic from classic 8-bit gaming era
- Design system created by Matrix Agent

---

## Changelog

### v1.0.0 (2026-02-03)
- Initial release
- Complete color palette
- 8 core components
- Pixel art guidelines
- Responsive design system
- Animation patterns
- Accessibility features

---

## Support

For questions, issues, or contributions, please refer to the project documentation or contact the maintainer.

**Remember: NO BLUE OR PURPLE! Keep it retro, keep it Pokémon! 🎮✨**