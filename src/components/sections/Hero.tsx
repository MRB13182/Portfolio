import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Briefcase, Code2 } from 'lucide-react';
import { motion } from 'motion/react';
import { usePortfolioData } from '../../context/DataContext';
import { portfolioConfig } from '../../config/portfolio';
import { SafeImage } from '../common/SafeImage';

export const Hero: React.FC = () => {
  const { profile, projects, skills } = usePortfolioData();

  const fullName = profile?.name || portfolioConfig.personal.name;
  const roleTitle = profile?.titles?.[0] || portfolioConfig.personal.titles[0] || 'Full Stack Developer';
  const secondaryRole = profile?.titles?.[1] || portfolioConfig.personal.titles[1] || 'UI/UX Designer';
  const bio = profile?.bio || portfolioConfig.personal.bio;
  const availability = profile?.availability_status || portfolioConfig.personal.availabilityStatus;
  const profileImage = profile?.profile_image || portfolioConfig.assets.profileImage;
  const yearsExp = profile?.years_of_experience || portfolioConfig.personal.yearsOfExperience;

  return (
    <section className="relative pt-8 sm:pt-12 pb-16 sm:pb-24">
      <div className="lg-container">
        {/* Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full lg-glass-tier-3 text-xs font-semibold text-[var(--text-secondary)]">
              <span className="w-2 h-2 rounded-full bg-[var(--status-success)]" aria-hidden="true" />
              <span>{availability}</span>
            </div>

            <div className="space-y-3">
              <h1 className="lg-display">
                Hi, I&apos;m{' '}
                <span className="text-[var(--accent-primary)]">{fullName}</span>
              </h1>
              <p className="text-lg sm:text-2xl font-semibold text-[var(--text-secondary)] tracking-tight">
                {roleTitle} &amp; {secondaryRole}
              </p>
            </div>

            <p className="lg-body-lg max-w-2xl mx-auto lg:mx-0">
              {bio}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <Link to="/projects" className="lg-btn-primary">
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="lg-btn-secondary">
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </Link>
            </div>

            {/* Authentic Repository Highlights */}
            <div className="pt-6 grid grid-cols-3 gap-3 max-w-lg mx-auto lg:mx-0">
              <div className="lg-glass-tier-2 rounded-2xl p-3.5 text-center lg:text-left">
                <div className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] lg-tabular">
                  {yearsExp}+
                </div>
                <div className="text-[11px] font-medium text-[var(--text-secondary)]">
                  Years Experience
                </div>
              </div>
              <div className="lg-glass-tier-2 rounded-2xl p-3.5 text-center lg:text-left">
                <div className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] lg-tabular">
                  {projects.length}
                </div>
                <div className="text-[11px] font-medium text-[var(--text-secondary)]">
                  Showcased Projects
                </div>
              </div>
              <div className="lg-glass-tier-2 rounded-2xl p-3.5 text-center lg:text-left">
                <div className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] lg-tabular">
                  {skills.length}
                </div>
                <div className="text-[11px] font-medium text-[var(--text-secondary)]">
                  Technical Skills
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px]">
              <div className="lg-glass-tier-1 rounded-[2.25rem] p-3">
                <div className="relative aspect-[4/5] rounded-[1.75rem] overflow-hidden bg-gradient-to-b from-[var(--accent-soft)] to-[var(--bg-secondary)]">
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

              {/* Authentic Floating Summary Chips */}
              <div className="hidden sm:flex items-center gap-2.5 lg-glass-tier-1 rounded-2xl px-3.5 py-2.5 absolute -left-6 bottom-10">
                <div className="w-8 h-8 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center">
                  <Code2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[var(--text-primary)] lg-tabular">
                    {skills.length}+ Tools
                  </div>
                  <div className="text-[10px] text-[var(--text-secondary)]">Full-Stack Stack</div>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-2.5 lg-glass-tier-1 rounded-2xl px-3.5 py-2.5 absolute -right-4 top-10">
                <div className="w-8 h-8 rounded-xl bg-[var(--status-success-bg)] text-[var(--status-success)] flex items-center justify-center">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[var(--text-primary)] lg-tabular">
                    {projects.length} Builds
                  </div>
                  <div className="text-[10px] text-[var(--text-secondary)]">Shipped Work</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
