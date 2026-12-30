import React from 'react';
import { LucideIcon, Loader2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

/* ==========================================================================
   Glass Surface Primitives (Tier 1, Tier 2, Tier 3)
   ========================================================================== */

interface GlassSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  tier?: 1 | 2 | 3;
  interactive?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddingMap = {
  none: '',
  sm: 'p-3.5',
  md: 'p-4 sm:p-5',
  lg: 'p-5 sm:p-6',
};

export const GlassCard: React.FC<GlassSurfaceProps> = ({
  tier = 2,
  interactive = false,
  padding = 'md',
  className = '',
  children,
  ...props
}) => {
  const tierClass =
    tier === 1 ? 'lg-glass-tier-1' : tier === 3 ? 'lg-glass-tier-3' : 'lg-glass-tier-2';
  return (
    <div
      className={`${tierClass} ${paddingMap[padding]} rounded-[var(--radius-lg)] ${
        interactive ? 'lg-interactive-card' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export const GlassPanel: React.FC<GlassSurfaceProps> = ({
  tier = 1,
  padding = 'lg',
  className = '',
  children,
  ...props
}) => {
  const tierClass =
    tier === 2 ? 'lg-glass-tier-2' : tier === 3 ? 'lg-glass-tier-3' : 'lg-glass-tier-1';
  return (
    <div
      className={`${tierClass} ${paddingMap[padding]} rounded-[var(--radius-2xl)] ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

/* ==========================================================================
   Buttons
   ========================================================================== */

interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const btnSizeMap = {
  sm: '!min-h-[2.125rem] !px-3.5 !py-1.5 !text-[12.5px]',
  md: '',
  lg: '!min-h-[2.875rem] !px-6 !py-2.5 !text-[14.5px]',
};

export const GlassButton: React.FC<GlassButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  children,
  ...props
}) => {
  const variantClass =
    variant === 'secondary'
      ? 'lg-btn-secondary'
      : variant === 'ghost'
        ? 'lg-btn-ghost'
        : variant === 'danger'
          ? 'lg-btn-danger'
          : 'lg-btn-primary';

  return (
    <button
      className={`${variantClass} ${btnSizeMap[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  );
};

interface GlassIconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  size?: 'sm' | 'md' | 'lg';
}

const iconBtnSize = {
  sm: 'w-9 h-9',
  md: 'w-10 h-10',
  lg: 'w-11 h-11',
};

export const GlassIconButton: React.FC<GlassIconButtonProps> = ({
  label,
  size = 'md',
  className = '',
  children,
  ...props
}) => (
  <button
    type="button"
    aria-label={label}
    title={label}
    className={`lg-glass-tier-3 inline-flex items-center justify-center rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors cursor-pointer ${iconBtnSize[size]} ${className}`}
    {...props}
  >
    {children}
  </button>
);

/* ==========================================================================
   Form Controls
   ========================================================================== */

interface GlassInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const GlassInput: React.FC<GlassInputProps> = ({
  label,
  error,
  hint,
  className = '',
  id,
  ...props
}) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold text-[var(--text-secondary)]"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`lg-input ${error ? '!border-[var(--status-error)]' : ''} ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-[var(--status-error)]">{error}</p>}
      {hint && !error && <p className="text-xs text-[var(--text-muted)]">{hint}</p>}
    </div>
  );
};

interface GlassTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const GlassTextarea: React.FC<GlassTextareaProps> = ({
  label,
  error,
  className = '',
  id,
  ...props
}) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold text-[var(--text-secondary)]"
        >
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        className={`lg-input resize-y ${error ? '!border-[var(--status-error)]' : ''} ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-[var(--status-error)]">{error}</p>}
    </div>
  );
};

interface GlassSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
}

export const GlassSelect: React.FC<GlassSelectProps> = ({
  label,
  className = '',
  id,
  children,
  ...props
}) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold text-[var(--text-secondary)]"
        >
          {label}
        </label>
      )}
      <select id={inputId} className={`lg-input ${className}`} {...props}>
        {children}
      </select>
    </div>
  );
};

/* ==========================================================================
   Badges & Segmented Tabs
   ========================================================================== */

interface GlassBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: 'default' | 'accent' | 'success' | 'warning' | 'error';
}

export const GlassBadge: React.FC<GlassBadgeProps> = ({
  tone = 'default',
  className = '',
  children,
  ...props
}) => {
  const toneStyles: Record<string, string> = {
    default: 'bg-[var(--surface-subtle)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
    accent: 'bg-[var(--accent-soft)] text-[var(--accent-primary)] border-[var(--accent-border)]',
    success:
      'bg-[var(--status-success-bg)] text-[var(--status-success)] border-[var(--status-success-border)]',
    warning:
      'bg-[var(--status-warning-bg)] text-[var(--status-warning)] border-[var(--status-warning-border)]',
    error:
      'bg-[var(--status-error-bg)] text-[var(--status-error)] border-[var(--status-error-border)]',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${toneStyles[tone]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};

interface GlassTabsProps<T extends string> {
  items: { value: T; label: string; count?: number }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

export function GlassTabs<T extends string>({
  items,
  value,
  onChange,
  className = '',
}: GlassTabsProps<T>) {
  return (
    <div
      role="tablist"
      className={`lg-glass-tier-3 inline-flex items-center gap-1 p-1 rounded-full overflow-x-auto max-w-full scrollbar-none ${className}`}
    >
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.value)}
            className={`relative px-3 py-1.5 rounded-full text-[12px] sm:text-[12.5px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer min-h-[2rem] ${
              active
                ? 'bg-[var(--accent-primary)] text-[var(--text-inverse)] shadow-sm'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)]'
            }`}
          >
            {item.label}
            {typeof item.count === 'number' && (
              <span
                className={`ml-1.5 lg-tabular ${
                  active ? 'opacity-85' : 'text-[var(--text-muted)]'
                }`}
              >
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ==========================================================================
   Headings, Stats, Empty & Loading States
   ========================================================================== */

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  action?: React.ReactNode;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
  className = '',
}) => (
  <div
    className={`flex flex-col ${
      align === 'center'
        ? 'items-center text-center'
        : 'sm:flex-row sm:items-end sm:justify-between gap-4'
    } ${className}`}
  >
    <div className={align === 'center' ? 'max-w-2xl' : 'max-w-2xl'}>
      {eyebrow && <p className="lg-eyebrow mb-2.5">{eyebrow}</p>}
      <h2 className="lg-h2">{title}</h2>
      {description && (
        <p className="mt-2.5 text-[14px] sm:text-[15px] text-[var(--text-secondary)] leading-[1.68]">
          {description}
        </p>
      )}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);

interface StatCardProps {
  value: string | number;
  label: string;
  description?: string;
  icon?: LucideIcon;
}

export const StatCard: React.FC<StatCardProps> = ({ value, label, description, icon: Icon }) => (
  <GlassCard tier={2} interactive padding="md" className="flex flex-col h-full">
    {Icon && (
      <div className="w-9 h-9 rounded-[12px] bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center mb-3">
        <Icon className="w-[18px] h-[18px]" strokeWidth={1.9} />
      </div>
    )}
    <div
      className="text-[20px] sm:text-[22px] font-semibold tracking-tight text-[var(--text-primary)] lg-tabular leading-tight"
      style={{ fontFamily: 'var(--font-display)' }}
    >
      {value}
    </div>
    <div className="mt-1 text-[12.5px] font-medium text-[var(--text-primary)]">{label}</div>
    {description && (
      <p className="mt-0.5 text-[11.5px] text-[var(--text-muted)] leading-[1.5]">{description}</p>
    )}
  </GlassCard>
);

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon,
  title,
  description,
  action,
}) => (
  <GlassCard tier={2} padding="lg" className="text-center flex flex-col items-center py-12">
    <div className="w-12 h-12 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-[var(--text-muted)] flex items-center justify-center mb-4">
      <Icon className="w-5 h-5" />
    </div>
    <h3 className="text-base font-semibold text-[var(--text-primary)]">{title}</h3>
    {description && (
      <p className="mt-1.5 text-sm text-[var(--text-secondary)] max-w-sm">{description}</p>
    )}
    {action && <div className="mt-5">{action}</div>}
  </GlassCard>
);

export const LoadingState: React.FC<{ label?: string }> = ({ label = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center py-16 gap-3 text-[var(--text-secondary)]">
    <Loader2 className="w-6 h-6 animate-spin text-[var(--accent-primary)]" />
    <span className="text-sm font-medium">{label}</span>
  </div>
);

/* ==========================================================================
   Glass Modal Primitive
   ========================================================================== */

interface GlassModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '4xl';
  children: React.ReactNode;
}

const modalWidthMap = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  '2xl': 'max-w-2xl',
  '4xl': 'max-w-4xl',
};

export const GlassModal: React.FC<GlassModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  maxWidth = '2xl',
  children,
}) => {
  React.useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[var(--surface-backdrop)] backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={`relative z-10 w-full ${modalWidthMap[maxWidth]} max-h-[90vh] flex flex-col lg-glass-tier-1 rounded-[var(--radius-2xl)] overflow-hidden`}
          >
            {(title || subtitle) && (
              <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[var(--divider-subtle)]">
                <div>
                  {title && <h3 className="text-lg font-bold text-[var(--text-primary)]">{title}</h3>}
                  {subtitle && (
                    <p className="mt-0.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                      {subtitle}
                    </p>
                  )}
                </div>
                <GlassIconButton label="Close dialog" size="sm" onClick={onClose}>
                  <X className="w-4 h-4" />
                </GlassIconButton>
              </div>
            )}
            <div className="flex-1 overflow-y-auto">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
