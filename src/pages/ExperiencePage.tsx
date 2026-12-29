import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowUpRight, CheckCircle2, Briefcase } from 'lucide-react';
import { Briefcase as PhosphorBriefcase } from '@phosphor-icons/react';
import { usePortfolioData } from '../context/DataContext';
import { GlassCard, GlassBadge, EmptyState } from '../components/ui';

export const ExperiencePage: React.FC = () => {
  const { experience } = usePortfolioData();

  return (
    <div className="lg-container max-w-4xl py-10 sm:py-16 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="lg-section-pill mx-auto">
          <span className="w-7 h-7 rounded-full bg-[var(--surface-primary)] text-[var(--accent-primary)] inline-flex items-center justify-center shadow-xs">
            <PhosphorBriefcase weight="duotone" className="w-4 h-4" />
          </span>
          <span>Career</span>
        </div>
        <h1 className="lg-h1">Professional Experience</h1>
        <p className="lg-body-lg">
          Engineering roles, product deliveries, and technical leadership across web platforms.
        </p>
      </div>

      {experience.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No experience entries yet"
          description="Experience details can be added from the admin console."
        />
      ) : (
        <div className="relative space-y-6 before:hidden sm:before:block before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-px before:bg-[var(--divider-subtle)]">
          {experience.map((exp, idx) => (
            <div key={exp.id || idx} className="relative sm:pl-14">
              <div
                aria-hidden="true"
                className="hidden sm:flex absolute left-0 top-6 w-10 h-10 rounded-full lg-glass-tier-2 items-center justify-center text-[var(--accent-primary)]"
              >
                <Briefcase className="w-4 h-4" />
              </div>

              <GlassCard tier={2} interactive className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1">
                    <GlassBadge tone="accent">{exp.type || 'Full-time'}</GlassBadge>
                    <h2 className="text-xl font-bold text-[var(--text-primary)] pt-1">
                      {exp.position}
                    </h2>
                    <p className="text-sm font-semibold text-[var(--text-secondary)]">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 text-xs text-[var(--text-secondary)]">
                    <span className="inline-flex items-center gap-1.5 font-mono px-2.5 py-1 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-subtle)] lg-tabular">
                      <Calendar className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                      {exp.duration}
                    </span>
                    {exp.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                        {exp.location}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {exp.description}
                </p>

                {exp.achievements && exp.achievements.length > 0 && (
                  <ul className="space-y-2">
                    {exp.achievements.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
                        <CheckCircle2 className="w-4 h-4 text-[var(--status-success)] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {exp.skills && exp.skills.length > 0 && (
                  <div className="pt-4 border-t border-[var(--divider-subtle)] flex flex-wrap gap-1.5">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-[var(--surface-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </GlassCard>
            </div>
          ))}
        </div>
      )}

      <div className="text-center pt-4">
        <Link to="/contact" className="lg-btn-primary">
          <span>Discuss Opportunities</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
