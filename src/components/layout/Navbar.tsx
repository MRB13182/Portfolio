import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  User,
  Briefcase,
  Mail,
  LayoutGrid,
  Code2,
  Clock,
  FileText,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

const PRIMARY_ITEMS = [
  { label: 'Home', to: '/', icon: Home, match: (p: string) => p === '/' || p === '/home' },
  { label: 'About', to: '/about', icon: User, match: (p: string) => p.startsWith('/about') },
  { label: 'Projects', to: '/projects', icon: Briefcase, match: (p: string) => p.startsWith('/projects') },
  { label: 'Contact', to: '/contact', icon: Mail, match: (p: string) => p.startsWith('/contact') },
];

const SECONDARY_ITEMS = [
  { label: 'Skills', to: '/skills', icon: Code2, description: 'Technical stack & tools' },
  { label: 'Experience', to: '/experience', icon: Clock, description: 'Roles & career timeline' },
  { label: 'Resume', to: '/resume', icon: FileText, description: 'Interactive A4 CV builder' },
];

export const Navbar: React.FC = () => {
  const location = useLocation();
  const [moreOpen, setMoreOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  const isSecondaryActive = SECONDARY_ITEMS.some((item) => location.pathname.startsWith(item.to));

  useEffect(() => {
    setMoreOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!moreOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [moreOpen]);

  return (
    <div
      ref={popoverRef}
      className="fixed bottom-3 sm:bottom-5 inset-x-0 z-50 flex flex-col items-center pointer-events-none px-3"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {/* Secondary Routes Popover Sheet */}
      <AnimatePresence>
        {moreOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto mb-3 w-full max-w-xs lg-glass-tier-1 rounded-3xl p-2.5"
            role="menu"
            aria-label="More pages"
          >
            <div className="flex items-center justify-between px-3 py-1.5 mb-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Explore More
              </span>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                className="p-1 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-1 gap-1">
              {SECONDARY_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = location.pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    role="menuitem"
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-2xl transition-colors ${
                      active
                        ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                        : 'text-[var(--text-primary)] hover:bg-[var(--surface-hover)]'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        active
                          ? 'bg-[var(--accent-primary)] text-[var(--text-inverse)]'
                          : 'bg-[var(--surface-subtle)] text-[var(--text-secondary)]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold leading-tight">{item.label}</div>
                      <div className="text-[11px] text-[var(--text-secondary)] truncate">
                        {item.description}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Floating Liquid Glass Dock */}
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto lg-dock rounded-[1.75rem] px-2 py-1.5 flex items-center gap-1 max-w-full"
      >
        {PRIMARY_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = item.match(location.pathname);
          return (
            <Link
              key={item.to}
              to={item.to}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-w-[58px] sm:min-w-[70px] min-h-[48px] px-2.5 py-1.5 rounded-2xl transition-colors ${
                active
                  ? 'text-[var(--accent-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="dock-active-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-2xl bg-[var(--accent-soft)] border border-[var(--accent-border)]"
                />
              )}
              <Icon className="relative z-10 w-[18px] h-[18px]" strokeWidth={active ? 2.3 : 1.9} />
              <span className="relative z-10 text-[10px] sm:text-[11px] font-semibold leading-none tracking-tight">
                {item.label}
              </span>
            </Link>
          );
        })}

        <span className="w-px h-7 bg-[var(--divider-subtle)] mx-0.5 shrink-0" aria-hidden="true" />

        <button
          type="button"
          onClick={() => setMoreOpen((prev) => !prev)}
          aria-expanded={moreOpen}
          aria-label="More pages"
          title="More pages"
          className={`flex flex-col items-center justify-center gap-0.5 min-w-[46px] sm:min-w-[52px] min-h-[48px] px-2 py-1.5 rounded-2xl transition-colors cursor-pointer ${
            moreOpen || isSecondaryActive
              ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)]'
          }`}
        >
          <LayoutGrid className="w-[18px] h-[18px]" strokeWidth={1.9} />
          <span className="text-[10px] font-semibold leading-none">More</span>
        </button>
      </nav>
    </div>
  );
};
