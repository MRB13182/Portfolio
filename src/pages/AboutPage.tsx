import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Mail,
  Briefcase,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
  Clock,
  Layers,
  Users,
  FileText,
} from 'lucide-react';
import { usePortfolioData } from '../context/DataContext';
import { portfolioConfig } from '../config/portfolio';
import { SafeImage } from '../components/common/SafeImage';
import { GlassCard, GlassPanel, GlassBadge, SectionHeading, StatCard } from '../components/ui';

const STAT_ICONS = [Clock, Layers, Users, CheckCircle2];

export const AboutPage: React.FC = () => {
  const { profile, experience, education } = usePortfolioData();

  const fullName = profile?.name || portfolioConfig.personal.name;
  const titles = profile?.titles || portfolioConfig.personal.titles;
  const bio = profile?.bio || portfolioConfig.personal.bio;
  const extendedBio = profile?.extended_bio || portfolioConfig.personal.extendedBio;
  const location = profile?.location || portfolioConfig.personal.location;
  const email = profile?.email || portfolioConfig.personal.email;
  const profileImage = profile?.profile_image || portfolioConfig.assets.profileImage;
  const stats = portfolioConfig.stats;

  const principles = [
    {
      title: 'Clarity Over Complexity',
      description: 'Every screen, API, and component should be simple to understand and effortless to use.',
    },
    {
      title: 'Performance by Default',
      description: 'Fast load times, responsive layouts, and GPU-friendly motion across mobile and desktop.',
    },
    {
      title: 'Maintainable Architecture',
      description: 'Typed, modular codebases built to evolve cleanly without brittle shortcuts.',
    },
  ];

  return (
    <div className="lg-container py-10 sm:py-16 space-y-16 sm:space-y-20">
      {/* Editorial Profile Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-5">
          <GlassPanel tier={1} padding="sm" className="max-w-sm mx-auto">
            <div className="aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-[var(--bg-secondary)]">
              <SafeImage
                src={profileImage}
                alt={fullName}
                fallbackType="profile"
                fallbackText={fullName}
                objectFit="cover"
                className="w-full h-full"
              />
            </div>
          </GlassPanel>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <p className="lg-eyebrow">About Me</p>
          <h1 className="lg-h1">{fullName}</h1>
          <div className="flex flex-wrap gap-2">
            {titles.slice(0, 3).map((title) => (
              <GlassBadge key={title} tone="accent">
                {title}
              </GlassBadge>
            ))}
          </div>

          <p className="lg-body-lg">{bio}</p>
          {extendedBio && (
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">
              {extendedBio}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-4 pt-2 text-sm text-[var(--text-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[var(--accent-primary)]" />
              {location}
            </span>
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-1.5 hover:text-[var(--accent-primary)] transition-colors"
            >
              <Mail className="w-4 h-4 text-[var(--accent-primary)]" />
              {email}
            </a>
          </div>

          <div className="flex flex-wrap gap-3 pt-3">
            <Link to="/contact" className="lg-btn-primary">
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/resume" className="lg-btn-secondary">
              <FileText className="w-4 h-4" />
              <span>View Resume</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Authentic Stats */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
        {stats.map((stat, idx) => (
          <StatCard
            key={stat.label}
            value={stat.value}
            label={stat.label}
            description={stat.description}
            icon={STAT_ICONS[idx % STAT_ICONS.length]}
          />
        ))}
      </section>

      {/* Experience Highlights */}
      {experience.length > 0 && (
        <section className="space-y-8">
          <SectionHeading
            eyebrow="Career"
            title="Experience Highlights"
            action={
              <Link to="/experience" className="lg-btn-secondary">
                <span>Full Timeline</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {experience.slice(0, 4).map((item) => (
              <GlassCard key={item.id} tier={2} interactive className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center shrink-0">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <GlassBadge>{item.duration}</GlassBadge>
                </div>
                <div>
                  <h3 className="text-base font-bold text-[var(--text-primary)]">
                    {item.position}
                  </h3>
                  <p className="text-sm font-medium text-[var(--accent-primary)]">{item.company}</p>
                </div>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="space-y-8">
          <SectionHeading eyebrow="Education" title="Academic Background" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {education.map((edu) => (
              <GlassCard key={edu.id} tier={2} className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <GlassBadge>{edu.duration}</GlassBadge>
                </div>
                <div>
                  <h3 className="text-base font-bold text-[var(--text-primary)]">
                    {edu.degree}
                    {edu.field ? ` — ${edu.field}` : ''}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)]">{edu.institution}</p>
                </div>
                {edu.grade && (
                  <p className="text-xs font-mono text-[var(--accent-primary)]">{edu.grade}</p>
                )}
                {edu.highlights && edu.highlights.length > 0 && (
                  <ul className="space-y-1.5 pt-1">
                    {edu.highlights.slice(0, 3).map((hl, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[var(--status-success)] shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </GlassCard>
            ))}
          </div>
        </section>
      )}

      {/* Core Principles */}
      <section className="space-y-8">
        <SectionHeading eyebrow="Approach" title="How I Work" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {principles.map((item) => (
            <GlassCard key={item.title} tier={2} className="space-y-2">
              <h3 className="text-base font-bold text-[var(--text-primary)]">{item.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {item.description}
              </p>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
};
