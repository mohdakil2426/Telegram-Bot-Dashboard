# Active Context: Nezuko Dashboard

## Current Work Focus

### Status: Gradient Accent Color Implementation Complete ✅
The system now supports "Hacker/Neon" style gradient themes. `bg-primary-gradient` utility is available and applied to primary UI elements. `Settings.tsx` allows selecting these themes.

### Recent Changes (February 1, 2026) - Gradient Session
- **Theme System**: Refactored `useTheme.tsx` to support IDs and Gradients.
- **Config**: Added `primary-gradient` to `tailwind.config.js`.
- **UI**: Updated `Settings`, `Button`, `Badge`, `MagneticButton` to use gradients.
- **Legacy Support**: Maintained backward compatibility for solid colors.

### Recent Changes (February 1, 2026) - Current Session

#### Dynamic Accent Color Implementation
- **CSS Updates** (`index.css`):
  - `.gradient-text` → Uses `hsl(var(--primary))`
  - `.premium-card` hover → Border, glow, shadows use `--primary`
  - `.bg-grid-animated` → Grid lines use `--primary`
  - `.spotlight` → Glow uses `--primary`
  - `::selection` → Text highlight uses `--primary`
  - `*:focus-visible` → Focus outline uses `--primary`

- **Component Updates**:
  - **Sidebar** → Logo uses `bg-primary`, active nav uses `bg-primary/10 text-primary`, glow uses `--primary`
  - **TiltCard** → Default glow derived from `accentColor` hex value
  - **MagneticButton** → Primary variant uses `bg-primary`, glow uses `accentColor`
  - **ParticleBackground** → Connection lines and mouse glow use `accentColor`
  - **DashboardLayout** → Gradient orbs use `accentColor`

- **Page Updates**:
  - **Login** → Input borders, icons, checkbox, submit button, orbs, form glow, logo, hero glow
  - **Settings** → Theme preview buttons, glow effects
  - **Dashboard** → Activity info type uses `bg-primary`
  - **Channels** → Config button glow uses `--primary`
  - **NotFound** → Logo, 404 text shadow, button glow use `accentColor`

#### Animation Controls (Previous Implementation)
- Global animation toggle with `MotionConfig`
- Reduced motion support
- Particle animation toggle
- Gradient orbs conditional animation

### Previous Changes (February 1, 2026)
- UI Consistency (Typography across all pages)
- Card Design Unification (Shimmer, sparkline, icon styling)
- AnimatedCounter on all pages
- Mobile Sidebar Fixes

### Current Priorities
1. ✅ Dynamic Accent Color (Including overview cards)
2. ✅ Sidebar active/hover states use accent color
3. ✅ Buttons and toggles use accent color
4. ✅ Icons and text use accent color
5. ✅ Glow effects use accent color

## Active Decisions & Considerations

### Architecture Decisions
| Decision | Status | Rationale |
|----------|--------|-----------|
| CSS Variables for accent color | ✅ Implemented | Dynamic theming with `--primary` |
| useTheme hook for accent | ✅ Implemented | Provides both hex and HSL values |
| Tailwind `primary` class | ✅ Implemented | Automatically uses CSS variable |
| Hex suffix for opacity | ✅ Implemented | `${accentColor}25` for 15% opacity |

### Technical Considerations

#### Accent Color Implementation Pattern
```tsx
// In component
const { accentColor } = useTheme(); // Returns hex like "#a855f7"

// In style attribute
style={{ boxShadow: `0 0 15px ${accentColor}80` }}

// In className (uses CSS variable)
className="bg-primary text-primary border-primary"

// In CSS (using HSL variable)
background: hsl(var(--primary) / 0.15);
```

#### Color Option Values
| Name | Hex | HSL |
|------|-----|-----|
| Purple (default) | #a855f7 | 270 91% 65% |
| Blue | #3b82f6 | 217 91% 60% |
| Green | #22c55e | 142 76% 45% |
| Amber | #f59e0b | 38 92% 50% |
| Red | #ef4444 | 0 84% 60% |
| Pink | #ec4899 | 330 81% 60% |
| Cyan | #06b6d4 | 189 94% 43% |
| Orange | #f97316 | 25 95% 53% |

## Next Steps (When Development Resumes)

### High Priority
1. **Backend Integration**: Replace mock data with real backend endpoints
2. **Error Handling**: Add error boundaries and better error states
3. **Testing**: Implement unit and integration tests

### Medium Priority
1. **PWA Features**: Add service worker, manifest, offline support
2. **i18n**: Internationalization for multiple languages
3. **Advanced Analytics**: Date range selection, data export

### Low Priority
1. **User Management**: CRUD operations for users
2. **Notifications**: Real-time updates via WebSocket
3. **Mobile App**: Consider React Native version

## Important Patterns & Preferences

### Accent Color Best Practices
- Use `text-primary`, `bg-primary`, `border-primary` for Tailwind classes
- Use `hsl(var(--primary))` in CSS for HSL-based colors
- Use `${accentColor}XX` in JS for hex with opacity suffix (00-FF)
- Never hardcode purple/blue colors - always use accent color system
- Overview cards now use accent color (Aggressive consistency)

### Code Style Preferences
- Use functional components with hooks
- Prefer composition over inheritance
- Keep components small and focused
- Use TypeScript strictly (no `any` types)

### File Organization
- Group by feature (pages, components, hooks)
- Keep related files close together
- Use index.ts for clean imports
- Path aliasing (@/) for all imports

## Environment Notes

### Development Environment
- **OS**: Windows 11
- **Node**: Using npm
- **Package Manager**: npm
- **Port**: 5173 (Vite default)

### Project Location
```
c:/Users/akila/OneDrive/Desktop/NewDashboardUi/Version-6/app
```

### Recently Modified Files
- `src/index.css` - Accent color CSS variables
- `src/components/layout/Sidebar.tsx` - Logo and nav accent colors
- `src/components/TiltCard.tsx` - Dynamic glow color
- `src/components/MagneticButton.tsx` - Glow effect accent color
- `src/components/ParticleBackground.tsx` - Connection lines accent
- `src/components/layout/DashboardLayout.tsx` - Gradient orbs accent
- `src/pages/Login.tsx` - All purple colors replaced
- `src/pages/Settings.tsx` - Preview buttons accent
- `src/pages/Dashboard.tsx` - Activity info type accent
- `src/pages/Channels.tsx` - Button glow accent
- `src/pages/NotFound.tsx` - 404 text shadow accent

## Communication Notes

### For Future Sessions
1. Always read ALL Memory Bank files first
2. Check activeContext.md for current state
3. Review progress.md for known issues
4. Accent color system uses both CSS vars and JS hex values
5. Overview cards now use accent color

### Key Implementation Details
- `--primary` CSS variable holds HSL value (e.g., "270 91% 65%")
- `accentColor` from useTheme() returns hex (e.g., "#a855f7")
- Use `hsl(var(--primary) / opacity)` for CSS
- Use `${accentColor}XX` for JS (XX = hex opacity like 80 for 50%)
