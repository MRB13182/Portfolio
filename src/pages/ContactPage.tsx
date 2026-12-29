import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Copy,
  Check,
  AlertCircle,
} from 'lucide-react';
import { usePortfolioData } from '../context/DataContext';
import { portfolioConfig } from '../config/portfolio';
import { useToast } from '../context/ToastContext';
import { messageService } from '../services/messageService';
import { GlassCard, GlassPanel, GlassInput, GlassTextarea, GlassButton } from '../components/ui';

export const ContactPage: React.FC = () => {
  const { profile } = usePortfolioData();
  const { showToast } = useToast();

  const email = profile?.email || portfolioConfig.personal.email;
  const phone = profile?.phone || portfolioConfig.personal.phone;
  const location = profile?.location || portfolioConfig.personal.location;
  const availability = profile?.availability_status || portfolioConfig.personal.availabilityStatus;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      showToast('Copied to clipboard', { type: 'success', message: value, duration: 2500 });
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      showToast('Unable to copy automatically', { type: 'error' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg('Please complete your name, email address, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      await messageService.create({
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim() || 'Portfolio Inquiry',
        message: formData.message.trim(),
      });
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      showToast('Message sent', {
        type: 'success',
        message: 'Thanks for reaching out. I will reply as soon as possible.',
      });
    } catch (err: any) {
      const msg = err?.message || 'Could not send your message right now. Please try again.';
      setErrorMsg(msg);
      showToast('Submission failed', { type: 'error', message: msg });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="lg-container max-w-5xl py-10 sm:py-16 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <p className="lg-eyebrow">Contact</p>
        <h1 className="lg-h1">Let&apos;s work together</h1>
        <p className="lg-body-lg">
          Have a project in mind, a role to discuss, or a technical question? Send a message directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Direct Info */}
        <div className="lg:col-span-5 space-y-4">
          <GlassCard tier={2} className="space-y-5">
            <h2 className="text-base font-bold text-[var(--text-primary)]">Direct Channels</h2>

            <div className="flex items-center justify-between gap-3">
              <a href={`mailto:${email}`} className="flex items-center gap-3 min-w-0 group">
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-[var(--text-muted)]">Email</div>
                  <div className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] truncate transition-colors">
                    {email}
                  </div>
                </div>
              </a>
              <button
                type="button"
                onClick={() => handleCopy(email, 'email')}
                aria-label="Copy email address"
                className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)] cursor-pointer shrink-0"
              >
                {copiedKey === 'email' ? (
                  <Check className="w-4 h-4 text-[var(--status-success)]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3">
              <a
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 min-w-0 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-[var(--text-muted)]">
                    Phone / WhatsApp
                  </div>
                  <div className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] truncate transition-colors">
                    {phone}
                  </div>
                </div>
              </a>
              <button
                type="button"
                onClick={() => handleCopy(phone, 'phone')}
                aria-label="Copy phone number"
                className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)] cursor-pointer shrink-0"
              >
                {copiedKey === 'phone' ? (
                  <Check className="w-4 h-4 text-[var(--status-success)]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] font-medium text-[var(--text-muted)]">Location</div>
                <div className="text-sm font-semibold text-[var(--text-primary)]">{location}</div>
              </div>
            </div>
          </GlassCard>

          <GlassCard tier={2} className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--status-success)]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                Availability
              </span>
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{availability}</p>
          </GlassCard>
        </div>

        {/* Real Supabase Form */}
        <div className="lg:col-span-7">
          <GlassPanel tier={1}>
            {submitted ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-14 h-14 rounded-full bg-[var(--status-success-bg)] text-[var(--status-success)] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h2 className="text-2xl font-bold text-[var(--text-primary)]">Message received</h2>
                <p className="text-sm text-[var(--text-secondary)] max-w-sm mx-auto">
                  Thank you for reaching out. Your inquiry has been saved and I will respond shortly.
                </p>
                <GlassButton onClick={() => setSubmitted(false)} variant="secondary">
                  Send Another Message
                </GlassButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[var(--status-error-bg)] border border-[var(--status-error-border)] text-xs sm:text-sm text-[var(--status-error)]"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <GlassInput
                    label="Full Name *"
                    placeholder="Your name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                  <GlassInput
                    label="Email Address *"
                    type="email"
                    placeholder="you@example.com"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <GlassInput
                  label="Subject"
                  placeholder="Project, role, or inquiry topic"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />

                <GlassTextarea
                  label="Message *"
                  rows={5}
                  placeholder="Share details about your project, timeline, or goals..."
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />

                <GlassButton
                  type="submit"
                  loading={submitting}
                  rightIcon={<Send className="w-4 h-4" />}
                  className="w-full"
                >
                  {submitting ? 'Sending...' : 'Send Message'}
                </GlassButton>
              </form>
            )}
          </GlassPanel>
        </div>
      </div>
    </div>
  );
};
