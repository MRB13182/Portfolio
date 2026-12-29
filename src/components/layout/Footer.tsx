import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Globe, ArrowUpRight } from 'lucide-react';
import { usePortfolioData } from '../../context/DataContext';
import { portfolioConfig } from '../../config/portfolio';

export const Footer: React.FC = () => {
  const { profile, socials } = usePortfolioData();
  const fullName = profile?.name || portfolioConfig.personal.name;
  const email = profile?.email || portfolioConfig.personal.email;
  const year = new Date().getFullYear();

  const socialItems = (socials && socials.length > 0 ? socials : portfolioConfig.socials).filter(
    (s: any) => s.enabled !== false && s.is_active !== false && s.url
  );

  const renderSocialIcon = (name: string) => {
    const lower = name.toLowerCase();
    if (lower.includes('github')) return <Github className="w-4 h-4" />;
    if (lower.includes('linkedin')) return <Linkedin className="w-4 h-4" />;
    if (lower.includes('mail') || lower.includes('email')) return <Mail className="w-4 h-4" />;
    return <Globe className="w-4 h-4" />;
  };

  const primaryLinks = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Projects', to: '/projects' },
    { label: 'Contact', to: '/contact' },
  ];

  const resourceLinks = [
    { label: 'Skills', to: '/skills' },
    { label: 'Experience', to: '/experience' },
    { label: 'Resume', to: '/resume' },
  ];

  return (
    <footer className="relative z-10 mt-16 border-t border-[var(--divider-subtle)] bg-[var(--surface-glass-tier-3)] backdrop-blur-md">
      <div className="lg-container pt-12 pb-28 sm:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[var(--divider-subtle)]">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <span className="w-9 h-9 rounded-xl bg-[var(--accent-primary)] text-[var(--text-inverse)] font-extrabold text-sm flex items-center justify-center shadow-sm">
                MR
              </span>
              <span className="font-bold text-base tracking-tight text-[var(--text-primary)]">
                {fullName}
              </span>
            </Link>
            <p className="text-sm text-[var(--text-secondary)] max-w-sm leading-relaxed">
              Full Stack Developer &amp; UI/UX Designer building reliable web products with clear
              architecture and refined interfaces.
            </p>
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
            >
              {email}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Primary Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {primaryLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Secondary Pages */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-4">
              More
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4">
              {resourceLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--text-muted)]">
            &copy; {year} {fullName}. All rights reserved.
          </p>

          <div className="flex items-center gap-2">
            {socialItems.slice(0, 5).map((social: any, idx: number) => {
              const name = social.name || social.platform || 'Link';
              return (
                <a
                  key={social.id || idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  className="w-9 h-9 rounded-full lg-glass-tier-3 flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-border)] transition-colors"
                >
                  {renderSocialIcon(name)}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};
