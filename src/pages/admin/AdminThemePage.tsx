import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { usePortfolioData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { GlassPanel, GlassCard, GlassButton, GlassBadge } from '../../components/ui';
import { Sun, Moon, Save, Check, Zap } from 'lucide-react';

export const AdminThemePage: React.FC = () => {
  const { theme, setTheme, isLowPowerMode, setLowPowerMode } = useTheme();
  const { updateSettings } = usePortfolioData();
  const { showToast } = useToast();
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await updateSettings({
        active_theme: theme,
        glass_blur: isLowPowerMode ? 'subtle' : 'balanced',
      });
      showToast('Appearance settings saved', { type: 'success' });
    } catch (err: any) {
      showToast('Could not save settings', { type: 'error', message: err.message });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <GlassPanel tier={1} className="space-y-2">
        <GlassBadge tone="accent">Appearance</GlassBadge>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Light &amp; Dark Theme</h1>
        <p className="text-sm text-[var(--text-secondary)] max-w-xl">
          This portfolio uses a unified Liquid Glass design system with exactly two appearance
          modes: Light and Dark.
        </p>
      </GlassPanel>

      {/* Theme Mode Selection */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {(['light', 'dark'] as const).map((mode) => {
          const active = theme === mode;
          const Icon = mode === 'light' ? Sun : Moon;
          return (
            <button
              key={mode}
              type="button"
              onClick={() => setTheme(mode)}
              className={`text-left p-5 rounded-[var(--radius-xl)] border-2 transition-all cursor-pointer space-y-4 ${
                active
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)]'
                  : 'lg-glass-tier-2 border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-primary)]">
                  <Icon className="w-5 h-5" />
                </div>
                {active && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[var(--accent-primary)] text-[var(--text-inverse)]">
                    <Check className="w-3 h-3" /> Active
                  </span>
                )}
              </div>

              <div>
                <h2 className="text-base font-bold text-[var(--text-primary)] capitalize">
                  {mode} Mode
                </h2>
                <p className="text-xs text-[var(--text-secondary)] mt-1">
                  {mode === 'light'
                    ? 'Bright frosted glass surfaces with crisp slate-navy typography.'
                    : 'Deep midnight glass surfaces with calm indigo highlights.'}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Reduced Blur / Low-Power Toggle */}
      <GlassCard tier={2} className="flex items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center shrink-0">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[var(--text-primary)]">
              Reduced-Blur Performance Mode
            </h3>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">
              Simplifies glass backdrop-filter blur to preserve battery and smooth 60fps scrolling
              on low-power devices.
            </p>
          </div>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={isLowPowerMode}
          onClick={() => setLowPowerMode(!isLowPowerMode)}
          className={`relative w-12 h-7 rounded-full transition-colors shrink-0 cursor-pointer ${
            isLowPowerMode ? 'bg-[var(--accent-primary)]' : 'bg-[var(--border-strong)]'
          }`}
        >
          <span
            className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
              isLowPowerMode ? 'left-6' : 'left-1'
            }`}
          />
        </button>
      </GlassCard>

      <div className="flex justify-end pt-2">
        <GlassButton
          onClick={handleSave}
          loading={isSaving}
          leftIcon={<Save className="w-4 h-4" />}
        >
          Save Preference
        </GlassButton>
      </div>
    </div>
  );
};
