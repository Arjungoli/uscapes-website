# USCAPES Website

A modern, minimalist website for USCAPES - a platform focused on immersive audio, spatial sound, and neuroscience-driven soundscapes.

## Features

- **Clean, research-oriented aesthetic** with white/light backgrounds and subtle gradients
- **Smooth scrolling** with section-based navigation
- **Scroll-triggered animations** using Intersection Observer API
- **Fully responsive** design for desktop, tablet, and mobile
- **Accessible** color contrast and typography
- **Modular React components** for easy maintenance

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Inter font family

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
uscapes-website/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx    # Sticky navigation with smooth scroll
│   │   ├── Hero.jsx          # Hero section with headline and CTA
│   │   ├── About.jsx         # About section explaining USCAPES
│   │   ├── Features.jsx      # Core features in card layout
│   │   ├── Research.jsx      # Research and technology section
│   │   └── Contact.jsx       # Contact form and footer
│   ├── App.jsx               # Main app component
│   ├── main.jsx              # React entry point
│   └── index.css             # Tailwind CSS imports and utilities
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Design Decisions

### Animations
- **Fade-in animations** on initial load for hero section
- **Scroll-triggered animations** using Intersection Observer for sections
- **Hover effects** on interactive elements (buttons, cards, links)
- **Smooth transitions** throughout for polished feel

### Typography
- **Inter font** for modern, clean sans-serif aesthetic
- **Large, bold headlines** for strong visual hierarchy
- **Generous line spacing** for readability

### Color Scheme
- **White/light backgrounds** with subtle gradients
- **Gray scale** for text (gray-900 for headings, gray-600/700 for body)
- **Minimal color accents** to maintain research-oriented aesthetic

### Layout
- **Section-based structure** with clear information hierarchy
- **Max-width containers** for optimal reading width
- **Responsive grid layouts** that adapt to screen size
- **Consistent padding** using utility classes

## Browser Support

Modern browsers (Chrome, Firefox, Safari, Edge) with ES6+ support.

