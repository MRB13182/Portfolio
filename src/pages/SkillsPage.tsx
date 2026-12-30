import React, { useState, useMemo } from 'react';
import { Search, Cpu, X } from 'lucide-react';
import { Stack } from '@phosphor-icons/react';
import { usePortfolioData } from '../context/DataContext';
import { Skill } from '../types';
import { SkillModal } from '../components/modals/SkillModal';
import { TechLogo } from '../components/common/TechLogo';
import { GlassCard, GlassTabs, EmptyState } from '../components/ui';

const CATEGORY_ORDER = [
  'Frontend Development',
  'Backend Development',
  'Database',
  'Cloud & DevOps',
  'UI/UX & Design',
];

export const SkillsPage: React.FC = () => {
  const { skills } = usePortfolioData();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSkill, setActiveSkill] = useState<Skill | null>(null);

  const tabs = [
    { value: 'All', label: 'All', count: skills.length },
    { value: 'Frontend Development', label: 'Frontend' },
    { value: 'Backend Development', label: 'Backend' },
    { value: 'Database', label: 'Database' },
    { value: 'Cloud & DevOps', label: 'Cloud & DevOps' },
    { value: 'UI/UX & Design', label: 'UI/UX' },
  ];

  const filteredSkills = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return skills.filter((skill) => {
      const catMatch =
        selectedCategory === 'All' ||
        skill.category.toLowerCase() === selectedCategory.toLowerCase() ||
        (selectedCategory === 'Cloud & DevOps' &&
          (skill.category.toLowerCase().includes('cloud') ||
            skill.category.toLowerCase().includes('devops'))) ||
        (selectedCategory === 'UI/UX & Design' &&
          (skill.category.toLowerCase().includes('design') ||
            skill.category.toLowerCase().includes('ui')));

      if (!catMatch) return false;
      if (!q) return true;

      return (
        skill.name.toLowerCase().includes(q) ||
        skill.category.toLowerCase().includes(q) ||
        skill.description.toLowerCase().includes(q) ||
        (skill.keywords?.some((k) => k.toLowerCase().includes(q)) ?? false)
      );
    });
  }, [skills, selectedCategory, searchQuery]);

  const renderTile = (skill: Skill) => (
    <GlassCard
      key={skill.id}
      tier={2}
      interactive
      padding="sm"
      role="button"
      tabIndex={0}
      onClick={() => setActiveSkill(skill)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setActiveSkill(skill);
        }
      }}
      className="flex flex-col items-center text-center cursor-pointer group"
    >
      <div className="w-10 h-10 rounded-[12px] bg-[var(--surface-subtle)] border border-[var(--border-subtle)] flex items-center justify-center mb-2.5 group-hover:border-[var(--accent-border)] transition-colors duration-150">
        <TechLogo logo={skill.logo || skill.id} size={22} className="w-5 h-5" />
      </div>
      <h3 className="text-[12.5px] sm:text-[13px] font-medium text-[var(--text-primary)] truncate w-full leading-[1.4]">
        {skill.name}
      </h3>
      <div className="w-full mt-3 space-y-1">
        <div className="flex justify-between text-[10px] font-mono text-[var(--text-muted)] lg-tabular">
          <span>Proficiency</span>
          <span>{skill.level}%</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-[var(--surface-subtle)] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]"
            style={{ width: `${skill.level}%` }}
          />
        </div>
      </div>
    </GlassCard>
  );

  return (
    <div className="lg-container py-6 sm:py-10 space-y-7">
      {/* Header */}
      <div className="text-center max-w-lg mx-auto space-y-2">
        <div className="lg-section-pill mx-auto">
          <span className="w-5 h-5 rounded-full bg-[var(--surface-primary)] text-[var(--accent-primary)] inline-flex items-center justify-center shadow-xs">
            <Stack weight="duotone" size={13} />
          </span>
          <span>Technical Stack</span>
        </div>
        <h1 className="lg-h1">Skills &amp; Technologies</h1>
        <p className="lg-body-lg">
          Production-tested languages, frameworks, databases, infrastructure, and design tools.
        </p>
      </div>

      {/* Search & Segmented Category Tabs */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search skills or tools..."
            className="lg-input !pl-10 !pr-9"
            aria-label="Search skills"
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

      {/* Grid */}
      {filteredSkills.length === 0 ? (
        <EmptyState
          icon={Cpu}
          title="No matching skills"
          description="Try another keyword or reset the category filter."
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
      ) : selectedCategory === 'All' && !searchQuery ? (
        <div className="space-y-12">
          {CATEGORY_ORDER.map((category) => {
            const group = skills.filter((s) => s.category === category);
            if (group.length === 0) return null;
            return (
              <section key={category} className="space-y-4">
                <div className="flex items-center justify-between pb-2.5 border-b border-[var(--divider-subtle)]">
                  <h2 className="text-lg font-bold text-[var(--text-primary)]">{category}</h2>
                  <span className="text-xs font-mono text-[var(--text-muted)] lg-tabular">
                    {group.length}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
                  {group.map(renderTile)}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {filteredSkills.map(renderTile)}
        </div>
      )}

      <SkillModal
        skill={activeSkill}
        isOpen={Boolean(activeSkill)}
        onClose={() => setActiveSkill(null)}
      />
    </div>
  );
};
