import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { LuxuryBackground } from '../../components/common/LuxuryBackground';
import { GlassPanel, GlassButton } from '../../components/ui';
import { Shield, Lock, Mail, Eye, EyeOff, AlertCircle, ArrowLeft, Sun, Moon } from 'lucide-react';

export const AdminLoginPage: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();
  const { signIn, isAdmin, isConfigured } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('borshonsweb@gmail.com');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const destination = (location.state as any)?.from?.pathname || '/admin';

  useEffect(() => {
    if (isAdmin) {
      navigate(destination, { replace: true });
    }
  }, [isAdmin, navigate, destination]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('Please provide both administrator email and password.');
      return;
    }
    if (!isConfigured) {
      setError('Supabase is not configured yet. Set VITE_SUPABASE_ANON_KEY in your environment.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const { error: authError } = await signIn(email, password);
      if (authError) {
        setError(authError.message || 'Authentication failed. Please verify credentials.');
      } else {
        showToast('Signed in successfully', { type: 'success' });
        navigate(destination, { replace: true });
      }
    } catch (err: any) {
      setError(err?.message || 'Authentication error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex flex-col justify-center items-center p-4 bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <LuxuryBackground />

      <div className="w-full max-w-md relative z-10 space-y-5">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Portfolio</span>
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="lg-glass-tier-3 w-9 h-9 rounded-full inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <GlassPanel tier={1} className="space-y-6">
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-primary)] flex items-center justify-center mb-1">
                <Shield className="w-6 h-6" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight">Admin Sign In</h1>
              <p className="text-xs text-[var(--text-secondary)]">
                Authenticate with Supabase to manage portfolio content.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                  Administrator Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="admin@example.com"
                    autoComplete="email"
                    required
                    className="lg-input !pl-10"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="••••••••••••"
                    autoComplete="current-password"
                    required
                    className="lg-input !pl-10 !pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2 p-3 rounded-xl bg-[var(--status-error-bg)] border border-[var(--status-error-border)] text-xs text-[var(--status-error)]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <GlassButton
                type="submit"
                loading={loading}
                leftIcon={<Lock className="w-4 h-4" />}
                className="w-full"
              >
                {loading ? 'Signing In...' : 'Sign In to Admin'}
              </GlassButton>
            </form>

            <p className="text-[11px] text-center text-[var(--text-muted)] pt-4 border-t border-[var(--divider-subtle)]">
              Protected by Supabase Row Level Security &amp; JWT verification.
            </p>
          </GlassPanel>
        </motion.div>
      </div>
    </div>
  );
};
