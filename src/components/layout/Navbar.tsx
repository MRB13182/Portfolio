import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  House,
  User,
  Briefcase,
  EnvelopeSimple,
  SquaresFour,
  Code,
  ClockCounterClockwise,
  FileText,
  X,
} from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'motion/react';

const PRIMARY_ITEMS = [
  { label: 'Home', to: '/', icon: House, match: (p: string) => p === '/' || p === '/home' },
  { label: 'About', to: '/about', icon: User, match: (p: string) => p.startsWith('/about') },
  { label: 'Projects', to: '/projects', icon: Briefcase, match: (p: string) => p.startsWith('/projects') },
  { label: 'Contact', to: '/contact', icon: EnvelopeSimple, match: (p: string) => p.startsWith('/contact') },
];

const SECONDARY_ITEMS = [
  { label: 'Skills', to: '/skills', icon: Code, description: 'Technical stack & tools' },
  { label: 'Experience', to: '/experience', icon: ClockCounterClockwise, description: 'Roles & career timeline' },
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
      className="md:hidden fixed bottom-3 inset-x-0 z-50 flex flex-col items-center pointer-events-none px-3"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {/* Secondary Routes Glass Sheet */}
      <AnimatePresence>
        {moreOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
            className="pointer-events-auto mb-2.5 w-full max-w-[320px] lg-floating-nav rounded-[18px] p-2"
            role="menu"
            aria-label="More pages"
          >
            <div className="flex items-center justify-between px-2.5 py-1 mb-0.5">
              <span className="text-[11px] font-medium text-[var(--text-muted)]">
                Explore more
              </span>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                className="p-1 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                aria-label="Close menu"
              >
                <X size={14} weight="regular" />
              </button>
            </div>
            <div className="grid grid-cols-1 gap-0.5">
              {SECONDARY_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = location.pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    role="menuitem"
                    className={`flex items-center gap-2.5 px-2.5 py-2 rounded-[12px] transition-colors duration-150 ${
                      active
                        ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                        : 'text-[var(--text-primary)] hover:bg-[var(--surface-hover)]'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-[10px] flex items-center justify-center shrink-0 ${
                        active
                          ? 'bg-[var(--accent-primary)] text-[var(--text-inverse)]'
                          : 'bg-[var(--surface-subtle)] text-[var(--text-secondary)]'
                      }`}
                    >
                      <Icon size={17} weight={active ? 'fill' : 'regular'} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13px] font-medium leading-snug">{item.label}</div>
                      <div className="text-[11px] text-[var(--text-muted)] truncate">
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

      {/* Mobile Floating Frosted Glass Capsule Dock */}
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto lg-dock rounded-full px-1.5 py-1 flex items-center gap-0.5 max-w-full"
      >
        {PRIMARY_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = item.match(location.pathname);
          return (
            <Link
              key={item.to}
              to={item.to}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-w-[56px] min-h-[46px] px-2.5 py-1 rounded-full transition-colors duration-150 ${
                active
                  ? 'text-[var(--accent-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="dock-active-pill"
                  transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
                  className="absolute inset-0 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)]"
                />
              )}
              <Icon size={19} weight={active ? 'fill' : 'regular'} className="relative z-10" />
              <span className="relative z-10 text-[10.5px] font-medium leading-none">
                {item.label}
              </span>
            </Link>
          );
        })}

        <span className="w-px h-6 bg-[var(--divider-subtle)] mx-0.5 shrink-0" aria-hidden="true" />

        <button
          type="button"
          onClick={() => setMoreOpen((prev) => !prev)}
          aria-expanded={moreOpen}
          aria-label="More pages"
          title="More pages"
          className={`flex flex-col items-center justify-center gap-0.5 min-w-[50px] min-h-[46px] px-2 py-1 rounded-full transition-colors duration-150 cursor-pointer ${
            moreOpen || isSecondaryActive
              ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)] border border-[var(--accent-border)]'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-transparent'
          }`}
        >
          <SquaresFour size={19} weight={moreOpen || isSecondaryActive ? 'fill' : 'regular'} />
          <span className="text-[10.5px] font-medium leading-none">More</span>
        </button>
      </nav>
    </div>
  );
};
