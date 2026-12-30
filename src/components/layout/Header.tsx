import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Moon } from '@phosphor-icons/react';
import { motion } from 'motion/react';
import { usePortfolioData } from '../../context/DataContext';
import { useTheme } from '../../context/ThemeContext';
import { portfolioConfig } from '../../config/portfolio';

const DESKTOP_NAV = [
  { label: 'Home', to: '/', match: (p: string) => p === '/' || p === '/home' },
  { label: 'About', to: '/about', match: (p: string) => p.startsWith('/about') },
  { label: 'Skills', to: '/skills', match: (p: string) => p.startsWith('/skills') },
  { label: 'Projects', to: '/projects', match: (p: string) => p.startsWith('/projects') },
  { label: 'Contact', to: '/contact', match: (p: string) => p.startsWith('/contact') },
];

export const Header: React.FC = () => {
  const { profile } = usePortfolioData();
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const fullName = profile?.name || portfolioConfig.personal.name;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className="sticky top-0 z-40 w-full px-3 sm:px-5 pt-3 sm:pt-4 pointer-events-none"
      style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top, 0px))' }}
    >
      <div
        className={`pointer-events-auto max-w-[1120px] mx-auto h-13 sm:h-14 px-2.5 sm:px-3.5 rounded-full flex items-center justify-between gap-3 lg-floating-nav ${
          scrolled ? 'lg-floating-nav-scrolled' : ''
        }`}
      >
        {/* Left: Compact Logo & Name */}
        <Link to="/" className="inline-flex items-center gap-2 min-w-0 group pl-0.5">
          <span
            className="w-8 h-8 rounded-[10px] text-white font-semibold text-[12px] tracking-tight flex items-center justify-center shrink-0 shadow-[var(--shadow-button-primary)] transition-transform duration-150 ease-out group-hover:scale-[1.04]"
            style={{ background: 'var(--accent-gradient)', fontFamily: 'var(--font-display)' }}
          >
            MR
          </span>
          <span
            className="font-semibold text-[13.5px] sm:text-[14px] tracking-tight text-[var(--text-primary)] truncate"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {fullName}
          </span>
        </Link>

        {/* Center: Desktop Navigation Links */}
        <nav
          aria-label="Desktop navigation"
          className="hidden md:flex items-center gap-0.5"
        >
          {DESKTOP_NAV.map((item) => {
            const active = item.match(location.pathname);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`relative px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors duration-150 ease-out ${
                  active
                    ? 'text-[var(--accent-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="header-active-pill"
                    transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
                    className="absolute inset-0 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Icon-only Theme Toggle (no text, no Resume button) */}
        <motion.button
          type="button"
          onClick={toggleTheme}
          whileTap={{ scale: 0.93 }}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Light mode' : 'Dark mode'}
          className="w-9 h-9 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-primary)] text-[var(--accent-primary)] inline-flex items-center justify-center shrink-0 hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)] transition-colors duration-150 ease-out cursor-pointer"
        >
          {isDark ? (
            <Sun size={18} weight="regular" />
          ) : (
            <Moon size={18} weight="regular" />
          )}
        </motion.button>
      </div>
    </header>
  );
};
