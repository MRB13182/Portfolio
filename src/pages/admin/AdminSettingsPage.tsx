import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { usePortfolioData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { settingsService } from '../../services/settingsService';
import { activityLogService } from '../../services/activityLogService';
import { SiteSettingsRow } from '../../types/database';
import { GlassCard, GlassBadge, GlassButton, GlassInput, GlassTextarea } from '../../components/ui';
import {
  Database,
  Copy,
  Check,
  CheckCircle2,
  ExternalLink,
  ShieldAlert,
  Save,
  Code,
  Download,
  Upload,
  Palette,
  Globe,
  Share2,
  ArrowRight,
} from 'lucide-react';
import { isSupabaseConfigured, supabaseUrl, SUPABASE_PROJECT_ID } from '../../lib/supabase';

export const AdminSettingsPage: React.FC = () => {
  const { settings, projects, skills, profile, experience, education, certificates, socials, refreshData } = usePortfolioData();
  const { showToast } = useToast();

  const [formData, setFormData] = useState<Partial<SiteSettingsRow>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [copiedSchema, setCopiedSchema] = useState(false);

  useEffect(() => {
    if (settings) {
      setFormData(settings);
    } else {
      setFormData({
        site_title: 'MD. Moshiur Rahman | Portfolio',
        site_name: 'MD. Moshiur Rahman',
        website_logo: '/logo.svg',
        dark_logo: '/logo-dark.svg',
        light_logo: '/logo-light.svg',
        favicon_url: '/favicon.ico',
        hero_banner: '/hero-banner.webp',
        meta_title: 'MD. Moshiur Rahman | Full-Stack Developer',
        meta_description: 'Portfolio of MD. Moshiur Rahman featuring software engineering projects, technical skills, credentials, and experience.',
        seo_keywords: ['Full Stack Developer', 'React', 'TypeScript', 'Cloud Architecture', 'PostgreSQL', 'Moshiur Rahman'],
        opengraph_image: '/og-image.png',
        contact_email: 'borshonsweb@gmail.com',
        active_theme: 'light',
        show_stats: true,
        maintenance_mode: false,
      });
    }
  }, [settings]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await settingsService.update('default', formData);
      await activityLogService.log('Settings Saved', 'Site Settings', 'Updated global site settings and branding');
      await refreshData();
      showToast('Settings saved successfully!', { type: 'success' });
    } catch (err: any) {
      showToast('Failed to save settings', { type: 'error', message: err.message });
    } finally {
      setIsSaving(false);
    }
  };

  const handleExportBackup = () => {
    const backupData = {
      exportDate: new Date().toISOString(),
      version: '2.0',
      profile,
      projects,
      skills,
      experience,
      education,
      certificates,
      socials,
      settings: formData,
    };

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(backupData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Backup JSON exported successfully!', { type: 'success' });
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed.settings) {
          setFormData(parsed.settings);
          await settingsService.update('default', parsed.settings);
        }
        await activityLogService.log('Backup Restored', 'Site Settings', `Imported backup dated: ${parsed.exportDate || 'unknown'}`);
        await refreshData();
        showToast('Portfolio configuration restored!', { type: 'success' });
      } catch {
        showToast('Invalid backup file format', { type: 'error' });
      }
    };
    reader.readAsText(file);
  };

  const copySqlSchema = () => {
    const sqlContent = `-- Run this in Supabase SQL Editor (Project ID: ${SUPABASE_PROJECT_ID})
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  first_name TEXT,
  last_name TEXT,
  titles TEXT[] DEFAULT '{}',
  bio TEXT,
  extended_bio TEXT,
  location TEXT,
  email TEXT,
  phone TEXT,
  whatsapp_number TEXT,
  telegram_username TEXT,
  availability_status TEXT DEFAULT 'Open for Opportunities',
  resume_url TEXT,
  years_of_experience NUMERIC DEFAULT 4.5,
  profile_image TEXT,
  logo_light TEXT,
  logo_dark TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  tagline TEXT,
  description TEXT,
  image TEXT,
  logo TEXT,
  gallery_images TEXT[] DEFAULT '{}',
  fallback_gradient TEXT,
  tech_stack TEXT[] DEFAULT '{}',
  features TEXT[] DEFAULT '{}',
  architecture TEXT[] DEFAULT '{}',
  live_url TEXT,
  github_url TEXT,
  status TEXT DEFAULT 'Live & Operational',
  featured BOOLEAN DEFAULT false,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.skills (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  level INT NOT NULL,
  logo TEXT,
  icon_name TEXT,
  accent_color TEXT DEFAULT '#5B6AD6',
  experience TEXT DEFAULT '4+ Years',
  experience_duration TEXT DEFAULT '4+ Years',
  proficiency_highlights TEXT[] DEFAULT '{}',
  related_projects TEXT[] DEFAULT '{}',
  description TEXT,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.experience (
  id TEXT PRIMARY KEY,
  role TEXT NOT NULL,
  company TEXT NOT NULL,
  company_url TEXT,
  logo TEXT,
  location TEXT,
  period TEXT,
  start_date TEXT,
  end_date TEXT,
  is_current BOOLEAN DEFAULT false,
  type TEXT,
  description TEXT,
  responsibilities TEXT[] DEFAULT '{}',
  technologies TEXT[] DEFAULT '{}',
  achievements TEXT[] DEFAULT '{}',
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.education (
  id TEXT PRIMARY KEY,
  degree TEXT NOT NULL,
  field_of_study TEXT,
  institution TEXT NOT NULL,
  location TEXT,
  period TEXT,
  start_year TEXT,
  end_year TEXT,
  grade TEXT,
  description TEXT,
  coursework TEXT[] DEFAULT '{}',
  achievements TEXT[] DEFAULT '{}',
  logo TEXT,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.certificates (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  issuer TEXT NOT NULL,
  issuer_logo TEXT,
  theme TEXT,
  category TEXT,
  accent TEXT,
  image TEXT,
  issue_date TEXT,
  expiry_date TEXT,
  credential_id TEXT,
  credential_url TEXT,
  description TEXT,
  verified BOOLEAN DEFAULT true,
  skills TEXT[] DEFAULT '{}',
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.social_links (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  url TEXT NOT NULL,
  icon TEXT,
  color TEXT,
  action_type TEXT DEFAULT 'link',
  enabled BOOLEAN DEFAULT true,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'unread',
  reply_text TEXT,
  replied_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.site_settings (
  id TEXT PRIMARY KEY,
  site_title TEXT,
  site_name TEXT,
  website_logo TEXT,
  dark_logo TEXT,
  light_logo TEXT,
  favicon_url TEXT,
  hero_banner TEXT,
  meta_title TEXT,
  meta_description TEXT,
  seo_keywords TEXT[] DEFAULT '{}',
  opengraph_image TEXT,
  contact_email TEXT,
  active_theme TEXT DEFAULT 'light',
  show_stats BOOLEAN DEFAULT true,
  maintenance_mode BOOLEAN DEFAULT false,
  theme_colors JSONB,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.footer_content (
  id TEXT PRIMARY KEY DEFAULT 'default',
  brand_name TEXT DEFAULT 'MD. MOSHIUR RAHMAN',
  tagline TEXT,
  copyright_text TEXT DEFAULT 'All Rights Reserved.',
  status_badge_text TEXT DEFAULT 'Available for Opportunities',
  status_badge_subtext TEXT DEFAULT 'Worldwide Remote & Hybrid',
  quick_links JSONB DEFAULT '[]',
  legal_links JSONB DEFAULT '[]',
  show_system_metrics BOOLEAN DEFAULT true,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);`;

    navigator.clipboard.writeText(sqlContent);
    setCopiedSchema(true);
    showToast('SQL schema copied to clipboard!', { type: 'success' });
    setTimeout(() => setCopiedSchema(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-6xl pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <GlassBadge variant="accent">Global System &amp; Brand</GlassBadge>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Site Settings &amp; Branding
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Manage logos, favicons, SEO metadata, OpenGraph cards, database connection, and JSON backups.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <GlassButton variant="secondary" size="sm" onClick={handleExportBackup}>
            <Download className="w-4 h-4" />
            <span>Export Backup</span>
          </GlassButton>
          <label className="lg-btn-secondary text-xs py-2 px-3.5 cursor-pointer inline-flex items-center gap-2">
            <Upload className="w-4 h-4" />
            <span>Restore Backup</span>
            <input type="file" accept=".json" onChange={handleImportBackup} className="hidden" />
          </label>
        </div>
      </div>

      {/* Supabase Connection Status */}
      <GlassCard className="p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-primary)]">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-semibold text-sm text-[var(--text-primary)]">
                Supabase Cloud Database Infrastructure
              </h2>
              <p className="text-xs text-[var(--text-muted)]">Connected to dedicated PostgreSQL project</p>
            </div>
          </div>

          <a
            href={`https://supabase.com/dashboard/project/${SUPABASE_PROJECT_ID}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-[var(--accent-primary)] hover:underline inline-flex items-center gap-1"
          >
            <span>Supabase Console</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-glass-tier-1)]">
            <span className="block text-[11px] text-[var(--text-muted)] font-medium">Project ID</span>
            <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">{SUPABASE_PROJECT_ID}</span>
          </div>
          <div className="p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-glass-tier-1)]">
            <span className="block text-[11px] text-[var(--text-muted)] font-medium">Project URL</span>
            <span className="font-mono text-xs font-semibold text-[var(--text-primary)] truncate block">{supabaseUrl}</span>
          </div>
        </div>

        <div className="p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-glass-tier-1)] text-xs flex items-center gap-2.5 text-[var(--text-secondary)]">
          {isSupabaseConfigured ? (
            <>
              <CheckCircle2 className="w-4 h-4 shrink-0 text-[var(--status-success)]" />
              <span>Supabase live sync is active. Changes synchronize to the database and local cache.</span>
            </>
          ) : (
            <>
              <ShieldAlert className="w-4 h-4 shrink-0 text-[var(--status-warning)]" />
              <span>Operating in local resilient mode. Edits save locally and update the portfolio immediately.</span>
            </>
          )}
        </div>
      </GlassCard>

      {/* SQL Schema Copy Card */}
      <GlassCard className="p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-glass-tier-1)] text-[var(--text-secondary)]">
              <Code className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-semibold text-sm text-[var(--text-primary)]">PostgreSQL Schema Reference</h2>
              <p className="text-xs text-[var(--text-muted)]">SQL DDL reference for all 10 tables and storage buckets</p>
            </div>
          </div>

          <GlassButton variant="secondary" size="sm" onClick={copySqlSchema}>
            {copiedSchema ? <Check className="w-4 h-4 text-[var(--status-success)]" /> : <Copy className="w-4 h-4" />}
            <span>{copiedSchema ? 'Copied SQL!' : 'Copy Schema.sql'}</span>
          </GlassButton>
        </div>

        <div className="p-4 rounded-xl font-mono text-[11px] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-secondary)] overflow-x-auto leading-relaxed">
          <pre>{`-- Tables: profiles, projects, skills, experience, education, certificates, social_links, contact_messages, site_settings, footer_content
-- Buckets: profile-images, project-images, certificate-images, logos, resume-files`}</pre>
        </div>
      </GlassCard>

      {/* Site Settings Form */}
      <form onSubmit={handleSave}>
        <GlassCard className="p-6 space-y-6">
          {/* Branding */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-2.5 border-b border-[var(--divider-subtle)]">
              <Globe className="w-4 h-4 text-[var(--accent-primary)]" />
              <h2 className="font-semibold text-xs uppercase tracking-wider text-[var(--text-primary)]">
                Website Branding &amp; Identity
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <GlassInput
                label="Website Title"
                type="text"
                value={formData.site_title || ''}
                onChange={(e) => setFormData({ ...formData, site_title: e.target.value })}
                placeholder="MD. Moshiur Rahman | Portfolio"
              />
              <GlassInput
                label="Website Brand Name"
                type="text"
                value={formData.site_name || ''}
                onChange={(e) => setFormData({ ...formData, site_name: e.target.value })}
                placeholder="MD. Moshiur Rahman"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <GlassInput
                label="Dark Mode Logo URL"
                type="text"
                value={formData.dark_logo || ''}
                onChange={(e) => setFormData({ ...formData, dark_logo: e.target.value })}
                placeholder="/logo-dark.svg"
              />
              <GlassInput
                label="Light Mode Logo URL"
                type="text"
                value={formData.light_logo || ''}
                onChange={(e) => setFormData({ ...formData, light_logo: e.target.value })}
                placeholder="/logo-light.svg"
              />
              <GlassInput
                label="Favicon URL"
                type="text"
                value={formData.favicon_url || ''}
                onChange={(e) => setFormData({ ...formData, favicon_url: e.target.value })}
                placeholder="/favicon.ico"
              />
            </div>
          </div>

          {/* SEO */}
          <div className="space-y-4 pt-4 border-t border-[var(--divider-subtle)]">
            <div className="flex items-center gap-2 pb-2.5 border-b border-[var(--divider-subtle)]">
              <Share2 className="w-4 h-4 text-[var(--accent-primary)]" />
              <h2 className="font-semibold text-xs uppercase tracking-wider text-[var(--text-primary)]">
                SEO &amp; OpenGraph Social Cards
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <GlassInput
                label="Meta Title"
                type="text"
                value={formData.meta_title || ''}
                onChange={(e) => setFormData({ ...formData, meta_title: e.target.value })}
                placeholder="MD. Moshiur Rahman | Full-Stack Developer"
              />
              <GlassInput
                label="OpenGraph Share Image URL"
                type="text"
                value={formData.opengraph_image || ''}
                onChange={(e) => setFormData({ ...formData, opengraph_image: e.target.value })}
                placeholder="https://.../og-image.png"
              />
            </div>

            <GlassTextarea
              label="Meta Description"
              rows={2}
              value={formData.meta_description || ''}
              onChange={(e) => setFormData({ ...formData, meta_description: e.target.value })}
            />

            <GlassInput
              label="SEO Keywords (comma-separated)"
              type="text"
              value={(formData.seo_keywords || []).join(', ')}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  seo_keywords: e.target.value
                    .split(',')
                    .map((k) => k.trim())
                    .filter(Boolean),
                })
              }
              placeholder="Full Stack, React, TypeScript, Cloud, DevOps"
            />
          </div>

          {/* Appearance & System Toggles */}
          <div className="space-y-4 pt-4 border-t border-[var(--divider-subtle)]">
            <div className="flex items-center justify-between pb-2.5 border-b border-[var(--divider-subtle)]">
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-[var(--accent-primary)]" />
                <h2 className="font-semibold text-xs uppercase tracking-wider text-[var(--text-primary)]">
                  Appearance &amp; System Toggles
                </h2>
              </div>
              <Link
                to="/admin/theme"
                className="text-xs font-semibold text-[var(--accent-primary)] hover:underline inline-flex items-center gap-1"
              >
                <span>Configure Light / Dark Mode</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <p className="text-xs text-[var(--text-secondary)]">
              This portfolio uses a unified two-theme Liquid Glass design system (Light and Dark). Custom hex overrides have been retired to preserve contrast and visual consistency.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-[var(--text-primary)]">
                <input
                  type="checkbox"
                  checked={formData.show_stats !== false}
                  onChange={(e) => setFormData({ ...formData, show_stats: e.target.checked })}
                  className="w-4 h-4 rounded cursor-pointer accent-[var(--accent-primary)]"
                />
                <span>Display stats strip</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-[var(--text-primary)]">
                <input
                  type="checkbox"
                  checked={Boolean(formData.maintenance_mode)}
                  onChange={(e) => setFormData({ ...formData, maintenance_mode: e.target.checked })}
                  className="w-4 h-4 rounded cursor-pointer accent-[var(--status-warning)]"
                />
                <span>Maintenance mode banner</span>
              </label>
            </div>
          </div>

          {/* Save */}
          <div className="flex justify-end pt-4 border-t border-[var(--divider-subtle)]">
            <GlassButton type="submit" variant="primary" size="md" disabled={isSaving}>
              <Save className="w-4 h-4" />
              <span>{isSaving ? 'Saving Settings...' : 'Save Site Settings'}</span>
            </GlassButton>
          </div>
        </GlassCard>
      </form>
    </div>
  );
};
