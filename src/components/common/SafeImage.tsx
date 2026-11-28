import React, { useState, useEffect } from 'react';
import { Sparkles, Code, ShieldCheck, Award, Layers, LucideIcon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackType?: 'profile' | 'project' | 'certificate' | 'logo' | 'generic';
  fallbackText?: string;
  fallbackIcon?: LucideIcon;
  badge?: string;
  glowColor?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt = 'Visual asset',
  className = '',
  fallbackType = 'generic',
  fallbackText,
  fallbackIcon: CustomIcon,
  badge,
  glowColor,
  ...props
}) => {
  const { isNeon } = useTheme();
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Normalize path if given as Public/ or public/
  const normalizeSrc = (url?: string) => {
    if (!url) return '';
    let clean = url.trim();
    if (clean.startsWith('Public/')) clean = '/' + clean.slice(7);
    else if (clean.startsWith('public/')) clean = '/' + clean.slice(7);
    else if (clean.startsWith('/Public/')) clean = '/' + clean.slice(8);
    else if (clean.startsWith('/public/')) clean = '/' + clean.slice(8);
    return clean;
  };

  const [currentSrc, setCurrentSrc] = useState<string>(normalizeSrc(src));

  useEffect(() => {
    setHasError(false);
    setIsLoading(true);
    setCurrentSrc(normalizeSrc(src));
  }, [src]);

  const handleImageError = () => {
    // Certificate assets have one canonical directory and lowercase filenames.
    // Do not fall back to removed duplicate directories/case variants.
    setHasError(true);
    setIsLoading(false);
  };

  // If image loaded successfully or we are attempting to load
  if (!hasError && currentSrc) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img
          src={currentSrc}
          alt={alt}
          onError={handleImageError}
          onLoad={() => setIsLoading(false)}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-contain transition-all duration-500 ${
            isLoading ? 'scale-105 blur-sm opacity-0' : 'scale-100 blur-0 opacity-100'
          }`}
          {...props}
        />
        {isLoading && (
          <div className={`absolute inset-0 flex items-center justify-center backdrop-blur-md animate-pulse ${
            isNeon ? 'bg-white/75' : 'bg-[#EAF5FF]/80'
          }`}>
            <div className={`w-8 h-8 rounded-full border-2 animate-spin ${
              isNeon ? 'border-[#B7F32B]/40 border-t-[#10110F]' : 'border-[#82B9FF]/45 border-t-[#2563EB]'
            }`} />
          </div>
        )}
      </div>
    );
  }

  // Graceful Fallback based on type
  if (fallbackType === 'profile') {
    return (
      <div className={`relative overflow-hidden flex flex-col items-center justify-center ${className} ${
        isNeon
          ? 'bg-gradient-to-br from-white via-slate-50 to-lime-50/40 text-[#10110F] border border-[#E6E8E1] shadow-[0_4px_30px_rgba(0,0,0,0.06)]'
          : 'apple-glass-white text-[#172B4D] border border-white/80'
      }`}>
        {/* Ambient Grid overlay */}
        <div className={`absolute inset-0 opacity-[0.09] ${
          isNeon
            ? 'bg-[radial-gradient(#7BB800_1px,transparent_1px)]'
            : 'bg-[radial-gradient(#3B82F6_1px,transparent_1px)]'
        } [background-size:16px_16px]`} />
        
        {/* Silhouette / Avatar Vector */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center p-6">
          <div className={`relative w-28 h-28 rounded-full flex items-center justify-center mb-4 transition-transform duration-500 hover:scale-105 p-[2px] shadow-lg ${
            isNeon
              ? 'bg-gradient-to-tr from-[#B7F32B] to-[#7BB800] shadow-[#B7F32B]/30'
              : 'bg-gradient-to-tr from-[#3B82F6] to-[#9B7DFF] shadow-[#69AFFF]/30'
          }`}>
            <div className={`w-full h-full rounded-full flex items-center justify-center overflow-hidden ${
              isNeon ? 'bg-white' : 'bg-white/95'
            }`}>
              <span className={`text-3xl font-black tracking-tighter text-transparent bg-clip-text ${
                isNeon
                  ? 'bg-gradient-to-r from-[#10110F] to-[#4A5045]'
                  : 'bg-gradient-to-r from-[#172B4D] via-[#2563EB] to-[#493A70]'
              }`}>
                MR
              </span>
            </div>
            <div className={`absolute -bottom-1 -right-1 w-7 h-7 rounded-full border-2 flex items-center justify-center shadow-md ${
              isNeon ? 'bg-[#B7F32B] border-white text-[#10110F]' : 'bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] border-white text-white'
            }`}>
              <Sparkles className="w-3.5 h-3.5" />
            </div>
          </div>
          
          <span className="font-bold text-lg tracking-tight mb-0.5">MD. Moshiur Rahman</span>
          <span className={`text-xs font-semibold uppercase tracking-widest ${
            isNeon ? 'text-[#4A5045]' : 'text-[#2563EB]'
          }`}>
            Full Stack &amp; UI/UX
          </span>
        </div>
      </div>
    );
  }

  if (fallbackType === 'project') {
    return (
      <div className={`relative overflow-hidden flex flex-col items-center justify-between p-6 ${className} ${
        isNeon
          ? 'bg-gradient-to-br from-white via-slate-50 to-white border border-[#E6E8E1] text-[#10110F] shadow-md'
          : 'apple-glass-blue text-[#172B4D] border'
      }`}>
        <div className={`absolute -right-10 -top-10 w-36 h-36 rounded-full blur-2xl ${
          isNeon ? 'opacity-25 bg-[#B7F32B]' : 'opacity-35 bg-[#69AFFF]'
        }`} />
        <div className={`absolute -left-10 -bottom-10 w-36 h-36 rounded-full blur-2xl ${
          isNeon ? 'opacity-15 bg-[#9AE01E]' : 'opacity-30 bg-[#CDBEFF]'
        }`} />

        {/* Top Header */}
        <div className="w-full flex items-center justify-between z-10">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80 inline-block" />
          </div>
          {badge && (
            <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
              isNeon
                ? 'bg-[#B7F32B]/25 text-[#10110F] border-[#B7F32B]/50'
                : 'apple-glass-pill text-[#172B4D]'
            }`}>
              {badge}
            </span>
          )}
        </div>

        {/* Center UI Blueprint representation */}
        <div className="my-auto z-10 flex flex-col items-center text-center py-4">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-3 shadow-md border ${
            isNeon
              ? 'bg-[#F7F8F5] border-[#E6E8E1] text-[#10110F]'
              : 'apple-glass-subtle-blue text-[#2563EB]'
          }`}>
            {CustomIcon ? <CustomIcon className="w-7 h-7" /> : <Layers className="w-7 h-7" />}
          </div>
          <p className="font-bold text-sm tracking-tight line-clamp-1">{fallbackText || alt}</p>
          <p className={`text-[11px] mt-1 ${isNeon ? 'text-[#4A5045]' : 'text-[#657B98]'}`}>
            High Performance System
          </p>
        </div>

        {/* Bottom indicator */}
        <div className={`w-full z-10 flex items-center justify-between text-[11px] font-mono ${
          isNeon ? 'text-[#4A5045]' : 'text-[#657B98]'
        }`}>
          <span>&lt;Architect /&gt;</span>
          <span className="text-[10px] opacity-75">Click for details</span>
        </div>
      </div>
    );
  }

  if (fallbackType === 'certificate') {
    return (
      <div className={`relative overflow-hidden flex flex-col items-center justify-between p-6 ${className} ${
        isNeon
          ? 'bg-gradient-to-br from-white via-slate-50 to-white border border-[#E6E8E1] text-[#10110F]'
          : 'apple-glass-lavender text-[#493A70] border'
      }`}>
        <div className="w-full flex items-center justify-between">
          <Award className={`w-6 h-6 ${isNeon ? 'text-[#10110F]' : 'text-[#493A70]'}`} />
          <ShieldCheck className={`w-5 h-5 ${isNeon ? 'text-[#7BB800]' : 'text-[#2563EB]'}`} />
        </div>
        
        <div className="text-center my-3">
          <div className={`text-xs uppercase tracking-widest font-mono mb-1 ${
            isNeon ? 'text-[#4A5045]' : 'text-[#493A70]'
          }`}>
            Official Certification
          </div>
          <div className="font-bold text-sm line-clamp-2 px-2">
            {fallbackText || alt}
          </div>
        </div>

        <div className={`w-full pt-3 border-t flex items-center justify-between text-[10px] font-mono ${
          isNeon
            ? 'border-[#E6E8E1] text-[#4A5045]'
            : 'border-[#B49BFF]/35 text-[#657B98]'
        }`}>
          <span>VERIFIED ID</span>
          <span className={isNeon ? 'text-[#10110F] font-semibold' : 'text-[#2563EB] font-semibold'}>AUTHENTIC</span>
        </div>
      </div>
    );
  }

  if (fallbackType === 'logo') {
    return (
      <div className={`relative overflow-hidden flex items-center justify-center ${className} ${
        isNeon ? 'bg-white text-[#10110F]' : 'apple-glass-subtle-blue text-[#172B4D]'
      }`}>
        <span className="font-black text-sm tracking-tighter">MR</span>
      </div>
    );
  }

  // Generic fallback
  return (
    <div className={`flex items-center justify-center p-4 ${className} ${
      isNeon
        ? 'bg-white border border-[#E6E8E1] text-[#10110F]'
        : 'apple-glass-subtle text-[#172B4D] border'
    }`}>
      <Code className="w-6 h-6 mr-2 opacity-70 text-[#2563EB]" />
      <span className="text-xs font-medium">{fallbackText || alt}</span>
    </div>
  );
};
