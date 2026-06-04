# Design System Quick Reference

## Primary Colors at a Glance

```
Primary Orange:    #FF7900 ← USE FOR ALL CTA & ACCENTS
Dark Background:   #0A0E27
Gradient Orange:   #FF7900
Gradient Magenta:  #FF006B
Text Primary:      #FFFFFF
Text Secondary:    #A8AEBB
```

---

## Key Components Quick Setup

### Buttons (Primary - "Start for Free")
```css
background: #FF7900;
color: #FFFFFF;
padding: 14px 32px;
border-radius: 8px;
font-weight: 700;
font-size: 16px;
box-shadow: 0 8px 24px rgba(255, 121, 0, 0.3);
cursor: pointer;
transition: 0.3s ease;

&:hover {
  background: #E56800;
  transform: scale(1.05);
  box-shadow: 0 12px 32px rgba(255, 121, 0, 0.4);
}
```

### Input Field (Chat Input)
```css
background: rgba(255, 121, 0, 0.1);
border: 1px solid #FF7900;
color: #FFFFFF;
padding: 12px 16px;
border-radius: 6px;
font-size: 14px;

&:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(255, 121, 0, 0.2);
}
```

### Card Background
```css
background: rgba(20, 20, 40, 0.8);
border: 1px solid rgba(255, 121, 0, 0.2);
border-radius: 12px;
backdrop-filter: blur(10px);
box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
```

### Hero Section Gradient
```css
background: linear-gradient(135deg, #2D1B5C, #FF7900);
position: relative;
height: 100vh;

&::before {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(10, 14, 39, 0.4);
  z-index: 1;
}
```

---

## Typography Quick Setup

### Headline (72px)
```css
font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
font-size: 72px;
font-weight: 700;
line-height: 1.1;
color: #FFFFFF;
text-align: center;
```

### Subheadline (16px)
```css
font-size: 16px;
font-weight: 400;
line-height: 1.6;
color: #A8AEBB;
text-align: center;
```

### Emphasis Text (italic orange)
```css
font-family: Lora, Georgia, serif;
font-style: italic;
color: #FF7900;
```

---

## Spacing Reference

| Size | Value | Usage |
|------|-------|-------|
| xs | 8px | Small gaps |
| sm | 16px | Standard gap |
| md | 24px | Element spacing |
| lg | 32px | Section spacing |
| xl | 48px | Large spacing |
| 2xl | 64px | Hero spacing |

---

## Border Radius Reference

| Size | Value | Usage |
|------|-------|-------|
| sm | 6px | Inputs, small buttons |
| md | 8px | Buttons, modals |
| lg | 12px | Cards, sections |

---

## Shadows Reference

```css
--shadow-sm: 0 4px 12px rgba(0, 0, 0, 0.2);
--shadow-md: 0 8px 24px rgba(255, 121, 0, 0.3);        /* Orange glow */
--shadow-lg: 0 8px 32px rgba(0, 0, 0, 0.3);
```

---

## Mobile Breakpoints

```
Mobile:  320px – 767px
Tablet:  768px – 1023px
Desktop: 1024px+
```

**Mobile Adjustments:**
- Headline: 48px (from 72px)
- Buttons: Stack full-width
- Input card: Full width with 16px margin each side
- Input row: flex-direction: column

---

## Accessibility Checklist

- ✓ Color contrast ≥ 4.5:1 for all text
- ✓ Focus states on all interactive elements
- ✓ Semantic HTML (<button>, <nav>, <header>, <main>)
- ✓ Alt text on all images/logos
- ✓ Keyboard navigation support
- ✓ ARIA labels where appropriate

---

## Animation Defaults

```css
--transition-default: 0.3s ease;
--transition-fast: 0.2s ease-out;
```

All interactive elements use these standard transitions for consistency.

---

## Hero Section Layout

```
┌─────────────────────────────────┐
│       NAVIGATION (60px)         │
├─────────────────────────────────┤
│                                 │
│                                 │
│     [Headline - 72px]          │ 
│     Build the future            │
│     with a prompt               │ ← 48px
│                                 │
│     [Subheadline - 16px]        │
│     From a single line...       │ ← 32px
│                                 │
│    [Start for Free]  [Demo]    │ ← 48px
│                                 │
│          [Input Card]           │
│                                 │
│          (100vh height)         │
└─────────────────────────────────┘
```

---

## Files Included

1. **DESIGN_SYSTEM.md** — Full design documentation with all details
2. **BUILD_PROMPT.md** — Detailed developer prompt for implementation
3. **QUICK_REFERENCE.md** — This file, for quick lookup

---

## Color Palette Visual

```
Primary Orange     #FF7900  ███████ (CTAs, highlights, borders)
Dark Background    #0A0E27  ███████ (Main BG)
Accent Orange      #FF7900  ███████ (Secondary accents)
Purple Gradient    #2D1B5C  ███████ (Hero gradient top)
Magenta Gradient   #FF006B  ███████ (Hero gradient bottom)
Text Primary       #FFFFFF  ███████ (White headlines)
Text Secondary     #A8AEBB  ███████ (Gray body text)
```

---

## Development Workflow

1. **Setup CSS Variables** — Copy all color and spacing variables to `:root`
2. **Build Navigation** — Create semantic `<nav>` with flex layout
3. **Create Hero Section** — Set up gradient background with overlay
4. **Add Typography** — Import fonts, set up type scale
5. **Build Components** — Buttons, inputs, cards with proper styling
6. **Add Animations** — Hover states, transitions
7. **Test Responsive** — Mobile, tablet, desktop viewports
8. **Accessibility Check** — Contrast, focus states, keyboard nav
9. **Cross-browser Test** — Chrome, Firefox, Safari, Edge

---

## Key Reminders

✨ **Orange is the star** — Use #FF7900 prominently for all CTAs and accents
🌙 **Dark theme** — Everything sits on a dark background for sophistication
💬 **Italic emphasis** — The word "prompt" must be italic serif in the headline
📱 **Mobile first** — Design works beautifully on all screen sizes
⚡ **Smooth interactions** — All transitions use 0.3s ease by default
♿ **Accessible** — Every interactive element has a focus state

---

## Contact/Notes Section

**Project Name:** AI App Builder Landing Page
**Primary Color:** #FF7900 (Primary Orange)
**Theme:** Dark, modern, premium
**Vibe:** Cutting-edge, welcoming, action-focused
**Target Audience:** Developers, entrepreneurs, creators

---

**Design System v1.0** — Based on Kodu landing page, customized with primary orange branding