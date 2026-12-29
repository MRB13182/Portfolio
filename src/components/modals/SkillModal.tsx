import React from 'react';
import { Skill } from '../../types';
import { TechLogo } from '../common/TechLogo';
import { GlassModal, GlassBadge } from '../ui';
import { CheckCircle2, Clock, FolderGit2 } from 'lucide-react';

interface SkillModalProps {
  skill: Skill | null;
  isOpen?: boolean;
  onClose: () => void;
  onSelectProject?: (projectName: string) => void;
}

export const SkillModal: React.FC<SkillModalProps> = ({ skill, isOpen = true, onClose }) => {
  if (!skill) return null;

  const experienceValue = skill.experience || skill.experienceDuration || '';
  const projectsList = skill.projects || skill.projectsUsing || [];
  const highlights = skill.proficiencyHighlights || [];

  return (
    <GlassModal
      isOpen={isOpen && Boolean(skill)}
      onClose={onClose}
      title={skill.name}
      subtitle={skill.category}
      maxWidth="xl"
    >
      <div className="p-6 space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
            <TechLogo logo={skill.logo || skill.id} size={32} className="w-8 h-8" />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <GlassBadge tone="accent">{skill.category}</GlassBadge>
            {experienceValue && (
              <span className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-secondary)]">
                <Clock className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                {experienceValue}
              </span>
            )}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[var(--text-secondary)]">Proficiency</span>
            <span className="font-mono font-bold text-[var(--text-primary)] lg-tabular">
              {skill.level}%
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-[var(--bg-secondary)] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]"
              style={{ width: `${skill.level}%` }}
            />
          </div>
        </div>

        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{skill.description}</p>

        {highlights.length > 0 && (
          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Highlights
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {highlights.map((hl, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 p-2.5 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--status-success)] shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {projectsList.length > 0 && (
          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
              <FolderGit2 className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              Used In Projects
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {projectsList.map((proj) => (
                <GlassBadge key={proj}>{proj}</GlassBadge>
              ))}
            </div>
          </div>
        )}
      </div>
    </GlassModal>
  );
};
