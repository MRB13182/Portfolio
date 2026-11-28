import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { usePortfolioData } from '../context/DataContext';
import { portfolioConfig } from '../config/portfolio';
import { 
  Briefcase, 
  FolderCheck, 
  Users, 
  ArrowUpRight, 
  Award, 
  Sparkles,
  Terminal,
  Cpu,
  Layers,
  HeartHandshake
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export const AboutPage: React.FC = () => {
  const { isNeon } = useTheme();
  const { profile } = usePortfolioData();

  const fullName = profile?.name || portfolioConfig.personal.name || (isNeon ? 'Abdullah Tariq' : 'Aarav Singh');
  const yearsExp = profile?.years_of_experience || portfolioConfig.personal.yearsOfExperience || 5;
  const bio = profile?.bio || portfolioConfig.personal.bio;
  const extendedBio = profile?.extended_bio || portfolioConfig.personal.extendedBio;
  const profileImg = profile?.profile_image || portfolioConfig.assets.profileImage || '/profile/profile.png';

  const stats = [
    {
      icon: Briefcase,
      value: `${yearsExp}+`,
      label: 'Years Experience',
      desc: 'Developing scalable web & mobile products',
    },
    {
      icon: FolderCheck,
      value: '50+',
      label: 'Projects Delivered',
      desc: 'End-to-end applications launched',
    },
    {
      icon: Users,
      value: '20+',
      label: 'Happy Clients',
      desc: 'Across North America, Europe & Asia',
    },
    {
      icon: Award,
      value: '99%',
      label: 'Success Rate',
      desc: 'On-time delivery & satisfaction',
    },
  ];

  const philosophies = [
    {
      title: 'Human-Centered Utility',
      desc: 'Every line of code and UI element exists to solve a real human problem simply and gracefully.',
    },
    {
      title: 'High-Performance Architecture',
      desc: 'Prioritizing sub-second loading, clean state isolation, and zero-compromise runtime responsiveness.',
    },
    {
      title: 'Enduring Craftsmanship',
      desc: 'Writing maintainable, type-safe, and self-documenting code built to scale over years, not months.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-20">
      
      {/* Top Banner / Hero of About */}
      <div className="mb-16 sm:mb-20">
        <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-4 border ${
          isNeon
            ? 'bg-white text-[#10110F] border-[#E6E8E1]'
            : 'apple-glass-pill-blue text-[#172B4D]'
        }`}>
          {isNeon ? (
            <span className="w-2 h-2 rounded-full bg-[#B7F32B]" />
          ) : (
            <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />
          )}
          <span className="font-mono uppercase tracking-wider text-[11px]">
            BIOGRAPHY & PHILOSOPHY
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left: Headline & Bio */}
          <div className="lg:col-span-7">
            <h1 className={`font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.08] mb-6 ${
              isNeon ? 'text-[#10110F]' : 'text-[#172B4D]'
            }`}>
              Designing with Empathy.<br />
              <span className={
                isNeon 
                  ? 'italic font-normal underline decoration-[#B7F32B] decoration-4 underline-offset-4' 
                  : 'text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#6D28D9]'
              }>
                Engineering with Purpose.
              </span>
            </h1>

            <div className={`space-y-4 text-sm sm:text-base leading-relaxed ${
              isNeon ? 'text-[#686B65]' : 'text-[#657B98]'
            }`}>
              <p>{bio}</p>
              <p>{extendedBio}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/projects"
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold transition duration-200 active:scale-95 ${
                  isNeon
                    ? 'bg-[#B7F32B] text-[#10110F] hover:bg-[#C4FF32] shadow-sm'
                    : 'apple-glass-btn-primary text-white'
                }`}
              >
                <span>View My Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <Link
                to="/contact"
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold border transition duration-200 active:scale-95 ${
                  isNeon
                    ? 'bg-white border-[#E6E8E1] text-[#10110F] hover:border-[#10110F]'
                    : 'apple-glass-btn-white text-[#172B4D]'
                }`}
              >
                <span>Let's Talk</span>
              </Link>
            </div>
          </div>

          {/* Right: Portrait Card (Frosted White Liquid Glass) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm">
              
              {/* Back glow */}
              <div className={`absolute -inset-2 rounded-3xl blur-xl opacity-65 ${
                isNeon ? 'bg-[#B7F32B]/40' : 'bg-gradient-to-tr from-[#69AFFF]/35 via-white/50 to-[#CDBEFF]/35'
              }`} />

              <div className={`relative rounded-3xl overflow-hidden border p-3 ${
                isNeon 
                  ? 'bg-white border-[#E6E8E1] shadow-xl' 
                  : 'apple-glass-white text-[#172B4D]'
              }`}>
                <div className={`aspect-[4/5] rounded-2xl overflow-hidden ${isNeon ? 'bg-slate-900' : 'bg-[#EAF5FF] border border-white/80'}`}>
                  <img 
                    src={profileImg} 
                    alt={fullName}
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80';
                    }}
                  />
                </div>

                <div className="p-4 flex items-center justify-between">
                  <div>
                    <h3 className={`font-display font-bold text-base ${isNeon ? 'text-[#10110F]' : 'text-[#172B4D]'}`}>
                      {fullName}
                    </h3>
                    <span className={`text-xs ${isNeon ? 'text-[#686B65]' : 'text-[#657B98]'}`}>
                      Full-Stack &amp; AI Engineer
                    </span>
                  </div>

                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold border ${
                    isNeon ? 'bg-[#ECF9D3] text-[#10110F] border-transparent' : 'apple-glass-subtle-blue text-[#172B4D]'
                  }`}>
                    Active
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* 4 Metrics Cards (Balanced Blue, White & Lavender) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16 sm:mb-20">
        {stats.map((s, idx) => {
          const Icon = s.icon;
          const cardClass = idx === 0
            ? 'apple-glass-blue text-[#172B4D]'
            : idx === 1
              ? 'apple-glass-white text-[#172B4D]'
              : idx === 2
                ? 'apple-glass-lavender text-[#493A70]'
                : 'apple-glass-blue text-[#172B4D]';

          const iconClass = idx === 0
            ? 'apple-glass-subtle border text-[#2563EB]'
            : idx === 1
              ? 'apple-glass-subtle-blue border text-[#172B4D]'
              : idx === 2
                ? 'apple-glass-subtle-lavender border text-[#493A70]'
                : 'apple-glass-subtle border text-[#2563EB]';

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className={`p-6 rounded-2xl border transition-all duration-300 ${
                isNeon
                  ? 'bg-white border-[#E6E8E1] hover:border-[#10110F] shadow-xs'
                  : cardClass
              }`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${
                isNeon
                  ? 'bg-[#ECF9D3] text-[#10110F]'
                  : iconClass
              }`}>
                <Icon className="w-5 h-5" />
              </div>

              <div className={`font-display font-black text-3xl tracking-tight mb-1 ${
                isNeon ? 'text-[#10110F]' : idx === 2 ? 'text-[#493A70]' : 'text-[#172B4D]'
              }`}>
                {s.value}
              </div>

              <div className={`font-bold text-sm mb-1 ${
                isNeon ? 'text-[#10110F]' : idx === 2 ? 'text-[#493A70]' : 'text-[#172B4D]'
              }`}>
                {s.label}
              </div>

              <p className={`text-xs ${isNeon ? 'text-[#686B65]' : 'text-[#657B98]'}`}>
                {s.desc}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Engineering Philosophy (Light Blue Liquid Glass Panel) */}
      <div className={`p-8 sm:p-12 rounded-3xl border mb-16 ${
        isNeon
          ? 'bg-white border-[#E6E8E1] shadow-xs'
          : 'apple-glass-blue text-[#172B4D]'
      }`}>
        <div className="flex items-center gap-2 mb-3">
          <span className={`w-2 h-2 rounded-full ${isNeon ? 'bg-[#B7F32B]' : 'bg-[#2563EB]'}`} />
          <span className={`text-xs font-mono font-bold uppercase tracking-wider ${
            isNeon ? 'text-[#686B65]' : 'text-[#2563EB]'
          }`}>
            CORE PRINCIPLES
          </span>
        </div>

        <h2 className={`font-display font-bold text-2xl sm:text-4xl mb-8 ${
          isNeon ? 'text-[#10110F]' : 'text-[#172B4D]'
        }`}>
          How I Approach Software Architecture
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {philosophies.map((p, i) => (
            <div key={i} className="flex flex-col">
              <span className={`text-xl font-mono font-black mb-2 ${
                isNeon ? 'text-[#B7F32B]' : i === 1 ? 'text-[#493A70]' : 'text-[#2563EB]'
              }`}>
                0{i + 1}.
              </span>
              <h3 className={`font-bold text-base sm:text-lg mb-2 ${
                isNeon ? 'text-[#10110F]' : 'text-[#172B4D]'
              }`}>
                {p.title}
              </h3>
              <p className={`text-xs sm:text-sm leading-relaxed ${
                isNeon ? 'text-[#686B65]' : 'text-[#657B98]'
              }`}>
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
