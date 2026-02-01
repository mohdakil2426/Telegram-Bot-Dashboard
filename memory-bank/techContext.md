# Technical Context: Nezuko Dashboard

## Technology Stack

### Core Framework
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.2.0 | UI library with latest features |
| React DOM | 19.2.0 | DOM rendering |
| TypeScript | ~5.9.3 | Type safety and developer experience |
| Vite | 7.2.4 | Build tool, dev server, HMR |

### Routing & Navigation
| Technology | Version | Purpose |
|------------|---------|---------|
| React Router DOM | 7.13.0 | Client-side routing |

### Styling
| Technology | Version | Purpose |
|------------|---------|---------|
| Tailwind CSS | 3.4.19 | Utility-first CSS framework |
| PostCSS | 8.5.6 | CSS processing |
| Autoprefixer | 10.4.23 | Vendor prefix automation |
| tailwindcss-animate | 1.0.7 | Tailwind animation utilities |
| tw-animate-css | 1.4.0 | Animation CSS utilities |

### UI Components
| Technology | Version | Purpose |
|------------|---------|---------|
| shadcn/ui | - | Component library (New York style) |
| Radix UI | Various | Headless UI primitives |
| class-variance-authority | 0.7.1 | Component variant management |
| clsx | 2.1.1 | Conditional class names |
| tailwind-merge | 3.4.0 | Tailwind class deduplication |

### Animation
| Technology | Version | Purpose |
|------------|---------|---------|
| Framer Motion | 12.29.2 | React animation library |

### Forms & Validation
| Technology | Version | Purpose |
|------------|---------|---------|
| React Hook Form | 7.70.0 | Form state management |
| Zod | 4.3.5 | Schema validation |
| @hookform/resolvers | 5.2.2 | Form validation integration |

### Data Visualization
| Technology | Version | Purpose |
|------------|---------|---------|
| Recharts | 2.15.4 | React charting library |

### Date Handling
| Technology | Version | Purpose |
|------------|---------|---------|
| date-fns | 4.1.0 | Date utility library |
| react-day-picker | 9.13.0 | Date picker component |

### Icons
| Technology | Version | Purpose |
|------------|---------|---------|
| Lucide React | 0.562.0 | Icon library |

### Notifications
| Technology | Version | Purpose |
|------------|---------|---------|
| Sonner | 2.0.7 | Toast notifications |

### Additional Components
| Technology | Version | Purpose |
|------------|---------|---------|
| cmdk | 1.1.1 | Command palette |
| embla-carousel-react | 8.6.0 | Carousel component |
| input-otp | 1.4.2 | OTP input component |
| react-resizable-panels | 4.2.2 | Resizable panel layout |
| vaul | 1.1.2 | Drawer component |
| next-themes | 0.4.6 | Theme management utilities |

## Development Tools

### Build & Development
- **Vite**: Fast dev server with HMR, optimized builds
- **@vitejs/plugin-react**: React Fast Refresh support
- **kimi-plugin-inspect-react**: Development inspection tool

### Linting & Code Quality
| Tool | Version | Purpose |
|------|---------|---------|
| ESLint | 9.39.1 | JavaScript/TypeScript linting |
| @eslint/js | 9.39.1 | ESLint core |
| typescript-eslint | 8.46.4 | TypeScript ESLint rules |
| eslint-plugin-react-hooks | 7.0.1 | React Hooks rules |
| eslint-plugin-react-refresh | 0.4.24 | Fast Refresh rules |
| globals | 16.5.0 | Global variable definitions |

### TypeScript Configuration
- **tsconfig.json**: Base configuration
- **tsconfig.app.json**: Application-specific settings
- **tsconfig.node.json**: Node tooling settings

## Project Configuration

### Vite Configuration (`vite.config.ts`)
```typescript
{
  base: './',                    // Relative base URL
  plugins: [
    inspectAttr(),               // React inspection
    react()                      // React plugin
  ],
  resolve: {
    alias: {
      '@': './src'              // Path aliasing
    }
  }
}
```

### Tailwind Configuration (`tailwind.config.js`)
```javascript
{
  darkMode: ['class'],           // Class-based dark mode
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: { /* Custom colors */ },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      },
      boxShadow: {
        neon: '0 0 10px rgba(168, 85, 247, 0.5)',
        glow: '0 0 15px rgba(168, 85, 247, 0.3)'
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(...)' // Grid background
      }
    }
  }
}
```

### shadcn/ui Configuration (`components.json`)
```json
{
  "style": "new-york",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "postcss.config.js",
    "css": "src/index.css",
    "baseColor": "slate",
    "cssVariables": true
  },
  "iconLibrary": "lucide",
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  }
}
```

## CSS Architecture

### Global Styles (`src/index.css`)

#### Font Imports
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap');
```

#### Tailwind Directives
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

#### CSS Variables (Theming)
Dark mode (default):
```css
:root {
  --background: 0 0% 2%;
  --foreground: 0 0% 98%;
  --primary: 270 91% 65%;
  --nezuko-bg: #050505;
  --nezuko-surface: #0a0a0f;
  --text-primary: #ffffff;
  --text-muted: #6b6b7b;
  --accent-purple: #a855f7;
  /* ... more variables */
}
```

Light mode:
```css
.light {
  --background: 0 0% 98%;
  --foreground: 240 10% 3.9%;
  --nezuko-bg: #fafafa;
  --nezuko-surface: #ffffff;
  /* ... light variants */
}
```

### Component Styles
- **Utility-first**: Tailwind classes for most styling
- **CSS Variables**: Dynamic theming support
- **Inline Styles**: Dynamic values (colors, transforms)
- **Canvas API**: Particle background rendering
- **CSS Transitions**: Mobile sidebar animations (not Framer Motion)

## Responsive Design Implementation

### Breakpoints (Tailwind Default)
| Breakpoint | Min Width | Usage |
|------------|-----------|-------|
| sm | 640px | Small tablets |
| md | 768px | Tablets |
| lg | 1024px | Desktop (sidebar breakpoint) |
| xl | 1280px | Large desktop |
| 2xl | 1536px | Extra large screens |

### Key Responsive Classes Used

#### Typography
```css
/* Page headers - responsive sizing */
text-4xl md:text-5xl font-black
```

#### Sidebar
```css
/* Hidden on mobile, visible on desktop */
-translate-x-full lg:translate-x-0

/* Smooth slide animation */
transition-transform duration-300 ease-in-out
```

#### Layout
```css
/* Sidebar margin on desktop only */
lg:ml-64

/* Responsive padding */
p-4 sm:p-6 lg:p-8

/* Top padding for mobile header */
pt-20 lg:pt-8
```

## Package Scripts

```json
{
  "dev": "vite",                    // Start dev server
  "build": "tsc -b && vite build",  // Type check and build
  "lint": "eslint .",               // Run ESLint
  "preview": "vite preview"         // Preview production build
}
```

## Dependencies Analysis

### Production Dependencies (47 total)
- **UI Primitives**: 22 Radix UI packages
- **Animation**: Framer Motion
- **Forms**: React Hook Form, Zod
- **Charts**: Recharts
- **Utilities**: date-fns, clsx, tailwind-merge

### Development Dependencies (18 total)
- **Build**: Vite, TypeScript
- **Styling**: Tailwind CSS, PostCSS
- **Linting**: ESLint ecosystem
- **React**: @vitejs/plugin-react

## Browser Support

### Target Browsers
- Modern evergreen browsers (Chrome, Firefox, Safari, Edge)
- ES2020+ features required
- CSS Grid and Flexbox support required
- CSS Custom Properties (variables) support required

### Polyfills
- None currently included
- May need for older browser support

## Performance Considerations

### Bundle Optimization
- Vite handles code splitting automatically
- Tree-shaking for unused exports
- Asset optimization in production builds

### Runtime Performance
- React 19 Concurrent Features
- Passive event listeners for scroll/mouse
- Canvas uses requestAnimationFrame
- will-change hints for animated elements
- CSS transitions for sidebar (better performance than JS animations)

### Loading Strategy
- Fonts loaded via Google Fonts CDN
- Icons from Lucide (tree-shakeable)
- No heavy external libraries

## Security Considerations

### Current State
- Mock authentication (no real security)
- No API calls to external services
- All data is local/mock

### For Production
- Implement proper JWT handling
- Add CSRF protection
- Sanitize user inputs
- Content Security Policy headers
- HTTPS enforcement

## Development Workflow

### Local Development
1. `npm install` - Install dependencies
2. `npm run dev` - Start dev server (Vite)
3. Open http://localhost:5173 (default)

### Build Process
1. TypeScript compilation (`tsc -b`)
2. Vite bundling and optimization
3. Output to `dist/` directory

### Code Quality
- ESLint for code standards
- TypeScript for type safety
- No testing framework currently configured

## Recent Technical Changes (Feb 2026)

### Sidebar Animation Refactor
- **Before**: Framer Motion `animate={{ x: 0 }}` for sidebar
- **After**: CSS `transition-transform duration-300` with Tailwind classes
- **Reason**: Framer Motion was conflicting with responsive classes

### Mobile Sidebar Implementation
```typescript
// Toggle state controls visibility
const [isMobileOpen, setIsMobileOpen] = useState(false);

// CSS classes handle animation
className={cn(
  "transition-transform duration-300 ease-in-out",
  isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
)}
```

### Typography Standardization
All page headers now use:
```typescript
<h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2">
  Title <span className="gradient-text">Word</span>
</h1>
```
