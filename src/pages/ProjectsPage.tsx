import React, { useState, useMemo } from 'react';
import { Search, X, FolderGit2, ArrowUpRight, ExternalLink } from 'lucide-react';
import { Code as PhosphorCode } from '@phosphor-icons/react';
import { usePortfolioData } from '../context/DataContext';
import { Project, ProjectCategory } from '../types';
import { SafeImage } from '../components/common/SafeImage';
import { SocialIcon } from '../components/common/SocialIcon';
import { ProjectModal } from '../components/modals/ProjectModal';
import { GlassCard, GlassBadge, GlassTabs, EmptyState } from '../components/ui';

export const ProjectsPage: React.FC = () => {
  const { projects } = usePortfolioData();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const tabs: { value: ProjectCategory; label: string; count?: number }[] = [
    { value: 'All', label: 'All', count: projects.length },
    { value: 'Full Stack', label: 'Full Stack' },
    { value: 'AI & SaaS', label: 'AI & SaaS' },
    { value: 'Mobile / Web', label: 'Mobile / Web' },
    { value: 'UI / UX', label: 'UI / UX' },
  ];

  const filteredProjects = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return projects.filter((p) => {
      const catOk = selectedCategory === 'All' || p.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [projects, selectedCategory, searchQuery]);

  return (
    <div className="lg-container py-10 sm:py-16 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="lg-section-pill mx-auto">
          <span className="w-7 h-7 rounded-full bg-[var(--surface-primary)] text-[var(--accent-primary)] inline-flex items-center justify-center shadow-xs">
            <PhosphorCode weight="bold" className="w-4 h-4" />
          </span>
          <span>Portfolio</span>
        </div>
        <h1 className="lg-h1">Projects &amp; Case Studies</h1>
        <p className="lg-body-lg">
          Full-stack web applications, AI-powered SaaS products, and modern interface systems.
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects or stack..."
            className="lg-input !pl-10 !pr-9"
            aria-label="Search projects"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <GlassTabs items={tabs} value={selectedCategory} onChange={setSelectedCategory} />
      </div>

      {/* Gallery */}
      {filteredProjects.length === 0 ? (
        <EmptyState
          icon={FolderGit2}
          title="No projects found"
          description="Try another search query or select a different category."
          action={
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="lg-btn-secondary"
            >
              Reset Filters
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredProjects.map((project) => (
            <GlassCard
              key={project.id}
              tier={2}
              interactive
              padding="none"
              className="group overflow-hidden flex flex-col h-full"
            >
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-secondary)] border-b border-[var(--divider-subtle)] text-left cursor-pointer"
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
                <div className="absolute top-3 left-3">
                  <GlassBadge tone="accent">{project.category}</GlassBadge>
                </div>
              </button>

              <div className="p-5 flex flex-col flex-grow">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="flex items-start justify-between gap-2 text-left cursor-pointer"
                >
                  <h2 className="text-base font-bold text-[var(--navy-deep)] group-hover:text-[var(--accent-primary)] transition-colors">
                    {project.title}
                  </h2>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] mt-0.5" />
                </button>

                <p className="mt-2 text-sm text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                  {project.tagline || project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-4 flex items-center gap-3 border-t border-[var(--divider-subtle)] mt-4">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    aria-label={`View ${project.title} details`}
                    title="View details"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] hover:underline cursor-pointer"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <div className="ml-auto flex items-center gap-1.5">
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
      )}

      <ProjectModal
        project={activeProject}
        isOpen={Boolean(activeProject)}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
};
