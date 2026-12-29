import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ExternalLink, Clock, Layers, Users, CheckCircle2 } from 'lucide-react';
import {
  Desktop,
  HardDrives,
  Database,
  Sparkle,
  Stack,
  Code as PhosphorCode,
} from '@phosphor-icons/react';
import { usePortfolioData } from '../context/DataContext';
import { portfolioConfig } from '../config/portfolio';
import { Project } from '../types';
import { Hero } from '../components/sections/Hero';
import { SafeImage } from '../components/common/SafeImage';
import { ProjectModal } from '../components/modals/ProjectModal';
import { SocialIcon } from '../components/common/SocialIcon';
import { GlassCard, GlassBadge, StatCard } from '../components/ui';

const STAT_ICONS = [Clock, Layers, Users, CheckCircle2];

export const Home: React.FC = () => {
  const { projects, skills } = usePortfolioData();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const featuredProjects = (
    projects.filter((p) => p.featured).length > 0
      ? projects.filter((p) => p.featured)
      : projects
  ).slice(0, 4);

  const capabilities = [
    {
      icon: Desktop,
      title: 'Frontend Engineering',
      description: 'Accessible, responsive interfaces built with React, TypeScript, and modern CSS.',
      count: skills.filter((s) => s.category === 'Frontend Development').length,
    },
    {
      icon: HardDrives,
      title: 'Backend & APIs',
      description: 'Structured REST/GraphQL APIs, authentication workflows, and reliable business logic.',
      count: skills.filter((s) => s.category === 'Backend Development').length,
    },
    {
      icon: Database,
      title: 'Databases & Cloud',
      description: 'Schema design, caching, deployments, and performance tuning across cloud platforms.',
      count: skills.filter((s) => s.category === 'Database' || s.category === 'Cloud & DevOps').length,
    },
    {
      icon: Sparkle,
      title: 'UI/UX & Systems',
      description: 'Design systems, clear information hierarchy, and refined interaction polish.',
      count: skills.filter((s) => s.category === 'UI/UX & Design').length,
    },
  ];

  const stats = portfolioConfig.stats;

  return (
    <div className="w-full">
      <Hero />

      {/* Stats Strip */}
      <section className="py-8 sm:py-12">
        <div className="lg-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {stats.map((stat, idx) => (
              <StatCard
                key={stat.label}
                value={stat.value}
                label={stat.label}
                description={stat.description}
                icon={STAT_ICONS[idx % STAT_ICONS.length]}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-14 sm:py-20">
        <div className="lg-container space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3">
              <div className="lg-section-pill">
                <span className="w-7 h-7 rounded-full bg-[var(--surface-primary)] text-[var(--accent-primary)] inline-flex items-center justify-center shadow-xs">
                  <Stack weight="duotone" className="w-4 h-4" />
                </span>
                <span>Capabilities</span>
              </div>
              <h2 className="lg-h2">Focused on reliable product engineering</h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
                Combining frontend craft, resilient backend architecture, and clean design systems.
              </p>
            </div>
            <Link to="/skills" className="lg-btn-secondary shrink-0">
              <span>Explore Skills</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <GlassCard key={cap.title} tier={2} interactive className="flex flex-col h-full">
                  <div className="w-11 h-11 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center mb-4">
                    <Icon weight="duotone" className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[var(--navy-deep)]">{cap.title}</h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed flex-grow">
                    {cap.description}
                  </p>
                  {cap.count > 0 && (
                    <div className="mt-4 pt-3 border-t border-[var(--divider-subtle)]">
                      <span className="text-xs font-mono text-[var(--text-muted)] lg-tabular">
                        {cap.count} tools
                      </span>
                    </div>
                  )}
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-14 sm:py-20">
        <div className="lg-container space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3">
              <div className="lg-section-pill">
                <span className="w-7 h-7 rounded-full bg-[var(--surface-primary)] text-[var(--accent-primary)] inline-flex items-center justify-center shadow-xs">
                  <PhosphorCode weight="bold" className="w-4 h-4" />
                </span>
                <span>Projects</span>
              </div>
              <h2 className="lg-h2">Featured Projects</h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
                A curated selection of full-stack applications, SaaS tools, and UI systems.
              </p>
            </div>
            <Link to="/projects" className="lg-btn-secondary shrink-0">
              <span>All Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {featuredProjects.map((project) => (
              <GlassCard
                key={project.id}
                tier={2}
                interactive
                padding="none"
                className="group overflow-hidden flex flex-col h-full text-left"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-secondary)] border-b border-[var(--divider-subtle)] cursor-pointer text-left"
                >
                  <SafeImage
                    src={project.image}
                    alt={project.title}
                    fallbackType="project"
                    fallbackText={project.title}
                    badge={project.category}
                    objectFit="cover"
                    className="w-full h-full lg-image-zoom"
                  />
                  <div className="absolute top-3.5 left-3.5">
                    <GlassBadge tone="accent">{project.category}</GlassBadge>
                  </div>
                </button>

                <div className="p-5 sm:p-6 flex flex-col flex-grow">
                  <div className="flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-left cursor-pointer"
                    >
                      <h3 className="text-lg font-bold text-[var(--navy-deep)] group-hover:text-[var(--accent-primary)] transition-colors">
                        {project.title}
                      </h3>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Open ${project.title}`}
                      className="p-1.5 rounded-full text-[var(--text-muted)] hover:text-[var(--accent-primary)] hover:bg-[var(--accent-soft)] transition-colors cursor-pointer shrink-0"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="mt-2 text-sm text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                    {project.tagline || project.description}
                  </p>

                  <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-[var(--divider-subtle)] mt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} repository`}
                          title="Repository"
                          className="w-8 h-8 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-primary)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-border)] inline-flex items-center justify-center transition-colors"
                        >
                          <SocialIcon platform="github" size={14} />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live site`}
                          title="Live site"
                          className="w-8 h-8 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-primary)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-border)] inline-flex items-center justify-center transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Navy-Blue Signature CTA */}
      <section className="py-12 sm:py-16">
        <div className="lg-container">
          <div
            className="rounded-[2.25rem] text-center py-12 sm:py-16 px-6 space-y-5 shadow-[var(--shadow-tier-1)] relative overflow-hidden"
            style={{ background: 'var(--navy-gradient)' }}
          >
            <div
              aria-hidden="true"
              className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full opacity-30 blur-3xl pointer-events-none"
              style={{ background: '#6875E8' }}
            />
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C7D4FF] relative z-10">
              Let&apos;s Collaborate
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white max-w-xl mx-auto tracking-tight relative z-10">
              Ready to build something thoughtful together?
            </h2>
            <p className="text-sm sm:text-base text-[#E2E9FF] max-w-lg mx-auto relative z-10">
              Available for full-time engineering roles, product builds, and technical consulting.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2 relative z-10">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 min-h-[2.75rem] px-6 py-2.5 rounded-full text-sm font-semibold bg-white text-[#171B35] hover:bg-[#EEF3FF] transition-all hover:-translate-y-0.5 shadow-lg"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 min-h-[2.75rem] px-6 py-2.5 rounded-full text-sm font-semibold bg-white/10 text-white border border-white/25 hover:bg-white/20 transition-colors"
              >
                <span>About Me</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};
