import React, { useState, useEffect } from 'react';
import { PremiumResumeA4, ResumeCustomizationOptions } from '../components/resume/PremiumResumeA4';
import { exportResumeToPdf, exportResumeToPng, printResumeDocument } from '../utils/resumeExport';
import { useTheme } from '../context/ThemeContext';
import { GlassPanel, GlassBadge, GlassButton } from '../components/ui';
import {
  Download,
  Printer,
  Image as ImageIcon,
  Sliders,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Sun,
  Moon,
  FileText,
  Check,
  ExternalLink,
  Loader2,
} from 'lucide-react';

export const ResumePage: React.FC = () => {
  const { isDark } = useTheme();
  const [resumeTheme, setResumeTheme] = useState<'light' | 'dark'>(isDark ? 'dark' : 'light');
  const [zoomLevel, setZoomLevel] = useState(0.82);
  const [isExporting, setIsExporting] = useState(false);
  const [exportStage, setExportStage] = useState('');
  const [showDrawer, setShowDrawer] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  const [customOptions, setCustomOptions] = useState<ResumeCustomizationOptions>({
    showSkills: true,
    showProjects: true,
    showCertificates: false,
    showEducation: true,
    showExperience: true,
    showPortfolioMockup: true,
    showQrCode: true,
    selectedProjectsCount: 2,
    selectedCertsCount: 2,
  });

  const handleResetZoom = () => {
    if (window.innerWidth < 640) setZoomLevel(0.42);
    else if (window.innerWidth < 1024) setZoomLevel(0.62);
    else setZoomLevel(0.82);
  };

  useEffect(() => {
    handleResetZoom();
  }, []);

  const handleDownloadPdf = async () => {
    try {
      setIsExporting(true);
      setExportStage('Preparing A4 PDF...');
      await exportResumeToPdf(
        'resume-a4-canvas',
        `MD_Moshiur_Rahman_Resume_${resumeTheme === 'light' ? 'Light' : 'Dark'}.pdf`,
        (stage) => setExportStage(stage)
      );
    } catch (err) {
      console.error('PDF export failed:', err);
    } finally {
      setIsExporting(false);
      setExportStage('');
    }
  };

  const handleDownloadPng = async () => {
    try {
      setIsExporting(true);
      setExportStage('Rendering PNG...');
      await exportResumeToPng(
        'resume-a4-canvas',
        `MD_Moshiur_Rahman_Resume_${resumeTheme === 'light' ? 'Light' : 'Dark'}.png`,
        (stage) => setExportStage(stage)
      );
    } catch (err) {
      console.error('PNG export failed:', err);
    } finally {
      setIsExporting(false);
      setExportStage('');
    }
  };

  const handleShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2500);
    } catch {}
  };

  return (
    <div className="lg-container py-8 sm:py-12 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <GlassBadge tone="accent">
            <FileText className="w-3.5 h-3.5" /> Interactive A4 CV Builder
          </GlassBadge>
          <h1 className="lg-h1">Curriculum Vitae</h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
            Customize visible sections, switch between Light Paper and Dark editions, and export as A4 PDF, PNG, or print directly.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <GlassButton
            variant="secondary"
            size="sm"
            onClick={handleShareLink}
            leftIcon={copySuccess ? <Check className="w-3.5 h-3.5" /> : <ExternalLink className="w-3.5 h-3.5" />}
          >
            {copySuccess ? 'Copied' : 'Share'}
          </GlassButton>
          <GlassButton
            variant={showDrawer ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setShowDrawer((s) => !s)}
            leftIcon={<Sliders className="w-3.5 h-3.5" />}
          >
            Customize
          </GlassButton>
        </div>
      </div>

      {/* Toolbar */}
      <GlassPanel tier={1} padding="sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Paper Theme */}
          <div className="flex items-center gap-1 p-1 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => setResumeTheme('light')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                resumeTheme === 'light'
                  ? 'bg-[var(--accent-primary)] text-[var(--text-inverse)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Sun className="w-3.5 h-3.5" /> Light Paper
            </button>
            <button
              type="button"
              onClick={() => setResumeTheme('dark')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                resumeTheme === 'dark'
                  ? 'bg-[var(--accent-primary)] text-[var(--text-inverse)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Moon className="w-3.5 h-3.5" /> Dark Edition
            </button>
          </div>

          {/* Zoom */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.max(0.4, Number((z - 0.1).toFixed(2))))}
              className="w-8 h-8 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
              aria-label="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs font-mono font-semibold text-[var(--text-primary)] min-w-[46px] text-center lg-tabular">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.min(1.25, Number((z + 0.1).toFixed(2))))}
              className="w-8 h-8 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
              aria-label="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleResetZoom}
              className="px-2.5 h-8 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-[var(--text-primary)] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
            >
              <Maximize2 className="w-3 h-3" /> Fit
            </button>
          </div>

          {/* Export */}
          <div className="flex items-center gap-2 flex-wrap">
            <GlassButton
              size="sm"
              loading={isExporting}
              onClick={handleDownloadPdf}
              leftIcon={!isExporting ? <Download className="w-3.5 h-3.5" /> : undefined}
            >
              PDF
            </GlassButton>
            <GlassButton
              variant="secondary"
              size="sm"
              disabled={isExporting}
              onClick={handleDownloadPng}
              leftIcon={<ImageIcon className="w-3.5 h-3.5" />}
            >
              PNG
            </GlassButton>
            <GlassButton
              variant="secondary"
              size="sm"
              onClick={() => printResumeDocument('resume-a4-canvas')}
              leftIcon={<Printer className="w-3.5 h-3.5" />}
            >
              Print
            </GlassButton>
          </div>
        </div>

        {isExporting && exportStage && (
          <div className="mt-3 pt-3 border-t border-[var(--divider-subtle)] flex items-center gap-2 text-xs text-[var(--accent-primary)]">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            <span>{exportStage}</span>
          </div>
        )}
      </GlassPanel>

      {/* Customization Drawer */}
      {showDrawer && (
        <GlassPanel tier={2} padding="md">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { key: 'showSkills', label: 'Skills Matrix' },
              { key: 'showProjects', label: 'Featured Projects' },
              { key: 'showEducation', label: 'Education' },
              { key: 'showExperience', label: 'Experience' },
              { key: 'showPortfolioMockup', label: 'Portfolio Preview' },
              { key: 'showQrCode', label: 'QR Code' },
            ].map((item) => (
              <label
                key={item.key}
                className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] cursor-pointer text-xs font-semibold text-[var(--text-primary)]"
              >
                <span>{item.label}</span>
                <input
                  type="checkbox"
                  checked={Boolean((customOptions as any)[item.key])}
                  onChange={(e) =>
                    setCustomOptions({ ...customOptions, [item.key]: e.target.checked })
                  }
                  className="accent-[var(--accent-primary)] w-4 h-4"
                />
              </label>
            ))}

            <label className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)]">
              <span>Projects</span>
              <select
                value={customOptions.selectedProjectsCount}
                onChange={(e) =>
                  setCustomOptions({
                    ...customOptions,
                    selectedProjectsCount: Number(e.target.value),
                  })
                }
                className="bg-[var(--surface-elevated)] border border-[var(--border-subtle)] rounded-md px-1.5 py-0.5 text-xs text-[var(--text-primary)]"
              >
                <option value={1}>1</option>
                <option value={2}>2</option>
                <option value={3}>3</option>
              </select>
            </label>
          </div>
        </GlassPanel>
      )}

      {/* A4 Canvas */}
      <GlassPanel
        tier={2}
        padding="lg"
        className="overflow-x-auto flex flex-col items-center bg-[var(--bg-secondary)]"
      >
        <div className="mb-4 text-[11px] font-mono text-[var(--text-muted)]">
          A4 Document &bull; 210 &times; 297 mm &bull; 794 &times; 1123 px
        </div>

        <div
          style={{
            width: `${794 * zoomLevel}px`,
            height: `${1123 * zoomLevel}px`,
            transition: 'width 0.2s ease-out, height 0.2s ease-out',
          }}
          className="relative shrink-0 shadow-2xl"
        >
          <div
            style={{
              transform: `scale(${zoomLevel})`,
              transformOrigin: 'top left',
              width: '794px',
              height: '1123px',
            }}
            className="absolute top-0 left-0"
          >
            <PremiumResumeA4
              theme={resumeTheme}
              containerId="resume-a4-canvas"
              customOptions={customOptions}
            />
          </div>
        </div>
      </GlassPanel>
    </div>
  );
};
