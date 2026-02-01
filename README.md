<div align="center">

# 🌸 Nezuko Dashboard

### A Modern, Anime-Inspired Admin Dashboard for Telegram Bot Management

[![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

<p align="center">
  <strong>✨ Cyberpunk Aesthetics • 🎨 8 Accent Colors • 🎬 60fps Animations • 📊 Real-time Analytics</strong>
</p>

---

[Features](#-features) •
[Demo](#-demo) •
[Installation](#-installation) •
[Tech Stack](#-tech-stack) •
[Project Structure](#-project-structure) •
[Theming](#-theming) •
[Contributing](#-contributing)

</div>

---

## 🎯 Overview

**Nezuko Dashboard** is a premium, production-ready admin interface designed for managing Telegram bot operations, channel administration, and analytics monitoring. Built with modern React patterns and featuring stunning visual effects inspired by anime aesthetics.

### Why Nezuko Dashboard?

- 🎨 **Visually Stunning** - Cyberpunk-inspired design with glassmorphism, particles, and 3D effects
- ⚡ **Blazing Fast** - Built on Vite with sub-second HMR and optimized production builds
- 🔒 **Type-Safe** - Full TypeScript implementation with strict mode enabled
- ♿ **Accessible** - WCAG compliant with keyboard navigation and reduced motion support
- 📱 **Responsive** - Mobile-first design that works on all devices
- 🎛️ **Customizable** - 8 accent colors, 3 theme modes, and animation controls

---

## ✨ Features

### 🏠 Dashboard
- **Real-time Statistics** - Monitor total groups, active channels, verifications, and success rates
- **Interactive Charts** - Area charts for trends and pie charts for status breakdown
- **Activity Feed** - Live stream of recent events and actions
- **Animated Counters** - Smooth number transitions with trend indicators

### 📊 Analytics
- **Performance Metrics** - Active users, command execution rates, and error tracking
- **Engagement Charts** - Visualize user activity patterns over time
- **System Logs** - Filterable log viewer with severity levels (info, warning, error)
- **Command Usage** - Breakdown of most-used bot commands

### 📺 Channel Management
- **Asset Overview** - Grid/list view of all Telegram channels and supergroups
- **Status Tracking** - Active, restricted, and archived status badges
- **Smart Filtering** - Filter by type, status, and search by name
- **Member Analytics** - Track member counts with change indicators

### ⚙️ Settings
- **Theme Modes** - Dark, Light, and System preference detection
- **Accent Colors** - 8 beautiful color options (Purple, Pink, Blue, Cyan, Green, Orange, Rose, Violet)
- **Animation Controls** - Toggle animations, glass effects, and reduced motion
- **Instant Preview** - See changes applied in real-time

### 🎬 Visual Effects
- **Particle Background** - Interactive canvas-based particle system
- **3D Tilt Cards** - Perspective-aware cards that follow cursor movement
- **Magnetic Buttons** - Buttons that attract to your cursor with spring physics
- **Page Transitions** - Smooth route transitions with Framer Motion

---

## 🖥️ Demo

### Dashboard View
The main dashboard provides an at-a-glance overview of your Telegram bot's performance with animated stat cards and interactive charts.

### Theme Customization
Switch between dark and light modes, choose from 8 accent colors, and control animation preferences - all with instant live preview.

---

## 🚀 Installation

### Prerequisites

- **Node.js** 18.0 or higher
- **npm** 9.0+ or **yarn** 1.22+

### Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/nezuko-dashboard.git

# Navigate to project directory
cd nezuko-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

The development server will start at `http://localhost:5173`

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint for code quality |

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview the build
npm run preview
```

The production build will be output to the `dist/` directory.

---

## 🛠️ Tech Stack

### Core Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| [React](https://react.dev/) | 19.2.0 | UI Library with latest concurrent features |
| [TypeScript](https://www.typescriptlang.org/) | 5.9.3 | Static type checking |
| [Vite](https://vitejs.dev/) | 7.2.4 | Next-gen build tool with instant HMR |
| [React Router](https://reactrouter.com/) | 7.13.0 | Client-side routing |

### Styling & UI

| Technology | Purpose |
|------------|---------|
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first CSS framework |
| [shadcn/ui](https://ui.shadcn.com/) | Re-usable component library (40+ components) |
| [Radix UI](https://www.radix-ui.com/) | Headless, accessible UI primitives |
| [Lucide React](https://lucide.dev/) | Beautiful icon library |

### Animation & Visualization

| Technology | Purpose |
|------------|---------|
| [Framer Motion](https://www.framer.com/motion/) | Production-ready animation library |
| [Recharts](https://recharts.org/) | Composable charting library |
| Canvas API | Custom particle background system |

### Forms & Validation

| Technology | Purpose |
|------------|---------|
| [React Hook Form](https://react-hook-form.com/) | Performant form handling |
| [Zod](https://zod.dev/) | TypeScript-first schema validation |

---

## 📁 Project Structure

```
nezuko-dashboard/
├── 📁 src/
│   ├── 📁 components/
│   │   ├── 📁 ui/              # 53 shadcn/ui components
│   │   ├── 📁 layout/          # Layout components
│   │   │   ├── DashboardLayout.tsx
│   │   │   └── Sidebar.tsx
│   │   ├── MagneticButton.tsx  # Magnetic hover effect
│   │   ├── PageTransition.tsx  # Route animations
│   │   ├── ParticleBackground.tsx # Canvas particles
│   │   └── TiltCard.tsx        # 3D tilt effect
│   │
│   ├── 📁 pages/
│   │   ├── Login.tsx           # Authentication page
│   │   ├── Dashboard.tsx       # Main dashboard
│   │   ├── Analytics.tsx       # Analytics & logs
│   │   ├── Channels.tsx        # Channel management
│   │   ├── Settings.tsx        # User preferences
│   │   └── NotFound.tsx        # 404 page
│   │
│   ├── 📁 hooks/
│   │   ├── useAuth.tsx         # Authentication context
│   │   ├── useTheme.tsx        # Theme management
│   │   └── use-mobile.ts       # Responsive breakpoints
│   │
│   ├── 📁 data/
│   │   └── mockData.ts         # Mock API data
│   │
│   ├── 📁 types/
│   │   └── index.ts            # TypeScript interfaces
│   │
│   ├── 📁 lib/
│   │   └── utils.ts            # Utility functions
│   │
│   ├── App.tsx                 # Root component
│   ├── main.tsx                # Entry point
│   └── index.css               # Global styles & theme
│
├── 📁 memory-bank/             # Project documentation
├── 📁 dist/                    # Production build
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── tsconfig.json
```

---

## 🎨 Theming

### Theme Modes

| Mode | Description |
|------|-------------|
| 🌙 **Dark** | Default cyberpunk dark theme (optimized for long sessions) |
| ☀️ **Light** | Clean light theme for bright environments |
| 💻 **System** | Automatically matches your OS preference |

### Accent Colors

Choose from 8 carefully curated accent colors:

| Color | Hex | Preview |
|-------|-----|---------|
| 💜 Purple (Default) | `#a855f7` | Primary brand color |
| 💗 Pink | `#ec4899` | Soft and vibrant |
| 💙 Blue | `#3b82f6` | Professional and calm |
| 🩵 Cyan | `#06b6d4` | Fresh and modern |
| 💚 Green | `#22c55e` | Natural and positive |
| 🧡 Orange | `#f97316` | Warm and energetic |
| 🩷 Rose | `#f43f5e` | Bold and passionate |
| 💟 Violet | `#8b5cf6` | Deep and mysterious |

### CSS Custom Properties

The theming system uses CSS custom properties for dynamic updates:

```css
:root {
  --background: 0 0% 2%;
  --foreground: 0 0% 98%;
  --primary: 270 91% 65%;
  --nezuko-bg: #050505;
  --nezuko-surface: #0a0a0f;
  /* ... and more */
}
```

---

## 🏗️ Architecture

### State Management

- **React Context** for global state (Auth, Theme)
- **Local State** for UI interactions
- **localStorage** for preference persistence

### Data Flow

```
User Action → Event Handler → API Call/State Update → Context Update → Re-render
```

### Animation Layers

1. **Page Level** - Route transitions with AnimatePresence
2. **Component Level** - Framer Motion for interactive elements
3. **Element Level** - CSS transitions for hover states
4. **Background Level** - Canvas API for particle system

---

## 🔐 Authentication

The dashboard includes a mock authentication system:

- **Login Page** with animated particle background
- **Protected Routes** with automatic redirects
- **Session Management** via React Context

> ⚠️ **Note**: Current authentication is mock-only. For production, integrate with your backend API.

---

## 📱 Responsive Design

The dashboard is built mobile-first and works seamlessly across all devices:

| Breakpoint | Description |
|------------|-------------|
| `sm` (640px) | Mobile devices |
| `md` (768px) | Tablets |
| `lg` (1024px) | Laptops |
| `xl` (1280px) | Desktops |
| `2xl` (1536px) | Large displays |

### Mobile Features
- Collapsible sidebar with hamburger menu
- Touch-friendly interaction targets
- Optimized card layouts
- Gesture support

---

## ♿ Accessibility

Nezuko Dashboard follows WCAG 2.1 guidelines:

- ✅ Keyboard navigation support
- ✅ ARIA labels and roles
- ✅ Focus indicators
- ✅ Reduced motion preference (`prefers-reduced-motion`)
- ✅ High contrast color ratios
- ✅ Screen reader friendly

---

## 🚧 Roadmap

### Coming Soon

- [ ] 🔌 Backend API integration
- [ ] 🔐 JWT authentication
- [ ] 🧪 Testing suite (Vitest + Playwright)
- [ ] 🌐 Internationalization (i18n)
- [ ] 📲 PWA support
- [ ] 🔔 Real-time notifications (WebSocket)
- [ ] 📤 Data export (CSV/Excel)

### Future Considerations

- [ ] React Native mobile app
- [ ] Advanced analytics with custom date ranges
- [ ] User management (CRUD operations)
- [ ] Role-based access control

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Style

- Use TypeScript strict mode
- Follow ESLint configuration
- Use functional components with hooks
- Keep components small and focused

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Design inspired by **Nezuko Kamado** from Demon Slayer
- UI Components powered by [shadcn/ui](https://ui.shadcn.com/)
- Icons by [Lucide](https://lucide.dev/)
- Animations with [Framer Motion](https://www.framer.com/motion/)

---

<div align="center">

**Made with 💜 and lots of ☕**

[⬆ Back to Top](#-nezuko-dashboard)

</div>
