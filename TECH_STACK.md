# Tech Stack Overview

This document provides a comprehensive overview of the technologies, frameworks, and tools used in the 信条構成診断 (Creed Composition Diagnostic) application, along with the rationale for each choice.

## Core Framework

### Next.js 14 (App Router)

**Version:** 14.0.0+  
**Why it's used:**
- **Modern React Framework:** Built on top of React 18, providing a robust foundation for the application
- **App Router Architecture:** Next.js 14's App Router enables:
  - File-based routing with the `app/` directory structure
  - Server Components by default (with Client Components when needed)
  - Simplified data fetching and state management
  - Built-in metadata and SEO support

**Why it's good for this project:**
- **Static Site Generation (SSG):** Perfect for this quiz application as it's primarily client-side interactive content that can be pre-rendered
- **Zero Configuration:** Minimal setup required for routing, optimization, and bundling
- **Performance:** Automatic code splitting, image optimization, and static generation result in fast page loads
- **SEO-Friendly:** Built-in metadata API supports Open Graph and Twitter Card tags for better social sharing
- **Cloudflare Pages Compatibility:** The `output: 'export'` configuration generates a fully static site that deploys seamlessly to Cloudflare Pages

**Configuration:**
- Static export mode (`output: 'export'`) for static hosting
- Image optimization disabled (using static export compatible approach)

---

## Language & Type Safety

### TypeScript

**Version:** 5.0.0+  
**Why it's used:**
- **Type Safety:** Catches errors at compile-time, reducing runtime bugs
- **Better IDE Support:** Enhanced autocomplete, refactoring, and navigation
- **Self-Documenting Code:** Types serve as inline documentation

**Why it's good for this project:**
- **Data Integrity:** Ensures quiz questions, answers, and results have consistent types
- **Maintainability:** Makes it easier to modify the diagnostic algorithm and data structures
- **Developer Experience:** Better tooling support when working with complex data structures (questions, denominations, results)

**Configuration:**
- Strict mode enabled for maximum type safety
- Path aliases (`@/*`) for cleaner imports
- ES2020 target with modern module resolution

---

## UI Framework

### React 18

**Version:** 18.2.0+  
**Why it's used:**
- **Component-Based Architecture:** Perfect for breaking down the quiz flow into reusable components
- **State Management:** Built-in hooks (`useState`, `useEffect`) handle quiz state and transitions
- **Virtual DOM:** Efficient rendering of dynamic content

**Why it's good for this project:**
- **Interactive UI:** Quiz questions, answer selection, and result display all benefit from React's reactive updates
- **Component Reusability:** Quiz and result components can be easily maintained and extended
- **Client-Side Interactivity:** All quiz logic runs in the browser, ensuring privacy (no server-side data handling)

---

## Styling

### Tailwind CSS

**Version:** 3.3.0+  
**Why it's used:**
- **Utility-First CSS:** Rapidly style components without writing custom CSS
- **Responsive Design:** Built-in breakpoints (`sm:`, `md:`, `lg:`) for mobile-first design
- **Design System:** Consistent spacing, colors, and typography scales

**Why it's good for this project:**
- **Rapid Prototyping:** Quickly iterate on the "Stained Glass & Sacred Light" design concept
- **Mobile Responsiveness:** Easy to create responsive layouts for quiz cards and result charts
- **Maintainability:** No separate CSS files to manage; styles are co-located with components
- **Small Bundle Size:** Unused CSS is purged in production, keeping the bundle lean
- **Apple-Inspired Design:** Tailwind's design tokens align well with creating clean, minimalist UI elements

**Configuration:**
- Extended theme with custom Apple-inspired colors (`apple-blue`, `apple-gray`)
- Content paths configured for App Router structure

### PostCSS & Autoprefixer

**Why it's used:**
- **CSS Processing:** PostCSS transforms Tailwind CSS into regular CSS
- **Browser Compatibility:** Autoprefixer automatically adds vendor prefixes

**Why it's good for this project:**
- **Cross-Browser Support:** Ensures the app works consistently across all modern browsers
- **Modern CSS Features:** Allows use of modern CSS while maintaining compatibility

---

## Animation Library

### Framer Motion

**Version:** 10.16.0+  
**Why it's used:**
- **Declarative Animations:** React-friendly animation library with simple API
- **Performance:** Uses hardware acceleration for smooth animations
- **Rich Animation Features:** Supports spring animations, gestures, layout animations, and more

**Why it's good for this project:**
- **Smooth Transitions:** Question fade-in/fade-out animations enhance the user experience
- **Engaging Interactions:** Hover effects, button presses, and progress bar animations make the quiz feel polished
- **Result Page Animations:** Staggered animations for result cards and charts create a delightful reveal effect
- **Accessibility:** Works well with React's accessibility features

**Usage Examples:**
- Question transitions (`AnimatePresence` for page transitions)
- Progress bar animations
- Card hover effects
- Result page staggered reveals

---

## Data Visualization

### Recharts

**Version:** 2.10.0+  
**Why it's used:**
- **React-Native Charts:** Built specifically for React applications
- **Declarative API:** Component-based charting that fits React's paradigm
- **Responsive:** Automatically adapts to container size
- **Customizable:** Easy to style and extend with custom components

**Why it's good for this project:**
- **Donut Chart Display:** Perfect for showing the percentage composition of the 5 denominations
- **Interactive Tooltips:** Built-in tooltips provide additional context on hover
- **SVG-Based:** Crisp rendering at any size, perfect for responsive design
- **Lightweight:** Focused library without heavy dependencies

**Usage:**
- Donut chart (`PieChart` with `Pie` component) for displaying creed composition percentages
- Custom tooltips showing denomination names and percentages
- Responsive sizing that adapts to mobile and desktop screens

---

## Fonts

### Google Fonts (via Next.js)

**Font:** Noto Serif JP  
**Why it's used:**
- **Japanese Typography:** Excellent support for Japanese characters (serif font)
- **Next.js Integration:** `next/font/google` optimizes font loading automatically
- **Performance:** Fonts are self-hosted and optimized, reducing external requests

**Why it's good for this project:**
- **Elegant Design:** Serif fonts align with the "Stained Glass & Sacred Light" design concept, providing a refined, intellectual feel
- **Readability:** High-quality font rendering for Japanese text in headings
- **Performance:** Fonts are downloaded efficiently with `display: swap` to prevent layout shift
- **Weight Variety:** Multiple weights (400, 600, 700) provide typographic hierarchy

---

## Code Quality & Linting

### ESLint

**Version:** 8.0.0+  
**Configuration:** `eslint-config-next`  
**Why it's used:**
- **Code Consistency:** Enforces coding standards across the project
- **Error Prevention:** Catches common mistakes and anti-patterns
- **Next.js Best Practices:** The Next.js config includes rules specific to Next.js development

**Why it's good for this project:**
- **Maintainability:** Keeps code consistent as the project grows
- **Team Collaboration:** Standardizes code style if multiple developers work on the project
- **Performance Hints:** ESLint can warn about potential performance issues

---

## Deployment & Hosting

### Cloudflare Pages

**Why it's used:**
- **Static Hosting:** Perfect for Next.js static exports
- **Global CDN:** Fast delivery worldwide
- **Free Tier:** Generous free tier for personal projects
- **Easy Deployment:** Simple CLI or dashboard deployment

**Why it's good for this project:**
- **Cost-Effective:** Free hosting for static sites
- **Performance:** Global CDN ensures fast load times
- **Privacy:** No server-side processing needed; all quiz logic runs client-side
- **Simple Workflow:** Static export means no server configuration needed

**Deployment Method:**
- Static site export (`npm run build` generates `out/` directory)
- Deployed via Wrangler CLI or Cloudflare Dashboard

---

## Development Tools

### Node.js & npm

**Why it's used:**
- **Package Management:** npm manages all project dependencies
- **Build Tools:** Runs Next.js build and development server
- **Scripts:** Standardized scripts for development, build, and deployment

**Scripts:**
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build static site for production
- `npm run lint` - Run ESLint for code quality checks

---

## Architecture Decisions

### Client-Side Only Application

**Decision:** All quiz logic and data processing happens in the browser  
**Rationale:**
- **Privacy:** User answers never leave their device
- **Simplicity:** No backend infrastructure needed
- **Cost:** No server costs or database requirements
- **Performance:** No network latency for quiz interactions

### Static Site Generation

**Decision:** Pre-render all pages at build time  
**Rationale:**
- **Fast Loading:** HTML is ready immediately, no server processing
- **SEO Friendly:** Search engines can easily crawl and index
- **CDN Compatible:** Perfect for Cloudflare Pages or similar static hosts
- **Reliability:** Fewer moving parts means fewer failure points

### Component-Based Architecture

**Decision:** Break UI into reusable components  
**Rationale:**
- **Maintainability:** Each component has a single responsibility
- **Reusability:** Components can be easily modified or extended
- **Testing:** Smaller units are easier to test (if testing is added)
- **Developer Experience:** Clear separation of concerns

**Component Structure:**
- `QuizComponent` - Handles individual quiz questions
- `ResultComponent` - Displays diagnostic results
- `InfoBanner` - Shows quiz metadata (time, privacy)
- `PrivacyNotice` - Privacy and disclaimer information

---

## Project Structure

```
Category_app/
├── app/                    # Next.js App Router directory
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Main quiz page
│   └── globals.css        # Global styles and Tailwind imports
├── components/            # React components
│   ├── QuizComponent.tsx  # Quiz question component
│   ├── ResultComponent.tsx # Results display component
│   ├── InfoBanner.tsx     # Information banner
│   └── PrivacyNotice.tsx  # Privacy notice
├── data/                  # Data files
│   ├── questions.ts       # Quiz questions and options
│   ├── titles.ts          # Denomination titles and metadata
│   └── denominations.ts   # (Legacy - not currently used)
├── lib/                   # Utility functions
│   └── algorithm.ts       # Diagnostic calculation logic
├── next.config.js         # Next.js configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies and scripts
```

---

## Summary

This tech stack was chosen to create a **fast, privacy-focused, and maintainable** quiz application that:

1. **Runs entirely in the browser** - Ensuring user privacy
2. **Deploys easily** - Static site compatible with free hosting
3. **Looks polished** - Modern UI with smooth animations
4. **Works everywhere** - Responsive design for all devices
5. **Stays maintainable** - TypeScript and component architecture

The combination of Next.js, TypeScript, Tailwind CSS, and Framer Motion provides a modern development experience while delivering excellent performance and user experience. The static export approach ensures the app can be hosted anywhere, and Cloudflare Pages provides fast, global delivery with zero configuration.

