# Active Context: Nezuko Dashboard

## Current Work Focus

### Status: Custom Color & Enhancements Complete ✅
The system now supports full custom branding with a Hex/Color Picker dialog, in addition to the gradient presets. Auth state is persisted, and the dashboard has enhanced responsiveness and dynamic effects.

### Recent Changes (February 1, 2026) - Customization Session
- **Custom Color Picker**: Added `Dialog` based picker in `Settings.tsx` allowing arbitrary hex input.
- **Dynamic Gradients**: Implemented `generateGradient()` helper to create harmonious gradients from any custom solid color.
- **Auth Persistence**: Updated `useAuth.tsx` to save state in `localStorage`, preventing logout on refresh.
- **Dynamic Particles**: Enhanced `ParticleBackground.tsx` with autonomous drifting motion ("alive" feel).
- **Smart 404**: `NotFound.tsx` now intelligently redirects based on auth status.
- **Compact UI**: Optimized `Settings.tsx` grid layout for better space utilization.

### Current Priorities
1. ✅ **Custom Color System** (Complete)
2. ✅ **Auth Persistence** (Complete)
3. ✅ **Dynamic Background** (Complete)
4. ✅ **UI Polish** (Premium gradients, compact settings)

## Active Decisions & Considerations

### Architecture Decisions
| Decision | Status | Rationale |
|----------|--------|-----------|
| CSS Variables for accent color | ✅ Implemented | Dynamic theming with `--primary` |
| Custom Color Gradient Generation | ✅ Implemented | Auto-generate complimentary hue-shifted gradients |
| LocalStorage for Auth | ✅ Implemented | Better UX, persists session across reloads |
| Dialog for Color Picker | ✅ Implemented | Keeps main UI clean, progressively reveals complexity |

### Technical Considerations

#### Accent Color Implementation Pattern
```tsx
// In component
const { accentColor, accentGradient, accentId } = useTheme();

// Custom Color Logic
// If accentId === 'custom', accentColor is User's Hex, 
// and accentGradient is dynamically generated via linear-gradient.
```

#### Color Option Values
- **Presets**: 11 curated themes (8 solid-based, 3 Ultra Gradients)
- **Custom**: User-defined Hex + Auto-generated Gradient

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
- `useTheme()` now exposes `customColor` and `accentGradient`.
- Use `bg-primary-gradient` or `style={{ background: accentGradient }}` for premium surfaces.
- Components should check `accentId === 'custom'` only if specific custom logic is needed (rare), otherwise rely on the hooks.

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
- `src/hooks/useTheme.tsx` - Custom color logic, gradient generation
- `src/pages/Settings.tsx` - Custom Color Dialog, compact grid
- `src/hooks/useAuth.tsx` - LocalStorage persistence
- `src/components/ParticleBackground.tsx` - Autonomous motion
- `src/pages/NotFound.tsx` - Smart redirects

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
