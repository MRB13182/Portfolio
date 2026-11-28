import React from 'react';
import { portfolioConfig } from '../config/portfolio';
import { useTheme } from '../context/ThemeContext';
import { Briefcase, Calendar, MapPin, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export const ExperiencePage: React.FC = () => {
  const { isNeon } = useTheme();
  const experiences = portfolioConfig.experience;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-20">
      
      {/* Header */}
      <div className="mb-12 sm:mb-16 text-center max-w-3xl mx-auto">
        <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-3 border ${
          isNeon
            ? 'bg-white text-[#10110F] border-[#E6E8E1]'
            : 'apple-glass-pill-blue text-[#172B4D]'
        }`}>
          {isNeon ? (
            <span className="w-2 h-2 rounded-full bg-[#B7F32B]" />
          ) : (
            <Briefcase className="w-3.5 h-3.5 text-[#2563EB]" />
          )}
          <span className="font-mono uppercase tracking-wider text-[11px]">
            CAREER & PROFESSIONAL HISTORY
          </span>
        </div>

        <h1 className={`font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight mb-4 ${
          isNeon ? 'text-[#10110F]' : 'text-[#172B4D]'
        }`}>
          Professional{' '}
          <span className={
            isNeon 
              ? 'italic font-normal underline decoration-[#B7F32B] decoration-4 underline-offset-4' 
              : 'text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#6D28D9]'
          }>
            Experience
          </span>
        </h1>

        <p className={`text-sm sm:text-base leading-relaxed ${
          isNeon ? 'text-[#686B65]' : 'text-[#657B98]'
        }`}>
          A proven track record of engineering scalable digital architectures, enterprise SaaS applications, and human-centered user experiences.
        </p>
      </div>

      {/* Experience Timeline Cards */}
      <div className="space-y-6 sm:space-y-8">
        {experiences.map((exp, idx) => {
          const cardGlassClass = idx % 3 === 0
            ? 'apple-glass-blue text-[#172B4D]'
            : idx % 3 === 1
              ? 'apple-glass-white text-[#172B4D]'
              : 'apple-glass-lavender text-[#493A70]';

          const subtleChipClass = idx % 3 === 0
            ? 'apple-glass-subtle'
            : idx % 3 === 1
              ? 'apple-glass-subtle-blue'
              : 'apple-glass-subtle-lavender';

          return (
            <motion.div
              key={exp.id || idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className={`p-6 sm:p-8 lg:p-10 rounded-3xl border transition-all duration-300 ${
                isNeon
                  ? 'bg-white border-[#E6E8E1] hover:border-[#10110F] shadow-xs hover:shadow-lg'
                  : cardGlassClass
              }`}
            >
              {/* Top row: Role, Company, Period badge */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <span className={`text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-full mb-2 inline-block border ${
                    isNeon
                      ? 'bg-[#ECF9D3] text-[#10110F] border-[#B7F32B]/40'
                      : subtleChipClass
                  }`}>
                    {exp.type || 'Full-time'}
                  </span>
                  
                  <h2 className={`font-display font-bold text-xl sm:text-2xl tracking-tight ${
                    isNeon ? 'text-[#10110F]' : idx % 3 === 2 ? 'text-[#493A70]' : 'text-[#172B4D]'
                  }`}>
                    {exp.position}
                  </h2>
                  
                  <div className={`text-sm font-semibold mt-1 ${
                    isNeon ? 'text-[#686B65]' : 'text-[#657B98]'
                  }`}>
                    {exp.company}
                  </div>
                </div>

                <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-2 text-xs">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-mono font-medium ${
                    isNeon
                      ? 'bg-[#F7F8F5] border-[#E6E8E1] text-[#10110F]'
                      : subtleChipClass
                  }`}>
                    <Calendar className={`w-3.5 h-3.5 ${isNeon ? 'text-[#B7F32B]' : idx % 3 === 2 ? 'text-[#6D28D9]' : 'text-[#2563EB]'}`} />
                    <span>{exp.duration}</span>
                  </span>

                  {exp.location && (
                    <span className={`inline-flex items-center gap-1 text-[11px] ${
                      isNeon ? 'text-[#686B65]' : 'text-[#657B98]'
                    }`}>
                      <MapPin className="w-3 h-3" />
                      <span>{exp.location}</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className={`text-sm sm:text-base leading-relaxed mb-6 ${
                isNeon ? 'text-[#686B65]' : 'text-[#657B98]'
              }`}>
                {exp.description}
              </p>

              {/* Achievements bullets */}
              {exp.achievements && exp.achievements.length > 0 && (
                <div className="mb-6 space-y-2">
                  <h3 className={`text-xs font-bold uppercase tracking-wider mb-2 ${
                    isNeon ? 'text-[#10110F]' : idx % 3 === 2 ? 'text-[#493A70]' : 'text-[#2563EB]'
                  }`}>
                    Key Accomplishments:
                  </h3>
                  <ul className="space-y-2">
                    {exp.achievements.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm">
                        <span className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${
                          isNeon ? 'bg-[#B7F32B]' : idx % 3 === 2 ? 'bg-[#6D28D9]' : 'bg-[#2563EB]'
                        }`} />
                        <span className={isNeon ? 'text-[#10110F]' : 'text-[#172B4D]'}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tech stack tags */}
              {exp.skills && exp.skills.length > 0 && (
                <div className={`pt-4 border-t flex flex-wrap items-center gap-1.5 ${
                  isNeon ? 'border-[#E6E8E1]' : 'border-[#82B9FF]/30'
                }`}>
                  {exp.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className={`text-[10px] sm:text-[11px] font-mono px-2.5 py-1 rounded-lg border ${
                        isNeon
                          ? 'bg-[#F7F8F5] border-[#E6E8E1] text-[#10110F]'
                          : subtleChipClass
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="mt-16 text-center">
        <Link
          to="/contact"
          className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold transition duration-200 active:scale-95 ${
            isNeon
              ? 'bg-[#B7F32B] text-[#10110F] hover:bg-[#C4FF32] shadow-[0_4px_16px_rgba(183,243,43,0.30)]'
              : 'apple-glass-btn-primary text-white'
          }`}
        >
          <span>Discuss Opportunities</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

    </div>
  );
};
