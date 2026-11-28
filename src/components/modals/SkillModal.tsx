import React from 'react';
import { Skill } from '../../types';
import { useTheme } from '../../context/ThemeContext';
import { TechLogo } from '../common/TechLogo';
import { 
  X, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  BarChart3, 
  FolderGit2,
  Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SkillModalProps {
  skill: Skill | null;
  isOpen?: boolean;
  onClose: () => void;
  onSelectProject?: (projectName: string) => void;
}

export const SkillModal: React.FC<SkillModalProps> = ({ skill, onClose }) => {
  const { isNeon } = useTheme();

  React.useEffect(() => {
    if (!skill) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [skill, onClose]);

  if (!skill) return null;

  const experienceValue = skill.experience || skill.experienceDuration || '4+ Years';
  const projectsList = skill.projects || skill.projectsUsing || [];
  const highlights = skill.proficiencyHighlights || [];

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto" 
        role="dialog" 
        aria-modal="true" 
        aria-label={skill.name}
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className={`fixed inset-0 backdrop-blur-md transition-opacity cursor-pointer ${
            isNeon ? 'bg-black/45' : 'bg-[#172B4D]/25'
          }`}
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 26, stiffness: 320 }}
          id="skill-modal-content"
          className={`relative w-full max-w-xl p-6 sm:p-8 rounded-2xl border shadow-2xl z-10 overflow-hidden ${
            isNeon
              ? 'bg-white/95 border-[#E6E8E1] text-[#10110F] backdrop-blur-xl'
              : 'apple-glass-modal text-[#172B4D]'
          }`}
        >
          {/* Subtle Ambient Glow */}
          <div 
            aria-hidden="true"
            className={`absolute -top-24 -right-24 w-52 h-52 rounded-full blur-3xl opacity-25 pointer-events-none ${
              isNeon ? 'bg-[#B7F32B]' : 'bg-gradient-to-tr from-[#93C5FD]/40 to-[#C4B4FA]/40'
            }`} 
          />

          {/* Close Button */}
          <button
            onClick={onClose}
            id="skill-modal-close-btn"
            aria-label="Close skill details"
            className={`absolute top-4 right-4 z-20 p-2 rounded-xl border transition-colors cursor-pointer focus-visible:ring-2 focus-visible:outline-none ${
              isNeon
                ? 'border-[#E6E8E1] bg-white/90 text-[#10110F] hover:border-[#10110F] focus-visible:ring-[#B7F32B]'
                : 'apple-glass-btn-white text-[#0F172A] focus-visible:ring-[#3B82F6]'
            }`}
          >
            <X className="w-4 h-4" />
          </button>

          {/* Header */}
          <div className="flex items-start gap-4 mb-6 pr-10">
            {/* Tech Logo Frame */}
            <div 
              className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 border shadow-xs ${
                isNeon ? 'bg-[#F7F8F5] border-[#E6E8E1]' : 'apple-glass-subtle-blue'
              }`}
            >
              <TechLogo logo={skill.logo || skill.id} size={32} className="w-8 h-8" />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className={`text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md border ${
                  isNeon
                    ? 'bg-[#ECF9D3] text-[#10110F] border-[#B7F32B]/40'
                    : 'apple-glass-pill text-[#0F172A]'
                }`}>
                  {skill.category}
                </span>
                
                <span className={`text-xs font-mono flex items-center gap-1 ${
                  isNeon ? 'text-[#686B65]' : 'text-[#657B98]'
                }`}>
                  <Clock className={`w-3.5 h-3.5 ${isNeon ? 'text-[#65A30D]' : 'text-[#2563EB]'}`} />
                  <span>{experienceValue}</span>
                </span>
              </div>
              
              <h3 className={`text-2xl font-black tracking-tight ${
                isNeon ? 'text-[#10110F]' : 'text-[#172B4D]'
              }`}>
                {skill.name}
              </h3>
            </div>
          </div>

          {/* Proficiency Mastery Bar */}
          <div 
            className={`mb-6 p-4 rounded-xl border ${
              isNeon
                ? 'bg-[#F7F8F5] border-[#E6E8E1]'
                : 'apple-glass-subtle-blue'
            }`}
          >
            <div className="flex justify-between items-center mb-2">
              <span className={`text-xs font-mono font-semibold uppercase tracking-wider flex items-center gap-1.5 ${
                isNeon ? 'text-[#4D6B00]' : 'text-[#1E40AF]'
              }`}>
                <BarChart3 className="w-4 h-4" />
                Technical Mastery
              </span>
              <span className={`text-sm font-mono font-bold tabular-nums ${
                isNeon ? 'text-[#10110F]' : 'text-[#0F172A]'
              }`}>
                {skill.level}%
              </span>
            </div>
            
            <div className={`w-full h-2 rounded-full overflow-hidden border ${
              isNeon ? 'bg-slate-200 border-slate-300' : 'bg-blue-100/80 border-blue-200/70'
            }`}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${skill.level}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className={`h-full rounded-full ${
                  isNeon ? 'bg-[#B7F32B]' : 'bg-gradient-to-r from-[#3B82F6] via-[#6366F1] to-[#7C3AED]'
                }`}
              />
            </div>
          </div>

          {/* Detailed Description */}
          <div className="mb-6">
            <h4 className={`text-xs font-mono font-semibold uppercase tracking-wider mb-2 flex items-center gap-1.5 ${
              isNeon ? 'text-[#4D6B00]' : 'text-[#1E40AF]'
            }`}>
              <Layers className="w-3.5 h-3.5" />
              Architectural Overview
            </h4>
            <p className={`text-xs sm:text-sm leading-relaxed ${
              isNeon ? 'text-[#686B65]' : 'text-[#657B98]'
            }`}>
              {skill.description}
            </p>
          </div>

          {/* Key Strengths / Highlights */}
          {highlights.length > 0 && (
            <div className="mb-6">
              <h4 className={`text-xs font-mono font-semibold uppercase tracking-wider mb-2.5 ${
                isNeon ? 'text-[#4D6B00]' : 'text-[#6D28D9]'
              }`}>
                Core Strengths &amp; Implementations
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {highlights.map((highlight, idx) => (
                  <div 
                    key={idx}
                    className={`flex items-center gap-2 text-xs p-2.5 rounded-lg border ${
                      isNeon
                        ? 'text-[#10110F] bg-[#F7F8F5] border-[#E6E8E1]'
                        : 'apple-glass-subtle text-[#0F172A]'
                    }`}
                  >
                    <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${isNeon ? 'text-[#65A30D]' : 'text-[#2563EB]'}`} />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects Using This Skill */}
          {projectsList.length > 0 && (
            <div className="mb-6">
              <h4 className={`text-xs font-mono font-semibold uppercase tracking-wider mb-2.5 flex items-center gap-1.5 ${
                isNeon ? 'text-[#4D6B00]' : 'text-[#6D28D9]'
              }`}>
                <FolderGit2 className="w-3.5 h-3.5" />
                Featured In Projects
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {projectsList.map((proj, idx) => (
                  <span
                    key={idx}
                    className={`inline-flex items-center gap-1 text-xs font-mono px-2.5 py-1 rounded-md border ${
                      isNeon
                        ? 'bg-[#F7F8F5] border-[#E6E8E1] text-[#10110F]'
                        : 'apple-glass-subtle-lavender text-[#151238]'
                    }`}
                  >
                    <span>{proj}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Action */}
          <div className={`pt-4 border-t flex justify-end ${
            isNeon ? 'border-[#E6E8E1]' : 'border-[#82B9FF]/35'
          }`}>
            <button
              onClick={onClose}
              id="skill-modal-done-btn"
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs focus-visible:ring-2 focus-visible:outline-none ${
                isNeon
                  ? 'bg-[#B7F32B] text-[#10110F] hover:bg-[#C4FF32] focus-visible:ring-[#B7F32B]'
                  : 'apple-glass-btn-primary text-white focus-visible:ring-[#3B82F6]'
              }`}
            >
              Done
            </button>
          </div>
        </motion.div>

      </div>
    </AnimatePresence>
  );
};
