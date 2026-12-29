import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { messageService } from '../../services/messageService';
import { LuxuryBackground } from '../common/LuxuryBackground';
import {
  LayoutDashboard,
  User,
  FolderGit2,
  Cpu,
  Briefcase,
  GraduationCap,
  Award,
  Share2,
  Mail,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Search,
  Sparkles,
  Shield,
  Palette,
  FileText,
  Home,
  Sun,
  Moon,
} from 'lucide-react';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const { isDark, toggleTheme } = useTheme();
  const { signOut } = useAuth();
  const { showToast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [navSearch, setNavSearch] = useState('');

  useEffect(() => {
    messageService
      .getAll()
      .then((msgs) => {
        const unread = msgs.filter((m) => m.status === 'unread').length;
        setUnreadCount(unread);
      })
      .catch(() => {});
  }, [location.pathname]);

  const handleLogout = async () => {
    try {
      await signOut();
      showToast('Signed out of Admin CMS', { type: 'info' });
      navigate('/');
    } catch (err: any) {
      showToast('Logout failed', { type: 'error', message: err.message });
    }
  };

  const navItems = [
    { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { label: 'Profile', path: '/admin/profile', icon: User },
    { label: 'Homepage', path: '/admin/homepage', icon: Home },
    { label: 'Projects', path: '/admin/projects', icon: FolderGit2 },
    { label: 'Certificates', path: '/admin/certificates', icon: Award },
    { label: 'Skills', path: '/admin/skills', icon: Cpu },
    { label: 'Education', path: '/admin/education', icon: GraduationCap },
    { label: 'Experience', path: '/admin/experience', icon: Briefcase },
    { label: 'Social Links', path: '/admin/socials', icon: Share2 },
    { label: 'Resume', path: '/admin/resume', icon: FileText },
    { label: 'Messages', path: '/admin/messages', icon: Mail, badge: unreadCount },
    { label: 'Appearance', path: '/admin/theme', icon: Palette },
    { label: 'Branding', path: '/admin/branding', icon: Sparkles },
    { label: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  const filteredNavItems = navItems.filter((item) =>
    item.label.toLowerCase().includes(navSearch.toLowerCase())
  );

  const pageLabel =
    location.pathname === '/admin'
      ? 'Dashboard'
      : location.pathname.replace('/admin/', '').replace(/-/g, ' ');

  return (
    <div className="min-h-screen relative flex flex-col md:flex-row bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <LuxuryBackground />

      {/* Mobile Top Bar */}
      <div className="md:hidden relative z-40 flex items-center justify-between px-4 py-3.5 border-b border-[var(--divider-subtle)] lg-glass-tier-1 sticky top-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-primary)] flex items-center justify-center">
            <Shield className="w-4 h-4" />
          </div>
          <span className="font-bold text-sm tracking-tight">Portfolio Admin</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="w-9 h-9 rounded-full lg-glass-tier-3 flex items-center justify-center text-[var(--text-secondary)] cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="w-9 h-9 rounded-full lg-glass-tier-3 flex items-center justify-center text-[var(--text-primary)] cursor-pointer"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-[var(--surface-backdrop)] backdrop-blur-sm md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 transform transition-transform duration-300 ease-in-out md:sticky md:top-0 md:h-screen md:translate-x-0 border-r border-[var(--divider-subtle)] lg-glass-tier-1 flex flex-col ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-5 border-b border-[var(--divider-subtle)] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[var(--accent-primary)] text-[var(--text-inverse)] flex items-center justify-center shadow-sm">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-sm leading-tight text-[var(--text-primary)]">
                Portfolio Admin
              </h2>
              <span className="text-[11px] font-medium text-[var(--text-muted)]">
                Content Workspace
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="md:hidden p-1.5 rounded-lg text-[var(--text-muted)] cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search */}
        <div className="px-4 pt-4 pb-2 shrink-0">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
            <input
              type="text"
              value={navSearch}
              onChange={(e) => setNavSearch(e.target.value)}
              placeholder="Search sections..."
              className="lg-input !pl-9 !py-2 !text-xs"
            />
          </div>
        </div>

        {/* Nav Items */}
        <nav className="px-3 py-2 space-y-1 flex-1 overflow-y-auto">
          {filteredNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)] border border-[var(--accent-border)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)] border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </div>
                {Boolean(item.badge && item.badge > 0) && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[var(--status-error)] text-white lg-tabular">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-[var(--divider-subtle)] space-y-2 shrink-0">
          <Link
            to="/"
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Portfolio</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-[var(--status-error)] hover:bg-[var(--status-error-bg)] transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="relative z-10 flex-1 min-w-0 flex flex-col">
        <header className="hidden md:flex items-center justify-between px-8 py-4 border-b border-[var(--divider-subtle)] sticky top-0 z-30 lg-glass-tier-1">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-[var(--text-muted)]">Admin</span>
            <span className="text-[var(--text-muted)]">/</span>
            <span className="font-semibold capitalize text-[var(--text-primary)]">{pageLabel}</span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="lg-glass-tier-3 px-3 py-1.5 rounded-full text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{isDark ? 'Light' : 'Dark'}</span>
            </button>

            <Link
              to="/admin/messages"
              className={`px-3 py-1.5 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                unreadCount > 0
                  ? 'bg-[var(--status-error-bg)] border-[var(--status-error-border)] text-[var(--status-error)]'
                  : 'lg-glass-tier-3 text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{unreadCount > 0 ? `${unreadCount} Unread` : 'Inbox'}</span>
            </Link>

            <Link to="/" className="lg-btn-secondary !min-h-[2.125rem] !px-3.5 !text-xs">
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Site</span>
            </Link>
          </div>
        </header>

        <main className="flex-1 min-w-0 p-5 sm:p-8 max-w-7xl mx-auto w-full">{children}</main>
      </div>
    </div>
  );
};
