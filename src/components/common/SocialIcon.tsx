import React from 'react';
import {
  siGmail,
  siGithub,
  siFacebook,
  siInstagram,
  siWhatsapp,
  siTelegram,
  siX,
  siYoutube,
  siDribbble,
  siBehance,
  siDiscord,
  siMedium,
  siReddit,
  siDevdotto,
} from 'simple-icons';
import { Globe } from 'lucide-react';

interface SimpleIconDef {
  title: string;
  hex: string;
  path: string;
}

const LINKEDIN_ICON: SimpleIconDef = {
  title: 'LinkedIn',
  hex: '0A66C2',
  path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
};

export function resolveSimpleIcon(nameOrUrl: string): SimpleIconDef | null {
  const key = (nameOrUrl || '').toLowerCase();
  if (key.includes('gmail') || key.includes('mail') || key.includes('email')) return siGmail;
  if (key.includes('github')) return siGithub;
  if (key.includes('linkedin')) return LINKEDIN_ICON;
  if (key.includes('facebook') || key.includes('fb.com')) return siFacebook;
  if (key.includes('instagram')) return siInstagram;
  if (key.includes('whatsapp') || key.includes('wa.me')) return siWhatsapp;
  if (key.includes('telegram') || key.includes('t.me')) return siTelegram;
  if (key.includes('twitter') || key.includes('x.com') || key === 'x') return siX;
  if (key.includes('youtube') || key.includes('youtu.be')) return siYoutube;
  if (key.includes('dribbble')) return siDribbble;
  if (key.includes('behance')) return siBehance;
  if (key.includes('discord')) return siDiscord;
  if (key.includes('medium')) return siMedium;
  if (key.includes('reddit')) return siReddit;
  if (key.includes('dev.to') || key.includes('devdotto')) return siDevdotto;
  return null;
}

interface SocialIconProps {
  platform: string;
  size?: number;
  className?: string;
  useBrandColor?: boolean;
}

export const SocialIcon: React.FC<SocialIconProps> = ({
  platform,
  size = 18,
  className = '',
  useBrandColor = false,
}) => {
  const icon = resolveSimpleIcon(platform);
  if (!icon) {
    return <Globe width={size} height={size} className={className} />;
  }

  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={useBrandColor ? `#${icon.hex}` : 'currentColor'}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d={icon.path} />
    </svg>
  );
};

interface SocialIconLinkProps {
  name: string;
  url: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'navy';
  className?: string;
}

const linkSizeMap = {
  sm: 'w-9 h-9',
  md: 'w-10 h-10',
  lg: 'w-11 h-11',
};

const iconSizeMap = {
  sm: 16,
  md: 18,
  lg: 20,
};

export function normalizeSocialHref(name: string, url: string): { href: string; isExternal: boolean } {
  const lower = (name || '').toLowerCase();
  const trimmed = (url || '').trim();
  if (trimmed.startsWith('mailto:')) {
    return { href: trimmed, isExternal: false };
  }
  if (lower.includes('gmail') || lower.includes('email') || lower.includes('mail')) {
    if (trimmed.includes('@') && !trimmed.startsWith('http')) {
      return { href: `mailto:${trimmed}`, isExternal: false };
    }
  }
  if (trimmed.startsWith('tel:')) {
    return { href: trimmed, isExternal: false };
  }
  return { href: trimmed, isExternal: true };
}

/**
 * Icon-only clickable social/contact link.
 * Renders NO visible platform name or text label — accessible via aria-label & title tooltip.
 */
export const SocialIconLink: React.FC<SocialIconLinkProps> = ({
  name,
  url,
  size = 'md',
  variant = 'light',
  className = '',
}) => {
  const { href, isExternal } = normalizeSocialHref(name, url);
  const label = name || 'Social link';

  const variantClasses =
    variant === 'navy'
      ? 'bg-white/10 text-white border border-white/15 hover:bg-white hover:text-[#171B35] hover:border-white'
      : 'bg-[var(--surface-primary)] text-[var(--text-secondary)] border border-[var(--border-subtle)] shadow-[var(--shadow-tier-3)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)]';

  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      aria-label={label}
      title={label}
      className={`inline-flex items-center justify-center rounded-full transition-all duration-200 hover:-translate-y-0.5 ${linkSizeMap[size]} ${variantClasses} ${className}`}
    >
      <SocialIcon platform={`${name} ${url}`} size={iconSizeMap[size]} />
    </a>
  );
};
