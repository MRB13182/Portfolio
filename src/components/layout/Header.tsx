import React from 'react';
import { Link } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'motion/react';
import { usePortfolioData } from '../../context/DataContext';
import { useTheme } from '../../context/ThemeContext';
import { portfolioConfig } from '../../config/portfolio';

export const Header: React.FC = () => {
  const { profile } = usePortfolioData();
  const { isDark, toggleTheme } = useTheme();
  const fullName = profile?.name || portfolioConfig.personal.name;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border-subtle)] bg-[var(--surface-glass-tier-1)] backdrop-blur-md transition-colors duration-300">
      <div className="lg-container h-16 flex items-center justify-between gap-4">
        <Link to="/" className="inline-flex items-center gap-2.5 min-w-0 group">
          <span
            className="w-9 h-9 rounded-xl text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-[var(--shadow-button-primary)] transition-transform duration-200 group-hover:scale-105"
            style={{ background: 'var(--accent-gradient)' }}
          >
            MR
          </span>
          <span className="font-bold text-sm sm:text-base tracking-tight text-[var(--text-primary)] truncate">
            {fullName}
          </span>
        </Link>

        <motion.button
          type="button"
          onClick={toggleTheme}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.92, rotate: 12 }}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          className="w-10 h-10 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--accent-primary)] inline-flex items-center justify-center shrink-0 hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft-strong)] transition-colors cursor-pointer"
        >
          {isDark ? (
            <Sun className="w-[18px] h-[18px]" strokeWidth={2} />
          ) : (
            <Moon className="w-[18px] h-[18px]" strokeWidth={2} />
          )}
        </motion.button>
      </div>
    </header>
  );
};
