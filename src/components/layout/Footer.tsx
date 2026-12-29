import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { usePortfolioData } from '../../context/DataContext';
import { portfolioConfig } from '../../config/portfolio';
import { SocialIconLink } from '../common/SocialIcon';

export const Footer: React.FC = () => {
  const { profile, socials } = usePortfolioData();
  const fullName = profile?.name || portfolioConfig.personal.name;
  const email = profile?.email || portfolioConfig.personal.email;
  const year = new Date().getFullYear();

  const rawSocials = socials && socials.length > 0 ? socials : portfolioConfig.socials;
  const socialItems = rawSocials.filter(
    (s: any) => s.enabled !== false && s.is_active !== false && s.url
  );

  // Ensure email icon is always present (without showing platform text label)
  const hasEmail = socialItems.some((s: any) => {
    const n = (s.name || s.platform || '').toLowerCase();
    const u = (s.url || '').toLowerCase();
    return n.includes('mail') || n.includes('gmail') || u.startsWith('mailto:');
  });

  const allSocialIcons = hasEmail
    ? socialItems
    : [
        ...socialItems,
        { id: 'email-fallback', name: 'Gmail', url: `mailto:${email}` },
      ];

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
    <footer className="relative z-10 mt-16 border-t border-[var(--divider-subtle)] bg-[var(--surface-primary)] transition-colors duration-300">
      <div className="lg-container pt-12 pb-28 sm:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[var(--divider-subtle)]">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <span
                className="w-9 h-9 rounded-xl text-white font-extrabold text-sm flex items-center justify-center shadow-sm"
                style={{ background: 'var(--navy-gradient)' }}
              >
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
            <Link
              to="/resume"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:text-[var(--accent-primary-hover)] hover:underline"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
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
                    className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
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
              Explore
            </h3>
            <ul className="space-y-2.5">
              {resourceLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom row — icon-only social links (no visible platform names) */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--text-muted)]">
            &copy; {year} {fullName}. All rights reserved.
          </p>

          <div className="flex items-center flex-wrap justify-center gap-2.5">
            {allSocialIcons.map((social: any, idx: number) => (
              <SocialIconLink
                key={social.id || idx}
                name={social.name || social.platform || 'Link'}
                url={social.url}
                size="sm"
                variant="light"
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
