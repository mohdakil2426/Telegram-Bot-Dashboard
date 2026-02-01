# Product Context: Nezuko Dashboard

## Why This Project Exists

The Nezuko Dashboard was created as a modern, visually striking admin interface for managing Telegram bot operations. It addresses the need for:

1. **Centralized Management**: A single interface to monitor and manage multiple Telegram channels, groups, and bot activities
2. **Real-time Insights**: Visual analytics and statistics to understand bot performance and user engagement
3. **Professional Presentation**: A polished, modern UI that reflects the sophistication of the underlying bot infrastructure
4. **Customization**: Extensive theming options to match user preferences and reduce eye strain during long monitoring sessions

## Problems It Solves

### For Bot Administrators
- **Fragmented Monitoring**: Instead of checking multiple sources, all metrics are in one dashboard
- **Poor Visibility**: Charts and visualizations make trends and anomalies immediately apparent
- **Manual Tracking**: Automated activity logs and statistics replace manual spreadsheet tracking

### For Community Managers
- **Channel Oversight**: Quick view of all managed channels with member counts and status
- **Verification Tracking**: Monitor CAPTCHA and verification success rates
- **Issue Detection**: System logs highlight errors and warnings for quick response

### For System Operators
- **Performance Metrics**: Track active users, command execution rates, and error rates
- **Audit Trail**: Activity logs provide accountability and debugging information
- **System Health**: Visual indicators of overall system status

## How It Should Work

### User Flow

1. **Landing & Authentication**
   - User arrives at login page with animated particle background
   - Enters credentials (mock auth accepts any for demo)
   - Redirected to dashboard on successful login

2. **Dashboard Overview**
   - Animated stat cards show key metrics with trend indicators
   - Area chart displays verification trends over 24 hours
   - Pie chart shows status breakdown (verified/pending/failed)
   - Activity feed scrolls recent events

3. **Navigation**
   - Fixed sidebar with magnetic hover effects on nav items
   - Active route highlighted with indicator line
   - Mobile: Hamburger menu with slide-out drawer (sidebar hidden by default)
   - All navigation labels visible on both desktop and mobile

4. **Analytics Deep-Dive**
   - Detailed metrics cards with change percentages
   - Command usage breakdown with pie chart
   - System logs table with level filtering
   - Engagement charts showing user activity

5. **Channel Management**
   - Grid/list view of all Telegram assets
   - Filter by type (channel/supergroup) and status
   - Visual badges for bot management, verification status
   - Member count with change indicators

6. **Personalization**
   - Settings page for theme preferences
   - Live preview of theme changes
   - **Custom Accent Engine**:
     - 11 Preset Gradient Themes (Cyberpunk, Matrix, Galaxy, etc.)
     - **Custom Color Picker**: Choose any hex color
     - Auto-generated gradients for custom colors
   - Animation and effect toggles (Glassmorphism, Particles)

## User Experience Goals

### Visual Experience
- **Immersive**: Dark theme with subtle animations creates a focused workspace
- **Delightful**: Micro-interactions (magnetic buttons, tilt cards) make UI feel alive
- **Professional**: Clean layouts with consistent spacing and typography
- **Accessible**: High contrast options and reduced motion support

### Interaction Design
- **Responsive**: All interactions provide immediate visual feedback
- **Predictable**: Navigation patterns follow established conventions
- **Efficient**: Common actions are one click away
- **Forgiving**: Clear error states and recovery paths

### Performance Experience
- **Fast**: Pages transition smoothly without jank
- **Fluid**: Animations run at 60fps
- **Reliable**: No layout shifts or unexpected behavior

### Mobile Experience (Added Feb 2026)
- **Adaptive Layout**: Sidebar hidden by default, content takes full width
- **Touch-Friendly**: Large touch targets for mobile interactions
- **Consistent Labels**: All navigation text visible when sidebar is open
- **Smooth Transitions**: Sidebar slides in/out with 300ms animation

## Key User Scenarios

### Scenario 1: Daily Monitoring
> As an admin, I want to quickly check yesterday's verification stats and any system errors, so I can address issues before they escalate.

**Flow**: Login → Dashboard (view stats) → Analytics (check logs) → Done

### Scenario 2: New Channel Setup
> As a community manager, I want to add a new channel to monitoring and verify it's properly configured.

**Flow**: Login → Channels & Groups → Search/Filter → Verify status badges → Settings (if config needed)

### Scenario 3: Performance Review
> As a system operator, I need to generate insights about command usage and user engagement for a weekly report.

**Flow**: Login → Analytics → Review metrics → Check engagement charts → Export data (future)

### Scenario 4: Preference Adjustment
> As a user with light sensitivity, I want to switch to a darker theme and reduce animations.

**Flow**: Login → Settings → Select Dark theme → Disable animations → Changes apply immediately

### Scenario 5: Mobile Dashboard Check (Added Feb 2026)
> As an admin on the go, I want to quickly check stats from my phone without a cumbersome interface.

**Flow**: Login → Dashboard (mobile view) → Tap hamburger → Navigate via sidebar → Sidebar auto-closes on selection

## Design Principles

1. **Dark First**: Default dark theme optimized for long monitoring sessions
2. **Motion with Purpose**: Animations guide attention and provide feedback, not just decoration
3. **Information Hierarchy**: Most important metrics are largest and most prominent
4. **Consistent Language**: Same icons, colors, and patterns used throughout
5. **Progressive Disclosure**: Advanced options available but not overwhelming
6. **Mobile Parity**: Mobile users get the same functionality, just adapted layout

## Typography Consistency (Feb 2026)

All page headers now follow a unified pattern:
- **Font**: `font-black` (900 weight)
- **Size**: `text-4xl` on mobile, `text-5xl` on desktop (`md:text-5xl`)
- **Gradient**: Second word uses `gradient-text` class for visual accent
- **Spacing**: `tracking-tight mb-2` for tight letter spacing and consistent margin

Examples:
- Dashboard **Overview**
- Analytics **Overview**
- Channels & **Groups**
- Appearance **Settings**

## Competitive Differentiation

Unlike generic admin templates, Nezuko Dashboard offers:
- **Anime-inspired aesthetic** (unique branding opportunity)
- **Advanced visual effects** (particles, glass morphism, 3D tilt)
- **Comprehensive theming** (8 accent colors, 3 theme modes, animation controls)
- **Telegram-specific features** (channel/group terminology, verification tracking)
- **Polished mobile experience** (responsive sidebar, adaptive typography)
