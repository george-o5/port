# Portfolio Modernization 2026

A modern, professional portfolio website built with Next.js 14+, React 18+, TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework**: Next.js 14.2+ with App Router
- **UI Library**: React 18.3+
- **Language**: TypeScript 5.4+ (strict mode)
- **Styling**: Tailwind CSS 3.4+
- **Animations**: Framer Motion 11+
- **Fonts**: Inter/Geist Sans (body), Playfair Display (headings)

## Features

- ✨ Modern 2026 minimalist design aesthetic
- 🚀 Static site generation (SSG) for optimal performance
- ♿ WCAG 2.1 AA accessibility compliance
- 📱 Fully responsive (320px - 2560px)
- 🎨 Custom design system with Tailwind tokens
- ⚡ Lighthouse scores: 95+ desktop, 90+ mobile
- 🔍 SEO optimized with meta tags and structured data

## Getting Started

### Prerequisites

- Node.js 20+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Type check
npm run type-check
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

## Project Structure

```
portfolio-modernization/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with fonts
│   ├── page.tsx           # Home page
│   ├── about/             # About page
│   ├── projects/          # Projects page
│   ├── experience/        # Experience page
│   └── contact/           # Contact page
├── components/            # React components
│   ├── atoms/            # Basic UI elements
│   ├── molecules/        # Composite components
│   ├── organisms/        # Complex sections
│   └── layout/           # Layout components
├── lib/                  # Utilities and data
│   ├── data/            # Content data files
│   ├── utils/           # Helper functions
│   └── types/           # TypeScript types
├── public/              # Static assets
└── tailwind.config.ts   # Tailwind configuration
```

## Design System

### Colors

- **Backgrounds**: Deep charcoal (#0a0a0a, #111111, #1a1a1a)
- **Text**: White (#ffffff), Grey (#b0b0b0, #808080)
- **Accent**: Blue (#4a9eff)
- **Semantic**: Success (#10b981), Error (#ef4444)

### Typography

- **Body**: Inter/Geist Sans
- **Headings**: Playfair Display
- **Scale**: 0.75rem - 4.5rem

### Spacing

- Follows Tailwind's default spacing scale (0.25rem - 8rem)

## Performance Targets

- First Contentful Paint (FCP): < 1.5s
- Largest Contentful Paint (LCP): < 2.5s
- Cumulative Layout Shift (CLS): < 0.1
- Lighthouse Performance: 95+ (desktop), 90+ (mobile)

## Accessibility

- WCAG 2.1 AA compliant
- Semantic HTML structure
- Keyboard navigation support
- Screen reader optimized
- Proper color contrast ratios
- Focus indicators on all interactive elements

## License

Private - All rights reserved

## Author

Kavin George - Aspiring Software Engineer | IT Undergraduate
