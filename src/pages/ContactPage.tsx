import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { usePortfolioData } from '../context/DataContext';
import { portfolioConfig } from '../config/portfolio';
import { useToast } from '../context/ToastContext';
import {
  Mail, Phone, MapPin, Send, MessageSquare, CheckCircle2,
  Github, Linkedin, Twitter, ArrowUpRight
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { isNeon } = useTheme();
  const { profile } = usePortfolioData();
  const { addToast } = useToast();

  const fullName = profile?.name || portfolioConfig.personal.name || (isNeon ? 'Abdullah Tariq' : 'Aarav Singh');
  const email = profile?.email || portfolioConfig.personal.email || 'borshonsweb@gmail.com';
  const phone = profile?.phone || portfolioConfig.personal.phone || '+880 1700-000000';
  const location = profile?.location || portfolioConfig.personal.location || 'Dhaka, Bangladesh (Available Worldwide)';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      addToast('Please fill in all required fields.', 'error');
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      addToast('Your message has been sent successfully! I will get back to you shortly.', 'success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 800);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-20">
      
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
        <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-3 border ${
          isNeon
            ? 'bg-white text-[#10110F] border-[#E6E8E1]'
            : 'apple-glass-pill-lavender text-[#493A70]'
        }`}>
          {isNeon ? (
            <span className="w-2 h-2 rounded-full bg-[#B7F32B]" />
          ) : (
            <MessageSquare className="w-3.5 h-3.5 text-[#6D28D9]" />
          )}
          <span className="font-mono uppercase tracking-wider text-[11px]">
            LET'S CONNECT
          </span>
        </div>

        <h1 className={`font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight mb-4 ${
          isNeon ? 'text-[#10110F]' : 'text-[#172B4D]'
        }`}>
          Have a Project in Mind?<br />
          <span className={
            isNeon 
              ? 'italic font-normal underline decoration-[#B7F32B] decoration-4 underline-offset-4' 
              : 'text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#6D28D9]'
          }>
            Let's Talk.
          </span>
        </h1>

        <p className={`text-sm sm:text-base leading-relaxed ${
          isNeon ? 'text-[#686B65]' : 'text-[#657B98]'
        }`}>
          Whether you're looking to build an AI product, redesign an application, or discuss technical opportunities, I'm just a message away.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start max-w-6xl mx-auto">
        
        {/* Left Column: Direct Contact Info Cards */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Contact Information (Ice Blue Liquid Glass Card) */}
          <div className={`p-6 sm:p-7 rounded-3xl border ${
            isNeon
              ? 'bg-white border-[#E6E8E1] shadow-xs'
              : 'apple-glass-blue text-[#172B4D]'
          }`}>
            <h2 className={`font-display font-bold text-lg mb-4 ${isNeon ? 'text-[#10110F]' : 'text-[#172B4D]'}`}>
              Contact Information
            </h2>

            <div className="space-y-4">
              <a 
                href={`mailto:${email}`}
                className="flex items-center gap-3.5 group cursor-pointer"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors border ${
                  isNeon
                    ? 'bg-[#F7F8F5] border-transparent text-[#10110F] group-hover:bg-[#B7F32B]'
                    : 'apple-glass-subtle text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white'
                }`}>
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className={`text-[11px] font-mono ${isNeon ? 'text-[#686B65]' : 'text-[#657B98]'}`}>Email Address</div>
                  <div className={`text-xs sm:text-sm font-semibold truncate ${isNeon ? 'text-[#10110F]' : 'text-[#172B4D]'}`}>
                    {email}
                  </div>
                </div>
              </a>

              <a 
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3.5 group cursor-pointer"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors border ${
                  isNeon
                    ? 'bg-[#F7F8F5] border-transparent text-[#10110F] group-hover:bg-[#B7F32B]'
                    : 'apple-glass-subtle text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white'
                }`}>
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className={`text-[11px] font-mono ${isNeon ? 'text-[#686B65]' : 'text-[#657B98]'}`}>Phone / WhatsApp</div>
                  <div className={`text-xs sm:text-sm font-semibold truncate ${isNeon ? 'text-[#10110F]' : 'text-[#172B4D]'}`}>
                    {phone}
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-3.5">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                  isNeon
                    ? 'bg-[#F7F8F5] border-transparent text-[#10110F]'
                    : 'apple-glass-subtle-lavender text-[#493A70]'
                }`}>
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className={`text-[11px] font-mono ${isNeon ? 'text-[#686B65]' : 'text-[#657B98]'}`}>Location</div>
                  <div className={`text-xs sm:text-sm font-semibold ${isNeon ? 'text-[#10110F]' : 'text-[#172B4D]'}`}>
                    {location}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Availability Card (Lavender Liquid Glass) */}
          <div className={`p-6 rounded-3xl border ${
            isNeon
              ? 'bg-[#11130F] text-white border-white/10 shadow-lg'
              : 'apple-glass-lavender text-[#493A70]'
          }`}>
            <div className="flex items-center gap-2 mb-2">
              <span className={`w-2.5 h-2.5 rounded-full animate-pulse ${isNeon ? 'bg-[#B7F32B]' : 'bg-[#7C3AED]'}`} />
              <span className={`text-xs font-bold uppercase tracking-wider ${isNeon ? 'text-[#B7F32B]' : 'text-[#493A70]'}`}>
                Current Availability
              </span>
            </div>
            <p className={`text-xs sm:text-sm leading-relaxed ${isNeon ? 'text-slate-200' : 'text-[#172B4D]/85'}`}>
              Open to full-time engineering roles, high-impact freelance products, and AI technical consulting.
            </p>
          </div>

        </div>

        {/* Right Column: Interactive Form (Frosted Milky White Liquid Glass Panel) */}
        <div className="lg:col-span-7">
          <div className={`p-6 sm:p-10 rounded-3xl border ${
            isNeon
              ? 'bg-white border-[#E6E8E1] shadow-lg'
              : 'apple-glass-white text-[#172B4D]'
          }`}>
            {submitted ? (
              <div className="text-center py-10 space-y-4">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto border ${
                  isNeon ? 'bg-[#B7F32B]/20 border-transparent text-[#10110F]' : 'apple-glass-subtle-blue text-[#2563EB]'
                }`}>
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className={`font-display font-bold text-2xl ${isNeon ? 'text-[#10110F]' : 'text-[#172B4D]'}`}>
                  Message Received!
                </h3>
                <p className={`text-xs sm:text-sm max-w-sm mx-auto ${isNeon ? 'text-[#686B65]' : 'text-[#657B98]'}`}>
                  Thank you for reaching out. I usually reply within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold transition active:scale-95 ${
                    isNeon ? 'bg-[#10110F] text-white hover:bg-black' : 'apple-glass-btn-primary text-white'
                  }`}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-xs font-bold mb-1.5 ${isNeon ? 'text-[#10110F]' : 'text-[#172B4D]'}`}>
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm border outline-none transition ${
                        isNeon
                          ? 'bg-[#F7F8F5] border-[#E6E8E1] focus:border-[#10110F]'
                          : 'apple-glass-input'
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-xs font-bold mb-1.5 ${isNeon ? 'text-[#10110F]' : 'text-[#172B4D]'}`}>
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm border outline-none transition ${
                        isNeon
                          ? 'bg-[#F7F8F5] border-[#E6E8E1] focus:border-[#10110F]'
                          : 'apple-glass-input'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-xs font-bold mb-1.5 ${isNeon ? 'text-[#10110F]' : 'text-[#172B4D]'}`}>
                    Subject / Project Type
                  </label>
                  <input
                    type="text"
                    placeholder="Web App, AI Feature, Full-Stack Product..."
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm border outline-none transition ${
                      isNeon
                        ? 'bg-[#F7F8F5] border-[#E6E8E1] focus:border-[#10110F]'
                        : 'apple-glass-input'
                    }`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-bold mb-1.5 ${isNeon ? 'text-[#10110F]' : 'text-[#172B4D]'}`}>
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell me about your project, timeline, and goals..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm border outline-none transition resize-none ${
                      isNeon
                        ? 'bg-[#F7F8F5] border-[#E6E8E1] focus:border-[#10110F]'
                        : 'apple-glass-input'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className={`w-full py-3.5 px-6 rounded-full text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition duration-200 active:scale-95 shadow-md ${
                    isNeon
                      ? 'bg-[#B7F32B] text-[#10110F] hover:bg-[#C4FF32]'
                      : 'apple-glass-btn-primary text-white'
                  }`}
                >
                  <span>{submitting ? 'Sending Message...' : 'Send Message'}</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
