import React from 'react';
import { Project } from '../../types';
import { useTheme } from '../../context/ThemeContext';
import { SafeImage } from '../common/SafeImage';
import { 
  X, 
  ExternalLink, 
  Github, 
  Sparkles, 
  CheckCircle2, 
  Workflow
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProjectModalProps {
  project: Project | null;
  isOpen?: boolean;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const { isNeon } = useTheme();

  React.useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto" 
        role="dialog" 
        aria-modal="true" 
        aria-label={project.title}
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className={`fixed inset-0 backdrop-blur-none sm:backdrop-blur-md transition-opacity cursor-pointer transform-gpu ${
            isNeon ? 'bg-black/45' : 'bg-[#172B4D]/25'
          }`}
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 26, stiffness: 300 }}
          id="project-modal-container"
          className={`relative w-full max-w-4xl max-h-[90vh] rounded-2xl glass-accelerated border shadow-2xl z-10 overflow-hidden flex flex-col ${
            isNeon
              ? 'bg-white/95 border-[#E6E8E1] text-[#10110F] backdrop-blur-xl'
              : 'apple-glass-modal text-[#172B4D]'
          }`}
        >
          {/* Close Button Top Right */}
          <button
            onClick={onClose}
            id="project-modal-close-btn"
            aria-label="Close project modal"
            className={`absolute top-4 right-4 z-30 p-2 rounded-xl border transition-colors cursor-pointer focus-visible:ring-2 focus-visible:outline-none ${
              isNeon
                ? 'border-[#E6E8E1] bg-white/90 text-[#10110F] hover:border-[#10110F] focus-visible:ring-[#B7F32B]'
                : 'apple-glass-btn-white text-[#0F172A] focus-visible:ring-[#3B82F6]'
            }`}
          >
            <X className="w-4 h-4" />
          </button>

          {/* Scrollable Modal Content */}
          <div className="overflow-y-auto p-6 sm:p-8 lg:p-10">
            
            {/* Top Project Banner / Hero Preview */}
            <div className={`relative w-full h-56 sm:h-80 rounded-xl overflow-hidden mb-8 border ${
              isNeon ? 'border-[#E6E8E1]' : 'border-white/70 bg-[#0F172A]'
            }`}>
              <SafeImage
                src={project.image}
                alt={project.title}
                fallbackType="project"
                fallbackText={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3.5 left-3.5 z-10">
                <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-mono font-semibold uppercase tracking-wider backdrop-blur-md border ${
                  isNeon
                    ? 'bg-[#10110F]/85 text-[#B7F32B] border-white/10'
                    : 'apple-glass-pill text-[#0F172A]'
                }`}>
                  {project.category}
                </span>
              </div>
            </div>

            {/* Title & Tagline */}
            <div className="mb-6">
              <h2 className={`text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight mb-2 ${
                isNeon ? 'text-[#10110F]' : 'text-[#172B4D]'
              }`}>
                {project.title}
              </h2>
              <p className={`text-sm sm:text-base font-medium ${
                isNeon ? 'text-[#4D6B00]' : 'text-[#2563EB]'
              }`}>
                {project.tagline}
              </p>
            </div>

            {/* Action Direct Buttons */}
            <div className="flex flex-wrap items-center gap-3 mb-8">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="project-modal-live-link"
                  className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer shadow-md focus-visible:ring-2 focus-visible:outline-none ${
                    isNeon
                      ? 'bg-[#B7F32B] text-[#10110F] hover:bg-[#C4FF32] focus-visible:ring-[#B7F32B]'
                      : 'apple-glass-btn-primary text-white focus-visible:ring-[#3B82F6]'
                  }`}
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Launch Live Platform</span>
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="project-modal-github-link"
                  className={`px-5 py-2.5 rounded-xl font-semibold text-xs flex items-center gap-2 border transition-all cursor-pointer focus-visible:ring-2 focus-visible:outline-none ${
                    isNeon
                      ? 'bg-white border-[#E6E8E1] text-[#10110F] hover:border-[#10110F] focus-visible:ring-[#10110F]'
                      : 'apple-glass-btn-white text-[#0F172A] focus-visible:ring-[#3B82F6]'
                  }`}
                >
                  <Github className={`w-4 h-4 ${isNeon ? 'text-[#10110F]' : 'text-[#2563EB]'}`} />
                  <span>Source Repository</span>
                </a>
              )}
            </div>

            {/* In-depth Description */}
            <div className="mb-8">
              <h4 className={`text-xs font-mono font-semibold uppercase tracking-wider mb-2.5 ${
                isNeon ? 'text-[#4D6B00]' : 'text-[#1E40AF]'
              }`}>
                Overview &amp; Problem Solved
              </h4>
              <p className={`text-sm sm:text-base leading-relaxed ${
                isNeon ? 'text-[#686B65]' : 'text-[#657B98]'
              }`}>
                {project.description}
              </p>
            </div>

            {/* Key Features List */}
            {project.features && project.features.length > 0 && (
              <div className="mb-8">
                <h4 className={`text-xs font-mono font-semibold uppercase tracking-wider mb-3 flex items-center gap-2 ${
                  isNeon ? 'text-[#4D6B00]' : 'text-[#1E40AF]'
                }`}>
                  <Sparkles className="w-3.5 h-3.5" />
                  Key Architectural Features
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {project.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className={`p-3.5 rounded-xl border flex items-start gap-3 ${
                        isNeon
                          ? 'bg-[#F7F8F5] border-[#E6E8E1] text-[#10110F]'
                          : 'apple-glass-subtle-blue text-[#0F172A]'
                      }`}
                    >
                      <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${isNeon ? 'text-[#65A30D]' : 'text-[#2563EB]'}`} />
                      <span className="text-xs sm:text-sm font-medium leading-snug">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Architecture Highlights */}
            {project.architecture && project.architecture.length > 0 && (
              <div className="mb-8">
                <h4 className={`text-xs font-mono font-semibold uppercase tracking-wider mb-3 flex items-center gap-2 ${
                  isNeon ? 'text-[#4D6B00]' : 'text-[#6D28D9]'
                }`}>
                  <Workflow className="w-3.5 h-3.5" />
                  System Architecture Highlights
                </h4>
                <div className="flex flex-col gap-2">
                  {project.architecture.map((arch, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border font-mono text-xs ${
                        isNeon
                          ? 'bg-[#F7F8F5] border-[#E6E8E1] text-[#10110F]'
                          : 'apple-glass-subtle-lavender text-[#151238]'
                      }`}
                    >
                      &gt; {arch}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Stack */}
            <div>
              <h4 className={`text-xs font-mono font-semibold uppercase tracking-wider mb-3 ${
                isNeon ? 'text-[#4D6B00]' : 'text-[#1E40AF]'
              }`}>
                Technologies &amp; Libraries
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className={`text-xs font-mono px-3 py-1 rounded-lg border ${
                      isNeon
                        ? 'bg-[#F7F8F5] border-[#E6E8E1] text-[#10110F]'
                        : 'apple-glass-subtle-blue text-[#0F172A]'
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Modal Footer */}
          <div className={`p-4 sm:p-5 border-t flex items-center justify-between text-xs font-mono ${
            isNeon
              ? 'border-[#E6E8E1] bg-[#F7F8F5] text-[#686B65]'
              : 'border-[#82B9FF]/35 bg-[#EAF5FF]/70 text-[#657B98]'
          }`}>
            <span>
              Engineered by MD. Moshiur Rahman
            </span>
            <button
              onClick={onClose}
              id="project-modal-footer-close-btn"
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                isNeon
                  ? 'bg-white border-[#E6E8E1] text-[#10110F] hover:border-[#10110F]'
                  : 'apple-glass-btn-white text-[#0F172A]'
              }`}
            >
              Close
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
