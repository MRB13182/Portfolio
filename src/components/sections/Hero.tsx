import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Briefcase, Code2 } from 'lucide-react';
import { Sparkle, Code as PhosphorCode } from '@phosphor-icons/react';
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
    <section className="relative pt-8 sm:pt-12 pb-16 sm:pb-24 overflow-hidden">
      <div className="lg-container relative">
        {/* Subtle decorative code watermark */}
        <PhosphorCode
          weight="light"
          aria-hidden="true"
          className="hidden lg:block absolute top-4 right-8 w-20 h-20 text-[var(--accent-primary)] opacity-[0.09] pointer-events-none"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content — Centered on mobile, aligned left on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] text-xs font-semibold text-[var(--text-primary)]">
              <Sparkle weight="fill" className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              <span>{availability}</span>
            </div>

            <div className="space-y-3">
              <h1 className="lg-display tracking-tight text-[var(--text-primary)]">
                Hi, I&apos;m{' '}
                <span className="text-[var(--accent-primary)]">{fullName}</span>
              </h1>
              <p className="text-lg sm:text-2xl font-semibold text-[var(--text-secondary)] tracking-tight">
                {roleTitle}
                {secondaryRole ? ` & ${secondaryRole}` : ''}
              </p>
            </div>

            <p className="lg-body-lg max-w-2xl mx-auto lg:mx-0">
              {bio}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <Link to="/projects" className="lg-btn-primary">
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="lg-btn-secondary">
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </Link>
            </div>

            {/* Icon-only Social & Contact Row */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
              {iconLinks.map((social: any, idx: number) => (
                <SocialIconLink
                  key={social.id || idx}
                  name={social.name || social.platform || 'Link'}
                  url={social.url}
                  size="md"
                  variant="light"
                />
              ))}
            </div>

            {/* Authentic Highlights */}
            <div className="pt-4 grid grid-cols-3 gap-3 max-w-lg mx-auto lg:mx-0">
              <div className="bg-[var(--surface-primary)] border border-[var(--border-subtle)] shadow-[var(--shadow-tier-3)] rounded-2xl p-3.5 text-center lg:text-left">
                <div className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] lg-tabular">
                  {yearsExp}+
                </div>
                <div className="text-[11px] font-medium text-[var(--text-muted)]">
                  Years Experience
                </div>
              </div>
              <div className="bg-[var(--surface-primary)] border border-[var(--border-subtle)] shadow-[var(--shadow-tier-3)] rounded-2xl p-3.5 text-center lg:text-left">
                <div className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] lg-tabular">
                  {projects.length}
                </div>
                <div className="text-[11px] font-medium text-[var(--text-muted)]">
                  Projects
                </div>
              </div>
              <div className="bg-[var(--surface-primary)] border border-[var(--border-subtle)] shadow-[var(--shadow-tier-3)] rounded-2xl p-3.5 text-center lg:text-left">
                <div className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] lg-tabular">
                  {skills.length}
                </div>
                <div className="text-[11px] font-medium text-[var(--text-muted)]">
                  Skills
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Portrait Card — Clean Light Blue & White Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px]">
              <div className="rounded-[2.25rem] p-3 bg-[var(--surface-primary)] border border-[var(--border-subtle)] shadow-[var(--shadow-tier-1)]">
                <div
                  className="relative aspect-[4/5] rounded-[1.75rem] overflow-hidden"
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

              {/* Clean Floating Summary Chips */}
              <div className="hidden sm:flex items-center gap-2.5 bg-[var(--surface-primary)] border border-[var(--border-subtle)] shadow-[var(--shadow-tier-2)] rounded-2xl px-3.5 py-2.5 absolute -left-6 bottom-10">
                <div className="w-8 h-8 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center">
                  <Code2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[var(--text-primary)] lg-tabular">
                    {skills.length}+ Tools
                  </div>
                  <div className="text-[10px] text-[var(--text-muted)]">Modern Stack</div>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-2.5 bg-[var(--surface-primary)] border border-[var(--border-subtle)] shadow-[var(--shadow-tier-2)] rounded-2xl px-3.5 py-2.5 absolute -right-4 top-10">
                <div className="w-8 h-8 rounded-xl bg-[var(--status-success-bg)] text-[var(--status-success)] flex items-center justify-center">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[var(--text-primary)] lg-tabular">
                    {projects.length} Builds
                  </div>
                  <div className="text-[10px] text-[var(--text-muted)]">Shipped Work</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
