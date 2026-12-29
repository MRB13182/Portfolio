import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usePortfolioData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { migrationService } from '../../services/migrationService';
import { messageService } from '../../services/messageService';
import { activityLogService } from '../../services/activityLogService';
import { profileService } from '../../services/profileService';
import { uploadFileToStorage, STORAGE_BUCKETS } from '../../lib/supabase';
import { ActivityLogRow } from '../../types/database';
import { GlassPanel, GlassCard, GlassBadge, GlassButton } from '../../components/ui';
import {
  FolderGit2,
  Cpu,
  Award,
  Mail,
  Share2,
  Clock,
  Plus,
  Upload,
  RefreshCw,
  CheckCircle2,
  Activity,
  Users,
  ArrowRight,
  Palette,
} from 'lucide-react';

export const AdminOverviewPage: React.FC = () => {
  const navigate = useNavigate();
  const { projects, skills, certificates, socials, profile, refreshData, visitorCount } = usePortfolioData();
  const { showToast } = useToast();

  const [messageCount, setMessageCount] = useState(0);
  const [unreadCount, setUnreadCount] = useState(0);
  const [activities, setActivities] = useState<ActivityLogRow[]>([]);
  const [isMigrating, setIsMigrating] = useState(false);
  const [isUploadingResume, setIsUploadingResume] = useState(false);
  const [lastUpdatedTime, setLastUpdatedTime] = useState<string>('Just now');

  useEffect(() => {
    messageService
      .getAll()
      .then((msgs) => {
        setMessageCount(msgs.length);
        setUnreadCount(msgs.filter((m) => m.status === 'unread').length);
      })
      .catch(() => {});

    activityLogService
      .getAll()
      .then((logs) => {
        setActivities(logs);
        if (logs.length > 0) {
          const date = new Date(logs[0].created_at);
          setLastUpdatedTime(
            date.toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })
          );
        }
      })
      .catch(() => {});
  }, []);

  const handleMigrate = async () => {
    setIsMigrating(true);
    try {
      const res = await migrationService.migrateAllStaticData();
      await activityLogService.log('Data Migration', 'Database', 'Full static dataset synchronized to Supabase tables');
      const updatedLogs = await activityLogService.getAll();
      setActivities(updatedLogs);
      setLastUpdatedTime('Just now');

      if (res.errors.length === 0) {
        showToast('All portfolio static content synced to Supabase!', { type: 'success' });
      } else {
        showToast('Sync finished with notes', { type: 'info', message: res.errors[0] });
      }
      await refreshData();
    } catch (err: any) {
      showToast('Migration error', { type: 'error', message: err.message });
    } finally {
      setIsMigrating(false);
    }
  };

  const handleQuickResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingResume(true);
    try {
      const { url, error } = await uploadFileToStorage(STORAGE_BUCKETS.DOCUMENTS, file);
      if (error || !url) throw error || new Error('Upload failed');

      if (profile?.id) {
        await profileService.update(profile.id, { resume_url: url });
        await activityLogService.log('Profile Updated', 'Resume', `Uploaded new resume document: ${file.name}`);
        await refreshData();
        const updatedLogs = await activityLogService.getAll();
        setActivities(updatedLogs);
        showToast('Resume PDF uploaded and linked to profile!', { type: 'success' });
      } else {
        showToast('Resume uploaded: ' + url, { type: 'success' });
      }
    } catch (err: any) {
      showToast('Resume upload failed', { type: 'error', message: err.message });
    } finally {
      setIsUploadingResume(false);
    }
  };

  const statCards = [
    { label: 'Skills', count: skills.length, icon: Cpu, link: '/admin/skills' },
    { label: 'Projects', count: projects.length, icon: FolderGit2, link: '/admin/projects' },
    { label: 'Certificates', count: certificates.length, icon: Award, link: '/admin/certificates' },
    {
      label: 'Visitors',
      count: visitorCount && visitorCount > 0 ? visitorCount : null,
      customValue: visitorCount && visitorCount > 0 ? undefined : '—',
      icon: Users,
      link: '/admin/storage',
    },
    {
      label: 'Messages',
      count: messageCount,
      extra: unreadCount > 0 ? `${unreadCount} unread` : undefined,
      icon: Mail,
      link: '/admin/messages',
    },
    { label: 'Social Links', count: socials.length, icon: Share2, link: '/admin/socials' },
    { label: 'Last Updated', customValue: lastUpdatedTime, icon: Clock, link: '/admin/settings' },
  ];

  return (
    <div className="space-y-8">
      {/* Overview Header */}
      <GlassPanel className="p-6 sm:p-8 rounded-[var(--radius-xl)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <GlassBadge variant="accent">Management Console</GlassBadge>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              Portfolio Overview
            </h1>
            <p className="text-sm text-[var(--text-secondary)] max-w-xl">
              Manage your projects, skills, certificates, resume, profile details, and site settings from one unified workspace.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <GlassButton
              variant="secondary"
              size="sm"
              onClick={() => navigate('/admin/theme')}
            >
              <Palette className="w-4 h-4" />
              <span>Appearance</span>
            </GlassButton>
            <GlassButton
              variant="primary"
              size="sm"
              onClick={handleMigrate}
              disabled={isMigrating}
            >
              <RefreshCw className={`w-4 h-4 ${isMigrating ? 'animate-spin' : ''}`} />
              <span>{isMigrating ? 'Syncing...' : 'Sync Content'}</span>
            </GlassButton>
          </div>
        </div>
      </GlassPanel>

      {/* Quick Actions */}
      <div className="space-y-3">
        <h2 className="lg-eyebrow">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <GlassCard
            interactive
            onClick={() => navigate('/admin/projects')}
            className="p-4 sm:p-5 text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-[var(--accent-soft)] text-[var(--accent-primary)] border border-[var(--accent-border)] mb-3">
              <Plus className="w-4 h-4" />
            </div>
            <div className="font-semibold text-sm text-[var(--text-primary)]">Add Project</div>
            <div className="text-xs text-[var(--text-muted)] mt-0.5">Showcase new work</div>
          </GlassCard>

          <GlassCard
            interactive
            onClick={() => navigate('/admin/skills')}
            className="p-4 sm:p-5 text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-[var(--accent-soft)] text-[var(--accent-primary)] border border-[var(--accent-border)] mb-3">
              <Cpu className="w-4 h-4" />
            </div>
            <div className="font-semibold text-sm text-[var(--text-primary)]">Add Skill</div>
            <div className="text-xs text-[var(--text-muted)] mt-0.5">Update tech matrix</div>
          </GlassCard>

          <GlassCard
            interactive
            onClick={() => navigate('/admin/certificates')}
            className="p-4 sm:p-5 text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-[var(--accent-soft)] text-[var(--accent-primary)] border border-[var(--accent-border)] mb-3">
              <Award className="w-4 h-4" />
            </div>
            <div className="font-semibold text-sm text-[var(--text-primary)]">Add Certificate</div>
            <div className="text-xs text-[var(--text-muted)] mt-0.5">Verified credentials</div>
          </GlassCard>

          <label className="block cursor-pointer">
            <GlassCard interactive className="p-4 sm:p-5 text-left h-full">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-[var(--accent-soft)] text-[var(--accent-primary)] border border-[var(--accent-border)] mb-3">
                <Upload className={`w-4 h-4 ${isUploadingResume ? 'animate-bounce' : ''}`} />
              </div>
              <div className="font-semibold text-sm text-[var(--text-primary)]">
                {isUploadingResume ? 'Uploading...' : 'Update Resume'}
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-0.5">Replace PDF file</div>
              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleQuickResumeUpload}
                disabled={isUploadingResume}
                className="hidden"
              />
            </GlassCard>
          </label>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3 sm:gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.label} to={card.link} className="block">
              <GlassCard interactive className="p-4 h-full flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] truncate">
                    {card.label}
                  </span>
                  <Icon className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  {card.customValue !== undefined ? (
                    <span className="text-xs font-mono font-semibold text-[var(--text-primary)] truncate">
                      {card.customValue}
                    </span>
                  ) : (
                    <span className="text-2xl font-bold text-[var(--text-primary)] lg-tabular">
                      {card.count}
                    </span>
                  )}
                  {card.extra && (
                    <GlassBadge variant="danger">{card.extra}</GlassBadge>
                  )}
                </div>
              </GlassCard>
            </Link>
          );
        })}
      </div>

      {/* Recent Activity & Configuration */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <GlassCard className="lg:col-span-8 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-[var(--accent-primary)]" />
              <h2 className="font-semibold text-sm text-[var(--text-primary)]">Recent Activity</h2>
            </div>
            <span className="text-[11px] font-mono text-[var(--text-muted)]">Audit trail</span>
          </div>

          <div className="divide-y divide-[var(--divider-subtle)]">
            {activities.length > 0 ? (
              activities.slice(0, 7).map((act) => (
                <div key={act.id} className="py-3 flex items-start justify-between gap-3 text-xs">
                  <div className="space-y-1">
                    <div className="flex items-center flex-wrap gap-2">
                      <GlassBadge variant="accent">{act.action}</GlassBadge>
                      <span className="font-semibold text-[var(--text-primary)]">{act.entity_name}</span>
                    </div>
                    {act.details && (
                      <p className="text-xs text-[var(--text-secondary)]">{act.details}</p>
                    )}
                  </div>
                  <span className="text-[11px] text-[var(--text-muted)] font-mono whitespace-nowrap lg-tabular">
                    {new Date(act.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-sm text-[var(--text-muted)]">
                No recorded activity yet. Changes made in the CMS will appear here.
              </div>
            )}
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-4 p-6 space-y-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[var(--accent-primary)]" />
            <h2 className="font-semibold text-sm text-[var(--text-primary)]">Configuration Summary</h2>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between pb-2.5 border-b border-[var(--divider-subtle)]">
              <span className="text-[var(--text-secondary)]">Theme System</span>
              <span className="font-semibold text-[var(--text-primary)]">Light / Dark</span>
            </div>
            <div className="flex items-center justify-between pb-2.5 border-b border-[var(--divider-subtle)]">
              <span className="text-[var(--text-secondary)]">Document Assets</span>
              <span className="font-semibold text-[var(--text-primary)]">PDF Ready</span>
            </div>
            <div className="flex items-center justify-between pb-2.5 border-b border-[var(--divider-subtle)]">
              <span className="text-[var(--text-secondary)]">Content Modules</span>
              <span className="font-semibold text-[var(--text-primary)] lg-tabular">11 Categories</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">Admin Access</span>
              <span className="font-semibold text-[var(--accent-primary)]">Authenticated</span>
            </div>
          </div>

          <Link
            to="/admin/settings"
            className="lg-btn-secondary w-full justify-center text-xs"
          >
            <span>Website &amp; Settings</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </GlassCard>
      </div>
    </div>
  );
};
