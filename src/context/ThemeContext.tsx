import React, { createContext, useContext, useEffect, useState } from 'react';
import { ThemeMode } from '../types';

interface ThemeContextType {
  theme: ThemeMode;
  isDark: boolean;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  isLowPowerMode: boolean;
  toggleLowPowerMode: () => void;
  setLowPowerMode: (enabled: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = 'app_portfolio_theme';
const LEGACY_THEME_KEY = 'app_portfolio_visual_theme';
const LOW_POWER_KEY = 'app_portfolio_low_power';

function readInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
    const legacy = localStorage.getItem(LEGACY_THEME_KEY);
    if (legacy === 'dark' || legacy === 'neon') {
      return 'dark';
    }
    if (legacy === 'light' || legacy === 'lavender') {
      return 'light';
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Fallback cleanly if storage is unavailable
  }
  return 'light';
}

function readInitialLowPower(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const saved = localStorage.getItem(LOW_POWER_KEY);
    if (saved !== null) {
      return saved === 'true';
    }
    const prefersReducedTransparency = window.matchMedia('(prefers-reduced-transparency: reduce)').matches;
    const isLowSpecMobile =
      typeof navigator !== 'undefined' &&
      (navigator.hardwareConcurrency || 8) <= 4 &&
      window.matchMedia('(max-width: 768px)').matches;
    return prefersReducedTransparency || isLowSpecMobile;
  } catch {
    return false;
  }
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(readInitialTheme);
  const [isLowPowerMode, setIsLowPowerModeState] = useState<boolean>(readInitialLowPower);

  const isDark = theme === 'dark';

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-lavender', 'theme-neon', 'light', 'dark');
    root.classList.add(theme);
    root.setAttribute('data-theme', theme);
    root.removeAttribute('data-visual-theme');
    root.style.colorScheme = theme;

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
      localStorage.removeItem(LEGACY_THEME_KEY);
    } catch {
      // Theme still applies for this session when storage is unavailable
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    if (isLowPowerMode) {
      root.classList.add('low-power-mode');
      root.setAttribute('data-low-power', 'true');
    } else {
      root.classList.remove('low-power-mode');
      root.removeAttribute('data-low-power');
    }
    try {
      localStorage.setItem(LOW_POWER_KEY, String(isLowPowerMode));
    } catch {
      // Low-power preference still applies for this session
    }
  }, [isLowPowerMode]);

  const setTheme = (nextTheme: ThemeMode) => {
    setThemeState(nextTheme === 'dark' ? 'dark' : 'light');
  };

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleLowPowerMode = () => {
    setIsLowPowerModeState((prev) => !prev);
  };

  const setLowPowerMode = (enabled: boolean) => {
    setIsLowPowerModeState(enabled);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDark,
        setTheme,
        toggleTheme,
        isLowPowerMode,
        toggleLowPowerMode,
        setLowPowerMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
