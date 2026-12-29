import React from 'react';
import { Project } from '../../types';
import { SafeImage } from '../common/SafeImage';
import { SocialIcon } from '../common/SocialIcon';
import { GlassModal, GlassBadge } from '../ui';
import { ExternalLink, CheckCircle2, Workflow } from 'lucide-react';
import { Sparkle } from '@phosphor-icons/react';

interface ProjectModalProps {
  project: Project | null;
  isOpen?: boolean;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen = true, onClose }) => {
  if (!project) return null;

  return (
    <GlassModal
      isOpen={isOpen && Boolean(project)}
      onClose={onClose}
      title={project.title}
      subtitle={project.tagline}
      maxWidth="4xl"
    >
      <div className="p-6 sm:p-8 space-y-6">
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
          <SafeImage
            src={project.image}
            alt={project.title}
            fallbackType="project"
            fallbackText={project.title}
            objectFit="cover"
            className="w-full h-full"
          />
          <div className="absolute top-3.5 left-3.5">
            <GlassBadge tone="accent">{project.category}</GlassBadge>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="lg-btn-primary"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live Demo</span>
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} repository`}
              title="Source repository"
              className="w-11 h-11 rounded-full border border-[var(--border-strong)] bg-[var(--surface-primary)] text-[var(--text-primary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-border)] inline-flex items-center justify-center transition-colors shadow-[var(--shadow-tier-3)]"
            >
              <SocialIcon platform="github" size={18} />
            </a>
          )}
        </div>

        <div className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Overview
          </h4>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {project.description}
          </p>
        </div>

        {project.features && project.features.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
              <Sparkle weight="fill" className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              Key Features
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {project.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-[var(--status-success)] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-[var(--text-primary)]">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {project.architecture && project.architecture.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
              <Workflow className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              Architecture Notes
            </h4>
            <div className="space-y-2">
              {project.architecture.map((arch, idx) => (
                <div
                  key={idx}
                  className="px-3.5 py-2.5 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] font-mono text-xs text-[var(--text-primary)]"
                >
                  {arch}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-2.5">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Technologies
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--accent-soft)] text-[var(--accent-primary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </GlassModal>
  );
};
