import React from 'react';
import { useTheme } from '../../context/ThemeContext';

export const LuxuryBackground: React.FC = () => {
  const { isDark, portfolioTheme } = useTheme();
  const isNeon = portfolioTheme === 'neon';

  if (isNeon) {
    return (
      <div 
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none transition-colors duration-500"
      >
        {/* Theme 2 Base Canvas (Off-white #F7F8F5) */}
        <div className="absolute inset-0 bg-[#F7F8F5] transition-colors duration-500" />

        {/* Ambient Neon-Lime Gradient Glows (Matching Second Reference Image) */}
        <div 
          className="absolute -top-32 right-[-5%] w-[680px] h-[680px] rounded-full bg-[radial-gradient(circle_at_45%_45%,rgba(183,243,43,0.30)_0%,rgba(196,255,50,0.18)_40%,rgba(236,249,211,0.25)_65%,transparent_80%)] blur-[90px] pointer-events-none transform-gpu"
          style={{ transform: 'translate3d(0,0,0)' }}
        />

        {/* Mid-right subtle lime ambient */}
        <div 
          className="absolute top-[45%] right-[-10%] w-[540px] h-[540px] rounded-full bg-[radial-gradient(circle,rgba(183,243,43,0.18)_0%,rgba(196,255,50,0.08)_50%,transparent_75%)] blur-[80px] pointer-events-none transform-gpu"
          style={{ transform: 'translate3d(0,0,0)' }}
        />

        {/* Bottom subtle lime aura */}
        <div 
          className="absolute -bottom-24 left-[15%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(183,243,43,0.15)_0%,rgba(236,249,211,0.20)_50%,transparent_80%)] blur-[95px] pointer-events-none transform-gpu"
          style={{ transform: 'translate3d(0,0,0)' }}
        />

        {/* Crisp minimal tech grain / grid */}
        <div 
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: 'radial-gradient(#10110F 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
      </div>
    );
  }

  // Theme 1: Airy Light Sky-Blue, Frosted White & Subtle Lavender Liquid Glass Background
  return (
    <div 
      aria-hidden="true"
      className="luxury-background fixed inset-0 pointer-events-none z-0 overflow-hidden select-none transition-colors duration-500"
    >
      {/* Soft Sky-Blue Base Gradient (#EAF5FF -> #DCEEFF -> #F0ECFF) */}
      <div 
        className="absolute inset-0 transition-colors duration-500"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 16% 12%, rgba(255, 255, 255, 0.85) 0%, transparent 60%), radial-gradient(ellipse 75% 58% at 84% 16%, rgba(105, 175, 255, 0.26) 0%, transparent 62%), radial-gradient(ellipse 70% 56% at 22% 84%, rgba(205, 190, 255, 0.28) 0%, transparent 64%), radial-gradient(ellipse 75% 55% at 86% 86%, rgba(155, 125, 255, 0.16) 0%, transparent 62%), linear-gradient(155deg, #EAF5FF 0%, #DCEEFF 46%, #E7F1FF 76%, #F0ECFF 100%)',
        }}
      />

      {/* Top Right Soft Sky-Blue & White Radial Highlight */}
      <div 
        className="absolute -top-36 right-[-6%] w-[680px] h-[680px] rounded-full bg-[radial-gradient(circle_at_45%_45%,rgba(255,255,255,0.88)_0%,rgba(220,238,255,0.68)_42%,rgba(105,175,255,0.22)_72%,transparent_88%)] blur-[85px] pointer-events-none transform-gpu"
        style={{ transform: 'translate3d(0,0,0)' }}
      />

      {/* Top Left Pure White & Ice-Blue Ambient Lighting */}
      <div 
        className="absolute -top-24 -left-24 w-[580px] h-[580px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.80)_0%,rgba(166,212,255,0.28)_52%,transparent_78%)] blur-[90px] pointer-events-none transform-gpu"
        style={{ transform: 'translate3d(0,0,0)' }}
      />

      {/* Mid-Left Gentle Lavender Light Reflection */}
      <div 
        className="absolute top-[42%] -left-28 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(205,190,255,0.34)_0%,rgba(155,125,255,0.14)_50%,transparent_80%)] blur-[95px] pointer-events-none transform-gpu"
        style={{ transform: 'translate3d(0,0,0)' }}
      />

      {/* Bottom Right Light Blue & Soft Lavender Aura */}
      <div 
        className="absolute bottom-[-12%] -right-24 w-[660px] h-[660px] rounded-full bg-[radial-gradient(circle,rgba(105,175,255,0.24)_0%,rgba(205,190,255,0.24)_48%,transparent_80%)] blur-[100px] pointer-events-none transform-gpu"
        style={{ transform: 'translate3d(0,0,0)' }}
      />

      {/* Subtle Apple Liquid Glass Specular Orbs (Crystal White, Sky Blue & Lavender Reflection) */}
      <div 
        className="hidden lg:block absolute top-[46%] -right-14 w-44 h-44 rounded-full opacity-75 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 32% 30%, rgba(255,255,255,0.92), rgba(220,238,255,0.62) 48%, rgba(105,175,255,0.30) 80%, transparent 100%)',
          boxShadow: 'inset 0 1.5px 14px rgba(255,255,255,0.95), inset -10px -10px 24px rgba(105,175,255,0.28), 0 22px 44px -14px rgba(23,43,77,0.12)',
          backdropFilter: 'blur(12px)',
        }}
      />

      <div 
        className="hidden lg:block absolute bottom-[12%] right-10 w-28 h-28 rounded-full opacity-70 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.90), rgba(240,236,255,0.64) 50%, rgba(155,125,255,0.28) 84%)',
          boxShadow: 'inset 0 1px 10px rgba(255,255,255,0.92), inset -6px -6px 16px rgba(155,125,255,0.24), 0 14px 28px -8px rgba(73,58,112,0.12)',
        }}
      />

      {/* Delicate Atmospheric Dot Texture */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(#172B4D 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
      />
    </div>
  );
};
