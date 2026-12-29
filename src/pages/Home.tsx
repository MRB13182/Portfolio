import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  Layout,
  Server,
  Clock,
  Layers,
  Sparkles,
  CheckCircle2,
  Users,
} from 'lucide-react';
import { usePortfolioData } from '../context/DataContext';
import { portfolioConfig } from '../config/portfolio';
import { Project } from '../types';
import { Hero } from '../components/sections/Hero';
import { SafeImage } from '../components/common/SafeImage';
import { ProjectModal } from '../components/modals/ProjectModal';
import {
  GlassCard,
  GlassPanel,
  GlassBadge,
  SectionHeading,
  StatCard,
} from '../components/ui';

const STAT_ICONS = [Clock, Layers, Users, CheckCircle2];

export const Home: React.FC = () => {
  const { projects, skills } = usePortfolioData();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const featuredProjects = (projects.filter((p) => p.featured).length > 0
    ? projects.filter((p) => p.featured)
    : projects
  ).slice(0, 4);

  const capabilities = [
    {
      icon: Layout,
      title: 'Frontend Engineering',
      description: 'Accessible, responsive interfaces built with React, TypeScript, and modern CSS.',
      count: skills.filter((s) => s.category === 'Frontend Development').length,
    },
    {
      icon: Server,
      title: 'Backend & APIs',
      description: 'Structured REST/GraphQL APIs, authentication workflows, and reliable business logic.',
      count: skills.filter((s) => s.category === 'Backend Development').length,
    },
    {
      icon: Database,
      title: 'Databases & Cloud',
      description: 'Schema design, caching, deployments, and performance tuning across cloud platforms.',
      count:
        skills.filter((s) => s.category === 'Database' || s.category === 'Cloud & DevOps').length,
    },
    {
      icon: Sparkles,
      title: 'UI/UX & Systems',
      description: 'Design systems, clear information hierarchy, and tactile interaction polish.',
      count: skills.filter((s) => s.category === 'UI/UX & Design').length,
    },
  ];

  const stats = portfolioConfig.stats;

  return (
    <div className="w-full">
      <Hero />

      {/* Stats Strip (Authentic portfolioConfig.stats) */}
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

      {/* Capabilities / What I Do */}
      <section className="py-14 sm:py-20">
        <div className="lg-container">
          <SectionHeading
            eyebrow="Capabilities"
            title="Focused on reliable product engineering"
            description="Combining frontend craft, resilient backend architecture, and clean design systems."
            action={
              <Link to="/skills" className="lg-btn-secondary">
                <Code2 className="w-4 h-4" />
                <span>Explore Skills</span>
              </Link>
            }
          />

          <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <GlassCard key={cap.title} tier={2} interactive className="flex flex-col h-full">
                  <div className="w-11 h-11 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[var(--text-primary)]">{cap.title}</h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed flex-grow">
                    {cap.description}
                  </p>
                  {cap.count > 0 && (
                    <div className="mt-4 pt-3 border-t border-[var(--divider-subtle)]">
                      <span className="text-xs font-mono text-[var(--text-muted)] lg-tabular">
                        {cap.count} tools &amp; technologies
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
        <div className="lg-container">
          <SectionHeading
            eyebrow="Selected Work"
            title="Featured Projects"
            description="A curated selection of full-stack applications, SaaS tools, and UI systems."
            action={
              <Link to="/projects" className="lg-btn-secondary">
                <span>All Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            }
          />

          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {featuredProjects.map((project) => (
              <GlassCard
                key={project.id}
                tier={2}
                interactive
                padding="none"
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className="group cursor-pointer overflow-hidden flex flex-col h-full text-left"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-secondary)] border-b border-[var(--divider-subtle)]">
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
                </div>

                <div className="p-5 sm:p-6 flex flex-col flex-grow">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] transition-colors mt-1" />
                  </div>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                    {project.tagline || project.description}
                  </p>
                  <div className="mt-4 pt-4 border-t border-[var(--divider-subtle)] flex flex-wrap gap-1.5 mt-auto">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-[var(--surface-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-12 sm:py-16">
        <div className="lg-container">
          <GlassPanel tier={1} className="text-center py-12 sm:py-16 px-6 space-y-5">
            <p className="lg-eyebrow">Let&apos;s Collaborate</p>
            <h2 className="lg-h1 max-w-xl mx-auto">
              Ready to build something thoughtful together?
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-lg mx-auto">
              Available for full-time engineering roles, product builds, and technical consulting.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link to="/contact" className="lg-btn-primary">
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/about" className="lg-btn-secondary">
                <span>More About Me</span>
              </Link>
            </div>
          </GlassPanel>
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
