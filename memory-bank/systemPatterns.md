# System Patterns: Nezuko Dashboard

## Architecture Overview

The application follows a **component-based architecture** with clear separation of concerns:

```
┌─────────────────────────────────────────────────────────────┐
│                        App.tsx                              │
│  ┌─────────────┐  ┌──────────────┐  ┌─────────────────────┐ │
│  │AuthProvider │  │ ThemeProvider│  │   BrowserRouter     │ │
│  └──────┬──────┘  └──────┬───────┘  └──────────┬──────────┘ │
│         └─────────────────┴─────────────────────┘            │
│                            │                                │
│                    ┌─────────▼──────────┐                   │
│                    │   AppRoutes        │                   │
│                    └─────────┬──────────┘                   │
└──────────────────────────────┼──────────────────────────────┘
                               │
        ┌──────────────────────┼──────────────────────┐
        │                      │                      │
┌───────▼────────┐    ┌────────▼─────────┐   ┌──────▼──────┐
│  PublicRoute   │    │  ProtectedRoute  │   │   Layout    │
│    /login      │    │   /dashboard     │   │  (Sidebar)  │
└────────────────┘    └──────────────────┘   └──────┬──────┘
                                                    │
                               ┌────────────────────┼────────────────────┐
                               │                    │                    │
                        ┌──────▼──────┐    ┌───────▼────────┐   ┌──────▼───────┐
                        │  Dashboard  │    │   Analytics    │   │   Channels   │
                        └─────────────┘    └────────────────┘   └──────────────┘
```

## Key Design Patterns

### 1. Provider Pattern (React Context)

Used for global state management without prop drilling:

**Auth Context** (`hooks/useAuth.tsx`)
```typescript
// Provides: isAuthenticated, user, token, login(), logout()
// Used by: ProtectedRoute, PublicRoute, Login page, Sidebar
```

**Theme Context** (`hooks/useTheme.tsx`)
```typescript
// Provides: theme, resolvedTheme, accentColor, animations, glassEffects
// Used by: All components for styling and behavior
```

### 2. Compound Component Pattern

**DashboardLayout** combines multiple related components:
- Sidebar navigation
- Main content area (via Outlet)
- Background effects (gradient orbs, grid pattern)

### 3. Higher-Order Component Pattern

**PageTransition** wraps page components:
```typescript
<PageTransition>
  <Dashboard />
</PageTransition>
// Adds: Entry/exit animations, route-based keying
```

**ProtectedRoute/PublicRoute** guard routes:
```typescript
<ProtectedRoute>
  <DashboardLayout />
</ProtectedRoute>
// Adds: Authentication checks, redirects
```

### 4. Render Props / Children Pattern

Components accept children for flexible composition:
- `TiltCard` - Wraps any content with 3D tilt effect
- `MagneticButton` - Wraps button content with magnetic hover
- `DashboardLayout` - Renders matched route via Outlet

### 5. Custom Hooks Pattern

**useAuth()** - Authentication state and methods
**useTheme()** - Theme preferences and CSS variable application
**useMobile()** - Mobile breakpoint detection

## Component Hierarchy

### Layout Components
```
DashboardLayout
├── Sidebar
│   ├── MagneticNavItem (for each nav item)
│   ├── ThemeToggle
│   └── UserProfile
├── Background Effects
│   ├── Grid Pattern
│   └── Animated Gradient Orbs
└── Main Content (Outlet)
```

### Page Components
```
Dashboard
├── StatCard (x4)
│   └── TiltCard
│       └── AnimatedCounter
├── Charts
│   ├── AreaChart (verification trends)
│   └── PieChart (status breakdown)
└── ActivityFeed

Analytics
├── StatCard (x3)
├── Charts
│   ├── AreaChart (engagement)
│   └── PieChart (command usage)
└── SystemLogsTable

Channels
├── OverviewCards (x3)
├── FilterBar
└── AssetGrid
    └── AssetCard (xN)
        └── TiltCard

Settings
├── ThemeSelector
│   └── ThemeOption (x3)
├── AccentColorPicker
│   └── AccentColorOption (x8)
└── ToggleSettings
```

## State Management Strategy

### Global State (React Context)
| State | Location | Persistence |
|-------|----------|-------------|
| Auth (user, token) | AuthContext | Memory only (mock) |
| Theme preferences | ThemeContext | localStorage |
| Accent color | ThemeContext | localStorage |
| Animation settings | ThemeContext | localStorage |

### Local State (useState)
- Form inputs (controlled components)
- UI state (hover, expanded, selected)
- Animation states (position, transform)
- Canvas particles (refs for performance)
- Mobile sidebar open/closed state

### Data Flow

```
User Action
    │
    ▼
┌─────────────────┐
│  Event Handler  │
└────────┬────────┘
         │
    ┌────┴────┐
    ▼         ▼
┌────────┐ ┌──────────┐
│  API   │ │  Local   │
│  Call  │ │  State   │
└───┬────┘ └────┬─────┘
    │           │
    ▼           ▼
┌─────────────────────┐
│   Context Update    │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│   Re-render Tree    │
└─────────────────────┘
```

## Animation Architecture

### Animation Layers

1. **Page Level** (PageTransition)
   - Route transitions with AnimatePresence
   - Spring physics for natural motion

2. **Component Level** (Framer Motion)
   - TiltCard: 3D transforms on mouse move
   - MagneticButton: Position tracking with spring
   - Stat cards: Entry animations with stagger

3. **Element Level** (CSS + Framer Motion)
   - Hover states with scale/rotate
   - Glow effects with opacity transitions
   - Gradient animations

4. **Background Level** (Canvas API)
   - ParticleBackground: 60fps particle system
   - Mouse interaction with attraction force
   - Connection lines between nearby particles

5. **Mobile Sidebar** (CSS Transitions)
   - Uses CSS `transition-transform duration-300` instead of Framer Motion
   - Better performance for simple show/hide effects
   - Controlled via `translate-x` classes

### Animation Performance

- **GPU Acceleration**: `will-change-transform`, `transform3d`
- **Passive Listeners**: Scroll and mouse events marked passive
- **RequestAnimationFrame**: Canvas animations use rAF
- **Reduced Motion**: Respects `prefers-reduced-motion`
- **CSS Transitions**: Used for sidebar instead of Framer Motion for simpler effects

## Responsive Design Patterns

### Breakpoint Strategy
- **Mobile First**: Base styles for mobile, `md:` and `lg:` for larger screens
- **lg (1024px)**: Primary breakpoint for desktop vs mobile layout

### Sidebar Responsive Behavior
```typescript
// Mobile (< 1024px): Hidden by default, slides in on toggle
className={cn(
  "fixed w-64 left-0",
  isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
)}
// Desktop (≥ 1024px): Always visible via lg:translate-x-0
```

### Typography Responsive Pattern
```typescript
// All page headers use this pattern
<h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2">
  Page <span className="gradient-text">Title</span>
</h1>
```

### Content Visibility Pattern
```typescript
// Elements that should hide on mobile sidebar when closed:
// Previously: className="hidden lg:block"
// Now: No hidden class - visible when sidebar opens

// Desktop-only elements (like detailed user info when sidebar is collapsed):
// Use: className="hidden lg:block" only for desktop-exclusive content
```

## Theming System

### CSS Custom Properties (Variables)

```css
/* Core theme variables */
--background: 0 0% 2%;           /* Page background */
--foreground: 0 0% 98%;          /* Primary text */
--primary: 270 91% 65%;          /* Accent color (HSL) */
--nezuko-bg: #050505;            /* Custom dark bg */
--nezuko-surface: #0a0a0f;       /* Card backgrounds */
--text-primary: #ffffff;         /* Headings */
--text-muted: #6b6b7b;           /* Secondary text */
```

### Theme Application Flow

```
ThemeProvider
    │
    ├── Load from localStorage (on mount)
    │
    ├── Apply to document.documentElement
    │   ├── Set data-theme attribute
    │   └── Update CSS custom properties
    │
    └── Notify subscribers (re-render)
```

### Dynamic Theming
- Accent colors update CSS variables in real-time
- Theme changes apply instantly without page reload
- Glass effects toggle backdrop-filter
- **Custom Color Engine**:
  - Accepts user Hex input
  - Calculates HSL for CSS variables
  - Generates linear-gradient with hue-shifted complementary color

### Dynamic Accent Color Pattern

The accent color is available in two formats for different use cases:

**1. CSS Variable (HSL) - For Tailwind classes and CSS**
```css
/* Variable holds HSL value like "270 91% 65%" */
--primary: 270 91% 65%;

/* Usage in CSS */
background: hsl(var(--primary));
border-color: hsl(var(--primary) / 0.3);  /* with opacity */

/* Usage in Tailwind */
className="bg-primary text-primary border-primary"
className="bg-primary/20 hover:bg-primary"  /* with opacity */
```

**2. JavaScript Hex Value - For inline styles**
```tsx
const { accentColor } = useTheme(); // Returns "#a855f7"

// Usage with hex opacity suffix (00-FF)
style={{ boxShadow: `0 0 15px ${accentColor}80` }}  // 50% opacity
style={{ background: `${accentColor}25` }}          // ~15% opacity

// Hex opacity reference:
// FF = 100%, 80 = 50%, 66 = 40%, 4D = 30%, 33 = 20%, 1A = 10%
```

**3. Component Usage Patterns**
```tsx
// For class-based styling (preferred):
className="bg-primary/10 text-primary border-primary/20"

// For dynamic glow effects:
style={{ boxShadow: `0 0 30px ${accentColor}66` }}

// For gradient orbs/particles:
background: `radial-gradient(circle, ${accentColor}14 0%, transparent 70%)`
```

**4. Available Accent Colors**
| ID | Name | Type | Description |
|----|------|------|-------------|
| cyberpunk | Cyberpunk | Gradient | Neon Pink #d946ef -> Cyan |
| matrix | Matrix | Gradient | Green #4ade80 -> Lime |
| synthwave | Synthwave | Gradient | Purple #9333ea -> Orange |
| galaxy | Galaxy | Multi-Stop | Indigo -> Purple -> Pink -> Rose |
| volcano | Volcano | Multi-Stop | Gold -> Orange -> Red -> Maroon |
| ... | ... | ... | 7 other presets |
| custom | Custom | Dynamic | User defined Hex + Auto-generated Gradient |

**Note**: Overview cards are intentionally EXCLUDED from accent color changes.

## Routing Structure

```typescript
// Route Configuration
/
├── /login              (PublicRoute)
│
├── /dashboard          (ProtectedRoute)
├── /analytics          (ProtectedRoute)
├── /channels           (ProtectedRoute)
├── /settings           (ProtectedRoute)
│
└── *                   (404 NotFound)
```

### Route Guards
- **PublicRoute**: Redirects to /dashboard if authenticated
- **ProtectedRoute**: Redirects to /login if not authenticated

## Data Patterns

### Mock API Architecture
All data currently comes from `data/mockData.ts`:

```typescript
// Mock API structure
export const mockApi = {
  delay: (ms) => Promise,           // Simulate network latency
  getDashboardStats: () => Promise, // Fetch stats
  getAnalytics: () => Promise,      // Fetch analytics
  getChannels: () => Promise,       // Fetch channel list
}
```

### Type Safety
All data structures defined in `types/index.ts`:
- User types with role enums
- Dashboard stats interfaces
- Chart data point types
- Activity log structures
- Telegram asset types

## File Organization Patterns

### Feature-Based Structure
```
src/
├── components/
│   ├── ui/           # Reusable UI primitives (shadcn)
│   ├── layout/       # Layout-specific components
│   └── *.tsx         # Shared animation components
├── pages/            # Route-level components
├── hooks/            # Custom React hooks
├── data/             # Mock data and API
├── types/            # TypeScript interfaces
└── lib/              # Utility functions
```

### Naming Conventions
- **Components**: PascalCase (e.g., `TiltCard.tsx`)
- **Hooks**: camelCase with 'use' prefix (e.g., `useAuth.tsx`)
- **Utilities**: camelCase (e.g., `utils.ts`)
- **Types**: PascalCase interfaces (e.g., `User`, `DashboardStats`)

## Critical Implementation Paths

### Authentication Flow
1. User submits login form
2. `useAuth.login()` called with credentials
3. Mock API delay simulates network
4. Auth state updated (isAuthenticated: true)
5. User redirected to /dashboard
6. ProtectedRoute allows access

### Theme Change Flow
1. User selects theme in Settings
2. `setTheme()` called in ThemeContext
3. Preference saved to localStorage
4. CSS variables updated on :root
5. Components re-render with new theme

### Page Navigation Flow
1. User clicks nav item
2. React Router handles navigation
3. AnimatePresence triggers exit animation
4. New page mounts with entry animation
5. ParticleBackground continues running

### Mobile Sidebar Toggle Flow
1. User clicks hamburger button
2. `setIsMobileOpen(!isMobileOpen)` called
3. CSS transition animates sidebar position
4. Backdrop overlay appears/disappears
5. Clicking nav item calls `setIsMobileOpen(false)`
