<div align="center">

# 🌸 Nezuko Dashboard v6

### A Modern, Anime-Inspired Admin Dashboard for Telegram Bot Management

[![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)
[![GitHub Repo](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/mohdakil2426/Telegram-Bot-Dashboard)

<p align="center">
  <strong>✨ Enterprise-Grade Architecture • 🎨 8 Dynamic Accents • 🚀 60fps Framer Motion • 💎 Glassmorphism UI</strong>
</p>

---

[Features](#-features) •
[Installation](#-installation) •
[Architecture](#-architecture) •
[Theming](#-theming) •
[Contributing](#-contributing)

</div>

---

## 🎯 Overview

**Nezuko Dashboard** redefines the admin experience by merging high-performance engineering with distinct, anime-inspired aesthetics. Designed for scalability and user engagement, it serves as a robust foundation for managing Telegram bot operations, community analytics, and complex data visualizations.

Unlike generic dashboards, Nezuko offers a deeply immersive experience with **interactive particle backgrounds**, **physics-based UI interactions**, and a **fully customizable theming engine**—all while maintaining strict type safety and accessibility standards.

---

## ✨ Key Features

### 🚀 Core Experience
-   **Cyberpunk Aesthetics**: A visual language built on glassmorphism, neon accents, and subtle motion.
-   **High-Performance Rendering**: Built on Vite with React 19 concurrent features for sub-second load times.
-   **Fluid Animations**: Orchestrated `framer-motion` transitions for a premium, "app-like" feel.
-   **Responsive & Adaptive**: Mobile-first architecture that scales elegantly from phones to 4K displays.

### 📊 Powerful Analytics
-   **Real-time Metrics**: Live data streams for active channels, user growth, and system health.
-   **Rich Visualizations**: Interactive Recharts integrations for trend analysis and distribution.
-   **Granular Logging**: Filterable system logs with severity classification (Info, Warning, Error).

### 🛠️ Advanced Customization
-   **Theming Engine**: Toggle between **Dark**, **Light**, and **System** modes instantly.
-   **Dynamic Accents**: Choose from 8 curated accent colors (Purple, Pink, Blue, Cyan, Green, Orange, Rose, Violet) that ripple through the entire app.
-   **Accessibility Controls**: Dedicate settings for reduced motion and high contrast adjustments.

---

## 🚀 Getting Started

### Prerequisites
-   **Node.js** 18.x or higher
-   **npm** 9.0+ or **yarn** 1.22+

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/mohdakil2426/Telegram-Bot-Dashboard.git
    cd Telegram-Bot-Dashboard
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Start the development server**
    ```bash
    npm run dev
    ```
    Access the app at `http://localhost:5173`.

### Production Build

Create an optimized, type-checked production build:

```bash
npm run build
npm run preview
```

---

## 🏗️ Technical Architecture

This project follows a **Fractal / Domain-Driven** directory structure to ensure maintainability at scale.

```
src/
├── components/          # Shared Design System
│   ├── ui/             # Atomic components (shadcn/ui)
│   ├── layout/         # Page wrappers & navigational shells
│   └── ...             # Feature-agnostic reusable blocks (TiltCard, PageHeader)
├── pages/              # Route views (Dashboard, Analytics, Channels)
├── hooks/              # Custom React hooks (useTheme, useAuth)
├── lib/                # Utilities & helper definitions
├── types/              # Static TypeScript definitions
└── data/               # Mock data & API service layers
```

### Stack Highlights
*   **Framework**: React 19 + TypeScript
*   **Build Tool**: Vite (SWC)
*   **Styling**: Tailwind CSS + CSS Variables for dynamic themes
*   **UI Primitives**: Radix UI (Headless accessibility)
*   **State**: React Context API + Local Storage persistence
*   **Icons**: Lucide React

---

## 🎨 Design System

Our design system is built on consistency and "wow" factors:

| Feature | Description |
| :--- | :--- |
| **Glassmorphism** | Used heavily in cards and overlays to create depth and hierarchy. |
| **Micro-Interactions** | Buttons and cards react to cursor position using magnetic physics. |
| **Typography** | Clean, sans-serif fonts optimized for readability in data-dense views. |

### Available Accent Themes
The dashboard includes a predefined palette accessible via the **Settings** page:
*   `Purple` (Default)
*   `Pink` / `Rose`
*   `Blue` / `Cyan` / `Violet`
*   `Green` / `Orange`

---

## 🤝 Contributing

We welcome contributions! Please follow these steps to ensure code quality:

1.  **Fork & Clone**: Create your own copy of the repository.
2.  **Branch**: Create a feature branch (`git checkout -b feature/amazing-feature`).
3.  **Commit**: Use descriptive commit messages.
4.  **Lint**: Run `npm run lint` locally to ensure no style regressions.
5.  **Push & PR**: Open a Pull Request with a clear description of your changes.

---

<div align="center">

**[License](LICENSE)** • **[Issues](https://github.com/mohdakil2426/Telegram-Bot-Dashboard/issues)**

Made with 💜 by **Mohammad Akil**

</div>
