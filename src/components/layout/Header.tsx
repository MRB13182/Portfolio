import React from 'react';
import { Link } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { usePortfolioData } from '../../context/DataContext';
import { portfolioConfig } from '../../config/portfolio';

export const Header: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();
  const { profile } = usePortfolioData();
  const fullName = profile?.name || portfolioConfig.personal.name;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--divider-subtle)] bg-[var(--surface-glass-tier-3)] backdrop-blur-md">
      <div className="lg-container h-16 flex items-center justify-between gap-4">
        <Link to="/" className="inline-flex items-center gap-2.5 min-w-0">
          <span className="w-9 h-9 rounded-xl bg-[var(--accent-primary)] text-[var(--text-inverse)] font-extrabold text-sm flex items-center justify-center shrink-0">
            MR
          </span>
          <span className="font-bold text-sm sm:text-base tracking-tight text-[var(--text-primary)] truncate">
            {fullName}
          </span>
        </Link>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-glass-tier-2)] text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors cursor-pointer text-xs font-semibold shrink-0"
        >
          {isDark ? (
            <Sun className="w-4 h-4 text-[var(--accent-primary)]" strokeWidth={2} />
          ) : (
            <Moon className="w-4 h-4 text-[var(--accent-primary)]" strokeWidth={2} />
          )}
          <span>{isDark ? 'Light' : 'Dark'}</span>
        </button>
      </div>
    </header>
  );
};
