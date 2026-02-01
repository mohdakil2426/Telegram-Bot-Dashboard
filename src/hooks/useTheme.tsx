import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

type Theme = 'dark' | 'light' | 'system';
type AccentColor = '#a855f7' | '#3b82f6' | '#22c55e' | '#f59e0b' | '#ef4444' | '#ec4899' | '#06b6d4' | '#f97316';

interface ThemeContextType {
  theme: Theme;
  resolvedTheme: 'dark' | 'light';
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  accentColor: AccentColor;
  setAccentColor: (color: AccentColor) => void;
  animations: boolean;
  setAnimations: (enabled: boolean) => void;
  glassEffects: boolean;
  setGlassEffects: (enabled: boolean) => void;
  reducedMotion: boolean;
  setReducedMotion: (enabled: boolean) => void;
  particles: boolean;
  setParticles: (enabled: boolean) => void;
  particleDensity: number;
  setParticleDensity: (density: number) => void;
}

const ACCENT_COLORS: Record<AccentColor, { hsl: string; hex: string }> = {
  '#a855f7': { hsl: '270 91% 65%', hex: '#a855f7' },
  '#3b82f6': { hsl: '217 91% 60%', hex: '#3b82f6' },
  '#22c55e': { hsl: '142 71% 45%', hex: '#22c55e' },
  '#f59e0b': { hsl: '38 92% 50%', hex: '#f59e0b' },
  '#ef4444': { hsl: '0 84% 60%', hex: '#ef4444' },
  '#ec4899': { hsl: '330 81% 60%', hex: '#ec4899' },
  '#06b6d4': { hsl: '187 94% 43%', hex: '#06b6d4' },
  '#f97316': { hsl: '24 95% 53%', hex: '#f97316' },
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('dark');
  const [resolvedTheme, setResolvedTheme] = useState<'dark' | 'light'>('dark');
  const [accentColor, setAccentColorState] = useState<AccentColor>('#a855f7');
  const [animations, setAnimationsState] = useState(true);
  const [glassEffects, setGlassEffectsState] = useState(true);
  const [reducedMotion, setReducedMotionState] = useState(false);
  const [particles, setParticlesState] = useState(true);
  const [particleDensity, setParticleDensityState] = useState(50);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load preferences from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('nezuko-theme') as Theme;
    const savedAccent = localStorage.getItem('nezuko-accent') as AccentColor;
    const savedAnimations = localStorage.getItem('nezuko-animations');
    const savedGlass = localStorage.getItem('nezuko-glass');
    const savedReducedMotion = localStorage.getItem('nezuko-reduced-motion');
    const savedParticles = localStorage.getItem('nezuko-particles');
    const savedParticleDensity = localStorage.getItem('nezuko-particle-density');
    
    if (savedTheme && ['dark', 'light', 'system'].includes(savedTheme)) {
      setThemeState(savedTheme);
    }
    if (savedAccent && ACCENT_COLORS[savedAccent]) {
      setAccentColorState(savedAccent);
    }
    if (savedAnimations !== null) setAnimationsState(savedAnimations === 'true');
    if (savedGlass !== null) setGlassEffectsState(savedGlass === 'true');
    if (savedReducedMotion !== null) setReducedMotionState(savedReducedMotion === 'true');
    if (savedParticles !== null) setParticlesState(savedParticles === 'true');
    if (savedParticleDensity !== null) setParticleDensityState(parseInt(savedParticleDensity, 10) || 50);
    
    setIsInitialized(true);
  }, []);

  // Apply theme changes immediately
  useEffect(() => {
    if (!isInitialized) return;
    
    const root = document.documentElement;
    
    // Determine effective theme
    let effectiveTheme: 'dark' | 'light';
    
    if (theme === 'system') {
      effectiveTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } else {
      effectiveTheme = theme;
    }
    
    setResolvedTheme(effectiveTheme);
    
    // Apply theme class
    if (effectiveTheme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    
    localStorage.setItem('nezuko-theme', theme);
  }, [theme, isInitialized]);

  // Apply accent color immediately
  useEffect(() => {
    if (!isInitialized) return;
    
    const root = document.documentElement;
    const colorData = ACCENT_COLORS[accentColor];
    
    if (colorData) {
      // Set all CSS variables that use primary color
      root.style.setProperty('--primary', colorData.hsl);
      root.style.setProperty('--ring', colorData.hsl);
      root.style.setProperty('--sidebar-primary', colorData.hsl);
      root.style.setProperty('--sidebar-ring', colorData.hsl);
      
      // Also set a custom property for direct hex access
      root.style.setProperty('--accent-hex', colorData.hex);
    }
    
    localStorage.setItem('nezuko-accent', accentColor);
  }, [accentColor, isInitialized]);

  // Apply animation preferences immediately
  useEffect(() => {
    if (!isInitialized) return;
    
    const root = document.documentElement;
    
    // Reduced Motion - disables all animations
    if (reducedMotion) {
      root.classList.add('reduce-motion');
    } else {
      root.classList.remove('reduce-motion');
    }
    
    // Glass Effects - removes backdrop blur
    if (!glassEffects) {
      root.classList.add('no-glass');
    } else {
      root.classList.remove('no-glass');
    }
    
    // Animations toggle - adds/removes animation classes
    if (!animations) {
      root.classList.add('no-animations');
    } else {
      root.classList.remove('no-animations');
    }
    
    localStorage.setItem('nezuko-animations', animations.toString());
    localStorage.setItem('nezuko-glass', glassEffects.toString());
    localStorage.setItem('nezuko-reduced-motion', reducedMotion.toString());
  }, [animations, glassEffects, reducedMotion, isInitialized]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  const toggleTheme = () => {
    setThemeState(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const setAccentColor = (color: AccentColor) => {
    setAccentColorState(color);
  };

  const setAnimations = (enabled: boolean) => {
    setAnimationsState(enabled);
  };

  const setGlassEffects = (enabled: boolean) => {
    setGlassEffectsState(enabled);
  };

  const setReducedMotion = (enabled: boolean) => {
    setReducedMotionState(enabled);
  };

  const setParticles = (enabled: boolean) => {
    setParticlesState(enabled);
    localStorage.setItem('nezuko-particles', enabled.toString());
  };

  const setParticleDensity = (density: number) => {
    setParticleDensityState(density);
    localStorage.setItem('nezuko-particle-density', density.toString());
  };

  return (
    <ThemeContext.Provider value={{
      theme,
      resolvedTheme,
      setTheme,
      toggleTheme,
      accentColor,
      setAccentColor,
      animations,
      setAnimations,
      glassEffects,
      setGlassEffects,
      reducedMotion,
      setReducedMotion,
      particles,
      setParticles,
      particleDensity,
      setParticleDensity,
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within an ThemeProvider');
  }
  return context;
}
