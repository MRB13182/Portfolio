import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, EnvelopeSimple, Briefcase, Code, Sparkle, Code as PhosphorCode } from '@phosphor-icons/react';
import { motion } from 'motion/react';
import { usePortfolioData } from '../../context/DataContext';
import { portfolioConfig } from '../../config/portfolio';
import { SafeImage } from '../common/SafeImage';
import { SocialIconLink } from '../common/SocialIcon';

export const Hero: React.FC = () => {
  const { profile, projects, skills, socials } = usePortfolioData();

  const fullName = profile?.name || portfolioConfig.personal.name;
  const roleTitle = profile?.titles?.[0] || portfolioConfig.personal.titles[0] || 'Full Stack Developer';
  const secondaryRole = profile?.titles?.[1] || portfolioConfig.personal.titles[1] || '';
  const bio = profile?.bio || portfolioConfig.personal.bio;
  const availability = profile?.availability_status || portfolioConfig.personal.availabilityStatus;
  const profileImage = profile?.profile_image || portfolioConfig.assets.profileImage;
  const yearsExp = profile?.years_of_experience || portfolioConfig.personal.yearsOfExperience;
  const email = profile?.email || portfolioConfig.personal.email;

  const rawSocials = socials && socials.length > 0 ? socials : portfolioConfig.socials;
  const socialItems = rawSocials.filter(
    (s: any) => s.enabled !== false && s.is_active !== false && s.url
  );
  const hasEmail = socialItems.some((s: any) => {
    const n = (s.name || s.platform || '').toLowerCase();
    const u = (s.url || '').toLowerCase();
    return n.includes('mail') || n.includes('gmail') || u.startsWith('mailto:');
  });
  const iconLinks = hasEmail
    ? socialItems
    : [...socialItems, { id: 'hero-email', name: 'Gmail', url: `mailto:${email}` }];

  return (
    <section className="relative pt-6 sm:pt-10 pb-10 sm:pb-16 overflow-hidden">
      <div className="lg-container relative">
        {/* Subtle decorative code watermark */}
        <PhosphorCode
          weight="light"
          aria-hidden="true"
          className="hidden lg:block absolute top-2 right-6 w-14 h-14 text-[var(--accent-primary)] opacity-[0.07] pointer-events-none"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Content — Centered on mobile, aligned left on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
            className="lg:col-span-7 space-y-4 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--accent-soft)] border border-[var(--border-glass)] text-[11.5px] font-medium text-[var(--text-primary)]">
              <Sparkle size={13} weight="fill" className="text-[var(--accent-primary)]" />
              <span>{availability}</span>
            </div>

            <div className="space-y-1.5">
              <h1 className="lg-display text-[var(--text-primary)]">
                Hi, I&apos;m{' '}
                <span className="text-[var(--accent-primary)]">{fullName}</span>
              </h1>
              <p
                className="font-medium text-[var(--text-secondary)] tracking-tight leading-[1.35]"
                style={{ fontSize: 'var(--fs-hero-sub)' }}
              >
                {roleTitle}
                {secondaryRole ? ` & ${secondaryRole}` : ''}
              </p>
            </div>

            <p className="lg-body-lg max-w-lg mx-auto lg:mx-0">
              {bio}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
              <Link to="/projects" className="lg-btn-primary">
                <span>View My Work</span>
                <ArrowRight size={15} weight="bold" />
              </Link>
              <Link to="/contact" className="lg-btn-secondary">
                <EnvelopeSimple size={16} weight="regular" />
                <span>Contact Me</span>
              </Link>
            </div>

            {/* Icon-only Social & Contact Row */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-0.5">
              {iconLinks.map((social: any, idx: number) => (
                <SocialIconLink
                  key={social.id || idx}
                  name={social.name || social.platform || 'Link'}
                  url={social.url}
                  size="sm"
                  variant="light"
                />
              ))}
            </div>

            {/* Compact Highlights */}
            <div className="pt-2 grid grid-cols-3 gap-2.5 max-w-sm mx-auto lg:mx-0">
              <div className="bg-[var(--surface-primary)] border border-[var(--border-subtle)] shadow-[var(--shadow-tier-3)] rounded-[14px] p-2.5 sm:p-3 text-center lg:text-left">
                <div
                  className="text-[16px] sm:text-[18px] font-semibold text-[var(--text-primary)] lg-tabular leading-tight"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {yearsExp}+
                </div>
                <div className="mt-0.5 text-[10.5px] font-medium text-[var(--text-muted)]">
                  Years Exp.
                </div>
              </div>
              <div className="bg-[var(--surface-primary)] border border-[var(--border-subtle)] shadow-[var(--shadow-tier-3)] rounded-[14px] p-2.5 sm:p-3 text-center lg:text-left">
                <div
                  className="text-[16px] sm:text-[18px] font-semibold text-[var(--text-primary)] lg-tabular leading-tight"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {projects.length}
                </div>
                <div className="mt-0.5 text-[10.5px] font-medium text-[var(--text-muted)]">
                  Projects
                </div>
              </div>
              <div className="bg-[var(--surface-primary)] border border-[var(--border-subtle)] shadow-[var(--shadow-tier-3)] rounded-[14px] p-2.5 sm:p-3 text-center lg:text-left">
                <div
                  className="text-[16px] sm:text-[18px] font-semibold text-[var(--text-primary)] lg-tabular leading-tight"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {skills.length}
                </div>
                <div className="mt-0.5 text-[10.5px] font-medium text-[var(--text-muted)]">
                  Skills
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Portrait Card — Clean Light Blue & White Frosted Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.24, delay: 0.04, ease: [0.2, 0.8, 0.2, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[320px]">
              <div className="rounded-[20px] p-2.5 bg-[var(--surface-primary)] border border-[var(--border-subtle)] shadow-[var(--shadow-tier-1)]">
                <div
                  className="relative aspect-[4/5] rounded-[14px] overflow-hidden"
                  style={{ background: 'var(--portrait-backdrop)' }}
                >
                  <SafeImage
                    src={profileImage}
                    alt={fullName}
                    fallbackType="profile"
                    fallbackText={fullName}
                    objectFit="cover"
                    className="w-full h-full"
                  />
                </div>
              </div>

              {/* Subtle Frosted Floating Summary Chips */}
              <div className="hidden sm:flex items-center gap-2 lg-floating-nav rounded-[14px] px-3 py-2 absolute -left-5 bottom-8">
                <div className="w-7 h-7 rounded-[9px] bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center">
                  <Code size={15} weight="bold" />
                </div>
                <div>
                  <div className="text-[11.5px] font-semibold text-[var(--text-primary)] lg-tabular leading-tight">
                    {skills.length}+ Tools
                  </div>
                  <div className="text-[10px] text-[var(--text-muted)] leading-tight">Modern Stack</div>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-2 lg-floating-nav rounded-[14px] px-3 py-2 absolute -right-4 top-8">
                <div className="w-7 h-7 rounded-[9px] bg-[var(--status-success-bg)] text-[var(--status-success)] flex items-center justify-center">
                  <Briefcase size={15} weight="duotone" />
                </div>
                <div>
                  <div className="text-[11.5px] font-semibold text-[var(--text-primary)] lg-tabular leading-tight">
                    {projects.length} Builds
                  </div>
                  <div className="text-[10px] text-[var(--text-muted)] leading-tight">Shipped Work</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
