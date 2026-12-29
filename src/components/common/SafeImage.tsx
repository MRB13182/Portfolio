import React, { useState, useEffect } from 'react';
import { Code, ShieldCheck, Award, Layers, LucideIcon, User } from 'lucide-react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackType?: 'profile' | 'project' | 'certificate' | 'logo' | 'generic';
  fallbackText?: string;
  fallbackIcon?: LucideIcon;
  badge?: string;
  glowColor?: string;
  objectFit?: 'contain' | 'cover';
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt = 'Visual asset',
  className = '',
  fallbackType = 'generic',
  fallbackText,
  fallbackIcon: CustomIcon,
  badge,
  objectFit = 'contain',
  ...props
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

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
    setHasError(true);
    setIsLoading(false);
  };

  if (!hasError && currentSrc) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img
          src={currentSrc}
          alt={alt}
          onError={handleImageError}
          onLoad={() => setIsLoading(false)}
          referrerPolicy="no-referrer"
          className={`w-full h-full ${
            objectFit === 'cover' ? 'object-cover' : 'object-contain'
          } transition-all duration-500 ${
            isLoading ? 'scale-105 blur-sm opacity-0' : 'scale-100 blur-0 opacity-100'
          }`}
          {...props}
        />
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-[var(--surface-subtle)] animate-pulse">
            <div className="w-7 h-7 rounded-full border-2 border-[var(--border-strong)] border-t-[var(--accent-primary)] animate-spin" />
          </div>
        )}
      </div>
    );
  }

  if (fallbackType === 'profile') {
    return (
      <div
        className={`relative overflow-hidden flex flex-col items-center justify-center bg-[var(--surface-glass-tier-2)] border border-[var(--border-subtle)] text-[var(--text-primary)] ${className}`}
      >
        <div className="relative z-10 flex flex-col items-center justify-center text-center p-6">
          <div className="w-24 h-24 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center mb-4 text-[var(--accent-primary)]">
            <User className="w-10 h-10" />
          </div>
          <span className="font-bold text-base tracking-tight">{fallbackText || alt}</span>
          <span className="text-xs font-medium text-[var(--text-secondary)] mt-0.5">
            Portfolio Profile
          </span>
        </div>
      </div>
    );
  }

  if (fallbackType === 'project') {
    return (
      <div
        className={`relative overflow-hidden flex flex-col items-center justify-between p-6 bg-[var(--surface-glass-tier-2)] border border-[var(--border-subtle)] text-[var(--text-primary)] ${className}`}
      >
        <div className="w-full flex items-center justify-between">
          <span className="text-[11px] font-mono text-[var(--text-muted)]">Project</span>
          {badge && (
            <span className="lg-badge lg-badge-accent text-[10px]">{badge}</span>
          )}
        </div>
        <div className="my-auto flex flex-col items-center text-center py-4">
          <div className="w-12 h-12 rounded-2xl bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-primary)] flex items-center justify-center mb-3">
            {CustomIcon ? <CustomIcon className="w-6 h-6" /> : <Layers className="w-6 h-6" />}
          </div>
          <p className="font-semibold text-sm tracking-tight line-clamp-1">
            {fallbackText || alt}
          </p>
        </div>
        <div className="w-full flex items-center justify-end text-[11px] text-[var(--text-muted)]">
          <span>View details</span>
        </div>
      </div>
    );
  }

  if (fallbackType === 'certificate') {
    return (
      <div
        className={`relative overflow-hidden flex flex-col items-center justify-between p-6 bg-[var(--surface-glass-tier-2)] border border-[var(--border-subtle)] text-[var(--text-primary)] ${className}`}
      >
        <div className="w-full flex items-center justify-between">
          <Award className="w-5 h-5 text-[var(--accent-primary)]" />
          <ShieldCheck className="w-5 h-5 text-[var(--status-success)]" />
        </div>
        <div className="text-center my-3">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-[var(--text-muted)] mb-1">
            Certification
          </div>
          <div className="font-semibold text-sm line-clamp-2 px-2">
            {fallbackText || alt}
          </div>
        </div>
        <div className="w-full pt-3 border-t border-[var(--divider-subtle)] flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
          <span>VERIFIED</span>
          <span className="text-[var(--accent-primary)]">CREDENTIAL</span>
        </div>
      </div>
    );
  }

  if (fallbackType === 'logo') {
    return (
      <div
        className={`relative overflow-hidden flex items-center justify-center bg-[var(--accent-soft)] text-[var(--accent-primary)] ${className}`}
      >
        <span className="font-extrabold text-sm tracking-tight">MR</span>
      </div>
    );
  }

  return (
    <div
      className={`flex items-center justify-center p-4 bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-[var(--text-secondary)] ${className}`}
    >
      <Code className="w-5 h-5 mr-2 text-[var(--accent-primary)]" />
      <span className="text-xs font-medium">{fallbackText || alt}</span>
    </div>
  );
};
