import React from 'react';
import { Link } from 'react-router-dom';
import { portfolioConfig } from '../../config/portfolio';
import { usePortfolioData } from '../../context/DataContext';
import { SafeImage } from '../common/SafeImage';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { FloatingElement } from '../common/ScrollReveal';

export const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { profile } = usePortfolioData();

  const fullName = profile?.name || portfolioConfig.personal.name || 'Aarav Singh';
  const primaryTitle = (profile?.titles && profile.titles[0]) || 'Digital Product Designer';
  
  const introText = profile?.bio || 'I design and build thoughtful digital experiences with clean interfaces, reliable engineering and attention to detail.';
  const yearsExp = profile?.years_of_experience || portfolioConfig.personal.yearsOfExperience || 3;

  const trustedBrands = [
    { name: 'Google', icon: 'Google' },
    { name: 'Microsoft', icon: 'Microsoft' },
    { name: 'airbnb', icon: 'airbnb' },
    { name: 'HubSpot', icon: 'HubSpot' },
    { name: 'dribbble', icon: 'dribbble' },
  ];

  return (
    <section 
      id="home" 
      aria-label="Introduction & Hero"
      className="relative pt-28 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[radial-gradient(ellipse_at_18%_18%,rgba(255,255,255,0.65),transparent_48%),radial-gradient(ellipse_at_82%_68%,rgba(105,175,255,0.22),transparent_52%)]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* ============================================================
              LEFT COLUMN: Editorial Typography & Actions (Cols 1-7)
              ============================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Small Greeting Label */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full apple-glass-pill-blue border text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-[#172B4D] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
              <span>HELLO, I'M</span>
            </div>

            {/* Large Personal Name */}
            <h1 className="text-4xl sm:text-6xl lg:text-[62px] font-black tracking-tight leading-[1.04] mb-2 sm:mb-3 text-[#172B4D]">
              {fullName}
            </h1>

            {/* Gradient-Highlighted Professional Designation */}
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-4 sm:mb-5 bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#6D28D9] bg-clip-text text-transparent">
              {primaryTitle}
            </h2>

            {/* Short Professional Introduction */}
            <p className="text-sm sm:text-base leading-relaxed max-w-xl mb-7 sm:mb-9 text-[#657B98]">
              {introText}
            </p>

            {/* Two CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-10 sm:mb-12">
              {/* Primary Action Button (Blue-to-Purple Apple Liquid Glass) */}
              <Link
                to="/projects"
                id="hero-view-work-cta"
                className="portfolio-interactive inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-[13px] font-bold apple-glass-btn-primary text-white transition-all duration-200 active:scale-95"
              >
                <span>View My Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              {/* Secondary Action Button (Frosted White Liquid Glass Pill) */}
              <Link
                to="/contact"
                id="hero-contact-cta"
                className="portfolio-interactive inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-[13px] font-semibold apple-glass-btn-white text-[#172B4D] transition-all duration-200 active:scale-95"
              >
                <span>Contact Me</span>
                <ArrowUpRight className="w-4 h-4 text-[#2563EB]" />
              </Link>
            </div>

            {/* Trusted Brands / Technologies Indicators */}
            <div className="flex flex-col gap-2 pt-4 border-t border-[#82B9FF]/35 w-full max-w-lg">
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-[#657B98]">
                Trusted by
              </span>

              <div className="flex flex-wrap items-center gap-5 sm:gap-7">
                {trustedBrands.map((brand) => (
                  <span
                    key={brand.name}
                    className="text-xs sm:text-sm font-semibold tracking-tight transition-colors text-[#657B98] hover:text-[#172B4D]"
                  >
                    {brand.name}
                  </span>
                ))}
              </div>
            </div>

          </motion.div>

          {/* ============================================================
              RIGHT COLUMN: Glass Arch Composition with Floating Cards (Cols 8-12)
              ============================================================ */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.7, delay: shouldReduceMotion ? 0 : 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex justify-center items-center w-full min-w-0 px-3 sm:px-0"
          >
            {/* Ambient Back Glow for Arch */}
            <div 
              aria-hidden="true" 
              className="absolute inset-0 rounded-[60px] bg-gradient-to-tr from-[#69AFFF]/35 via-[#FFFFFF]/55 to-[#CDBEFF]/35 blur-2xl pointer-events-none transform -rotate-1 scale-105" 
            />

            {/* Main Arch Frame Container (Frosted White Liquid Glass Frame) */}
            <FloatingElement distance={8} duration={5} className="relative z-10">
            <div 
              className="relative z-10 w-[min(76vw,290px)] sm:w-[350px] h-[min(100vw,380px)] sm:h-[450px] rounded-t-[130px] sm:rounded-t-[150px] rounded-b-[44px] p-2 sm:p-2.5 border apple-glass-white transition-all duration-300"
            >
              {/* Inner Picture Container with Curved Top Arch */}
              <div className="w-full h-full rounded-t-[120px] sm:rounded-t-[140px] rounded-b-[38px] overflow-hidden relative bg-[#EAF5FF] border border-white/80">
                <SafeImage
                  src="/profile/lavender-portrait.webp"
                  alt={fullName}
                  fallbackType="profile"
                  className="w-full h-full object-cover object-top"
                />
                
                {/* Subtle Bottom Vignette */}
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#172B4D]/15 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
            </FloatingElement>

            {/* Floating Card 1: Experience Badge (Frosted White Liquid Glass) */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: shouldReduceMotion ? 0 : 0.35, duration: shouldReduceMotion ? 0 : 0.5 }}
              className="absolute -top-3 right-1 sm:-right-4 z-20 max-w-[46%] px-4 py-3 rounded-2xl border apple-glass-white text-[#172B4D]"
            >
              <div className="text-xl sm:text-2xl font-black leading-none mb-0.5 text-[#172B4D]">
                {yearsExp}+
              </div>
              <div className="text-[10px] sm:text-[11px] font-semibold leading-tight text-[#657B98]">
                Years of<br />Experience
              </div>
            </motion.div>

            {/* Floating Card 2: Design Impact +120% (Translucent Light Blue Liquid Glass) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: shouldReduceMotion ? 0 : 0.45, duration: shouldReduceMotion ? 0 : 0.5 }}
              className="absolute -bottom-4 right-0 sm:-right-6 z-20 max-w-[52%] px-4 py-3 rounded-2xl border apple-glass-blue text-[#172B4D] w-40 sm:w-44"
            >
              <div className="text-[10px] font-semibold uppercase tracking-wider mb-0.5 text-[#172B4D]">
                Design Impact
              </div>
              <div className="text-base sm:text-lg font-black tracking-tight mb-1 text-[#172B4D]">
                +120%
              </div>

              {/* Blue-to-Purple Mini Sparkline Wave */}
              <svg className="w-full h-5 overflow-visible" viewBox="0 0 100 20" fill="none">
                <defs>
                  <linearGradient id="hero-sparkline-grad" x1="0" y1="0" x2="100" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#2563EB" />
                    <stop offset="100%" stopColor="#7C3AED" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 16 C 20 18, 35 12, 50 14 C 65 16, 75 4, 100 2"
                  stroke="url(#hero-sparkline-grad)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>

            {/* Floating Decorative Sparkle Badge (Translucent Lavender-Purple Liquid Glass) */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: shouldReduceMotion ? 0 : 0.55, type: 'spring' }}
              className="absolute top-[48%] left-0 sm:left-[-18px] z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full border apple-glass-lavender flex items-center justify-center text-[#493A70]"
            >
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
