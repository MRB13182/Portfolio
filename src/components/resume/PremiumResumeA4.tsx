import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { portfolioConfig } from '../../config/portfolio';
import { usePortfolioData } from '../../context/DataContext';
import { TechLogo } from '../common/TechLogo';
import { SocialIcon } from '../common/SocialIcon';
import { SafeImage } from '../common/SafeImage';
import {
  User,
  Layers,
  Code2,
  GraduationCap,
  Briefcase,
  Phone,
  MapPin,
  Laptop,
  ExternalLink,
  Download,
  Calendar,
} from 'lucide-react';

export interface ResumeCustomizationOptions {
  showExperience?: boolean;
  showEducation?: boolean;
  showCertificates?: boolean;
  showProjects?: boolean;
  showSkills?: boolean;
  showQrCode?: boolean;
  showPortfolioMockup?: boolean;
  selectedProjectsCount?: number;
  selectedCertsCount?: number;
}

interface PremiumResumeA4Props {
  theme?: 'light' | 'dark';
  containerId?: string;
  customOptions?: ResumeCustomizationOptions;
}

export const PremiumResumeA4: React.FC<PremiumResumeA4Props> = ({
  containerId = 'resume-a4-canvas',
  customOptions = {} as ResumeCustomizationOptions,
}) => {
  const { profile, projects: dbProjects, education: dbEducation, experience: dbExperience, socials: dbSocials } =
    usePortfolioData();

  // Extract authentic portfolio information
  const fullName = profile?.name || portfolioConfig.personal.name || 'MD. Moshiur Rahman';
  const nameParts = fullName.trim().split(/\s+/);
  const firstWord = nameParts[0] || '';
  const highlightWord = nameParts.length > 2 ? nameParts[1] : nameParts[1] || '';
  const restWords = nameParts.length > 2 ? nameParts.slice(2).join(' ') : '';

  const primaryTitle =
    (profile?.titles && profile.titles[0]) ||
    portfolioConfig.personal.titles[0] ||
    'Full Stack Developer';
  const profileImage =
    profile?.profile_image || portfolioConfig.assets.profileImage || '/profile/profile.png';

  const bio =
    profile?.bio ||
    'I build modern, responsive, and user-friendly digital experiences that combine thoughtful design with reliable functionality.';

  const phone = profile?.phone || portfolioConfig.personal.phone || '';
  const email = profile?.email || portfolioConfig.personal.email || '';
  const rawLocation = profile?.location || portfolioConfig.personal.location || '';
  const location = rawLocation.split('(')[0].trim();

  const rawSocials = dbSocials && dbSocials.length > 0 ? dbSocials : portfolioConfig.socials;
  const socialLinks = rawSocials.filter(
    (s: any) => s.enabled !== false && s.is_active !== false && s.url
  );
  const hasEmail = socialLinks.some((s: any) => {
    const n = (s.name || s.platform || '').toLowerCase();
    const u = (s.url || '').toLowerCase();
    return n.includes('mail') || n.includes('gmail') || u.startsWith('mailto:');
  });
  const iconSocials = hasEmail
    ? socialLinks
    : email
      ? [...socialLinks, { id: 'res-email', name: 'Gmail', url: `mailto:${email}` }]
      : socialLinks;

  const portfolioUrl = 'https://mrb13182.github.io/Portfolio';
  const displayPortfolioUrl = 'mrb13182.github.io/Portfolio';

  // Authentic projects
  const allProjects = dbProjects && dbProjects.length > 0 ? dbProjects : portfolioConfig.projects;
  const projectsCount = customOptions.selectedProjectsCount || 2;
  const projects = allProjects.slice(0, projectsCount);

  // Authentic education
  const educationList =
    dbEducation && dbEducation.length > 0 ? dbEducation : portfolioConfig.education;
  const education = educationList && educationList.length > 0 ? educationList[0] : null;

  // Authentic experience
  const experienceList =
    dbExperience && dbExperience.length > 0 ? dbExperience : portfolioConfig.experience;
  const experience = experienceList && experienceList.length > 0 ? experienceList[0] : null;

  // 8-item clean skills grid matching reference layout
  const defaultSkillKeys = [
    { name: 'HTML', logo: 'html5' },
    { name: 'CSS', logo: 'css3' },
    { name: 'JavaScript', logo: 'javascript' },
    { name: 'React', logo: 'react' },
    { name: 'Tailwind CSS', logo: 'tailwindcss' },
    { name: 'Git & GitHub', logo: 'github' },
    { name: 'Firebase', logo: 'firebase' },
    { name: 'VS Code', logo: 'vscode' },
  ];

  // Dynamic QR Code generation for real portfolio URL
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');

  useEffect(() => {
    QRCode.toDataURL(portfolioUrl, {
      width: 150,
      margin: 1,
      color: {
        dark: '#171B35',
        light: '#FFFFFF',
      },
    })
      .then((url) => setQrCodeDataUrl(url))
      .catch((err) => console.error('QR code generation error:', err));
  }, [portfolioUrl]);

  const showSkills = customOptions.showSkills !== false;
  const showProjects = customOptions.showProjects !== false;
  const showEducation = customOptions.showEducation !== false;
  const showExperience = customOptions.showExperience !== false;
  const showPortfolioMockup = customOptions.showPortfolioMockup !== false;
  const showQrCode = customOptions.showQrCode !== false;

  return (
    <div
      id={containerId}
      style={{
        width: '794px',
        height: '1123px',
        background: '#FFFFFF',
        color: '#171B35',
        fontFamily: "'Manrope', system-ui, -apple-system, sans-serif",
      }}
      className="relative overflow-hidden box-border select-none flex flex-row"
    >
      {/* ==============================================================
          LEFT SIDEBAR — Deep Navy Blue Gradient
          ============================================================== */}
      <aside
        style={{
          width: '272px',
          minWidth: '272px',
          background: 'linear-gradient(165deg, #2B3978 0%, #1E2754 50%, #171B35 100%)',
        }}
        className="relative h-full px-6 py-8 flex flex-col justify-between text-white overflow-hidden"
      >
        {/* Subtle decorative blue ambient glows */}
        <div
          aria-hidden="true"
          style={{
            background: 'radial-gradient(circle, rgba(104, 117, 232, 0.38) 0%, transparent 70%)',
          }}
          className="absolute -top-16 -left-16 w-56 h-56 rounded-full pointer-events-none"
        />
        <div
          aria-hidden="true"
          style={{
            background: 'radial-gradient(circle, rgba(88, 101, 216, 0.30) 0%, transparent 72%)',
          }}
          className="absolute -bottom-20 -right-12 w-60 h-60 rounded-full pointer-events-none"
        />

        {/* Top Group: Portrait + Contact */}
        <div className="relative z-10 space-y-6">
          {/* Portrait with crisp white rounded frame */}
          <div className="w-[216px] h-[238px] mx-auto rounded-[28px] overflow-hidden border-[3.5px] border-white shadow-xl bg-[#1E2754]">
            <SafeImage
              src={profileImage}
              alt={fullName}
              fallbackType="profile"
              fallbackText={fullName}
              objectFit="cover"
              className="w-full h-full"
            />
          </div>

          {/* Contact Section */}
          <div className="space-y-4">
            <div
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-[13px] font-bold tracking-wide"
              style={{ background: 'linear-gradient(90deg, #5865D8 0%, #6875E8 100%)' }}
            >
              <User className="w-3.5 h-3.5" />
              <span>Contact</span>
            </div>

            <div className="space-y-2.5 text-[11.5px] text-white/90">
              {phone && (
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-white/12 flex items-center justify-center shrink-0">
                    <Phone className="w-3 h-3 text-[#C7D4FF]" />
                  </span>
                  <span className="truncate">{phone}</span>
                </div>
              )}
              {location && (
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-white/12 flex items-center justify-center shrink-0">
                    <MapPin className="w-3 h-3 text-[#C7D4FF]" />
                  </span>
                  <span className="truncate">{location}</span>
                </div>
              )}
            </div>

            {/* Social & Email Brand Icons ONLY (no platform names) */}
            <div className="pt-1 flex flex-wrap items-center gap-2">
              {iconSocials.slice(0, 6).map((s: any, idx: number) => (
                <span
                  key={s.id || idx}
                  title={s.name || s.platform || ''}
                  className="w-7 h-7 rounded-full bg-white/12 border border-white/15 inline-flex items-center justify-center text-white"
                >
                  <SocialIcon platform={`${s.name || ''} ${s.url || ''}`} size={13} />
                </span>
              ))}
            </div>
          </div>

          {/* Portfolio Website Mockup */}
          {showPortfolioMockup && (
            <div className="space-y-3 pt-1">
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[12px] font-bold"
                style={{ background: 'linear-gradient(90deg, #5865D8 0%, #6875E8 100%)' }}
              >
                <Laptop className="w-3.5 h-3.5" />
                <span>Portfolio Website</span>
              </div>

              <div className="rounded-xl bg-[#111730] border-2 border-slate-300/80 p-2.5 text-center shadow-lg">
                <div className="w-9 h-9 rounded-full mx-auto overflow-hidden border border-[#C7D4FF]/70 mb-1.5 bg-[#1E2754]">
                  <SafeImage
                    src={profileImage}
                    alt={fullName}
                    fallbackType="profile"
                    fallbackText={fullName}
                    objectFit="cover"
                    className="w-full h-full"
                  />
                </div>
                <div className="text-[8.5px] font-semibold text-white/90 truncate">
                  {fullName}
                </div>
                <div className="text-[8px] font-bold text-[#9FB2FF] truncate">{primaryTitle}</div>
                <div className="mt-2 flex items-center justify-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-full text-[7px] font-bold bg-[#5865D8] text-white">
                    Projects
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[7px] font-semibold border border-white/25 text-white/85">
                    Contact
                  </span>
                </div>
              </div>

              <div
                className="w-full py-1.5 px-3 rounded-full text-[10px] font-semibold text-center flex items-center justify-center gap-1.5 text-white"
                style={{ background: 'linear-gradient(90deg, #5865D8 0%, #6875E8 100%)' }}
              >
                <ExternalLink className="w-3 h-3 shrink-0" />
                <span className="truncate">{displayPortfolioUrl}</span>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Group: QR Code */}
        {showQrCode && (
          <div className="relative z-10 flex flex-col items-center gap-2 pt-4">
            <div className="p-2 rounded-2xl bg-white shadow-lg border-2 border-[#C7D4FF]/70">
              {qrCodeDataUrl ? (
                <img src={qrCodeDataUrl} alt="Portfolio QR Code" className="w-[104px] h-[104px] block" />
              ) : (
                <div className="w-[104px] h-[104px] bg-slate-100 rounded-lg" />
              )}
            </div>
            <span className="text-[10px] font-semibold text-white/80 tracking-wide">
              Scan to Visit Portfolio
            </span>
          </div>
        )}
      </aside>

      {/* ==============================================================
          RIGHT COLUMN — Crisp White & Soft Blue Canvas
          ============================================================== */}
      <main className="flex-1 h-full px-8 py-9 flex flex-col justify-between bg-[#F8FAFF] relative overflow-hidden">
        {/* Soft top-right blue wash */}
        <div
          aria-hidden="true"
          style={{
            background: 'radial-gradient(circle, rgba(104, 117, 232, 0.14) 0%, transparent 68%)',
          }}
          className="absolute -top-20 -right-20 w-72 h-72 rounded-full pointer-events-none"
        />

        <div className="relative z-10 space-y-6">
          {/* Header: Bold Navy Name with Blue Highlight */}
          <div className="space-y-3 pb-5 border-b border-[#E2E7F2]">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h1
                  className="text-[31px] font-extrabold leading-[1.08] tracking-tight uppercase"
                  style={{ color: '#171B35' }}
                >
                  {firstWord}{' '}
                  {highlightWord && <span style={{ color: '#5865D8' }}>{highlightWord}</span>}
                  {restWords ? ` ${restWords}` : ''}
                </h1>
                <p className="mt-1.5 flex items-center gap-2 text-[14.5px] font-semibold text-[#59627A]">
                  <span
                    className="inline-block w-[3px] h-4 rounded-full"
                    style={{ backgroundColor: '#5865D8' }}
                  />
                  <span>{primaryTitle}</span>
                </p>
              </div>
              <Code2 className="w-10 h-10 text-[#5865D8] opacity-30 shrink-0 mt-1" />
            </div>

            {/* Action Pills */}
            <div className="flex items-center gap-2.5 pt-1">
              <span
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-bold text-white shadow-sm"
                style={{ background: 'linear-gradient(90deg, #5865D8 0%, #6875E8 100%)' }}
              >
                <span>Resume</span>
                <Download className="w-3 h-3" />
              </span>
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-bold border border-[#E2E7F2] text-[#171B35] bg-white">
                <span>Portfolio</span>
                <ExternalLink className="w-3 h-3" />
              </span>
            </div>
          </div>

          {/* About Me */}
          <section className="space-y-2.5">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#EEF3FF] text-[#171B35] text-[13px] font-bold">
              <User className="w-3.5 h-3.5 text-[#5865D8]" />
              <span>About Me</span>
            </div>
            <p className="text-[11.5px] leading-[1.6] text-[#59627A] border-l-2 border-[#5865D8] pl-3">
              {bio}
            </p>
          </section>

          {/* Skills Grid */}
          {showSkills && (
            <section className="space-y-3">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#EEF3FF] text-[#171B35] text-[13px] font-bold">
                <Layers className="w-3.5 h-3.5 text-[#5865D8]" />
                <span>Skills</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {defaultSkillKeys.map((sk) => (
                  <div
                    key={sk.name}
                    className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-white border border-[#E2E7F2] shadow-[0_2px_8px_rgba(23,27,53,0.04)]"
                  >
                    <TechLogo logo={sk.logo} size={16} className="w-4 h-4 shrink-0" />
                    <span className="text-[10px] font-bold text-[#171B35] truncate">{sk.name}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {showProjects && projects.length > 0 && (
            <section className="space-y-3">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#EEF3FF] text-[#171B35] text-[13px] font-bold">
                <Code2 className="w-3.5 h-3.5 text-[#5865D8]" />
                <span>Projects</span>
              </div>

              <div className="space-y-2.5">
                {projects.map((proj, idx) => (
                  <div
                    key={proj.id || idx}
                    className="flex items-stretch gap-3 p-3 rounded-2xl bg-white border border-[#E2E7F2] shadow-[0_4px_14px_rgba(23,27,53,0.05)]"
                  >
                    <div
                      className="w-[136px] min-w-[136px] h-[78px] rounded-xl overflow-hidden flex items-center justify-center p-2.5 text-white shrink-0"
                      style={{
                        background:
                          idx % 2 === 0
                            ? 'linear-gradient(135deg, #1E2754 0%, #5865D8 100%)'
                            : 'linear-gradient(135deg, #171B35 0%, #4A57C7 100%)',
                      }}
                    >
                      <span className="text-[11px] font-extrabold leading-tight text-center line-clamp-2">
                        {proj.title}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-[12.5px] font-extrabold text-[#171B35] truncate">
                            {proj.title}
                          </h3>
                          <ExternalLink className="w-3 h-3 text-[#5865D8] shrink-0" />
                        </div>
                        <p className="mt-0.5 text-[10px] leading-[1.45] text-[#59627A] line-clamp-2">
                          {proj.tagline || proj.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1 pt-1.5">
                        {(proj.techStack || []).slice(0, 3).map((tech: string) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#EEF3FF] text-[#5865D8]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {showEducation && education && (
            <section className="space-y-2.5">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#EEF3FF] text-[#171B35] text-[13px] font-bold">
                <GraduationCap className="w-3.5 h-3.5 text-[#5865D8]" />
                <span>Education</span>
              </div>

              <div className="relative pl-4 border-l-2 border-[#C7D4FF]">
                <span className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-[#5865D8]" />
                <div className="text-[12.5px] font-extrabold text-[#171B35]">
                  {education.degree}
                  {education.field ? ` (${education.field})` : ''}
                </div>
                <div className="text-[11px] font-semibold text-[#59627A]">
                  {education.institution}
                </div>
                <div className="mt-0.5 flex items-center gap-2 text-[10px] font-medium text-[#76809A]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-[#5865D8]" />
                    {education.duration}
                  </span>
                  {education.grade && <span>| {education.grade}</span>}
                </div>
              </div>
            </section>
          )}
        </div>

        {/* Bottom: Experience Row */}
        {showExperience && experience && (
          <section className="relative z-10 pt-4 border-t border-[#E2E7F2] flex items-start justify-between gap-4">
            <div className="flex items-start gap-2.5 min-w-0">
              <span className="w-7 h-7 rounded-lg bg-[#EEF3FF] text-[#5865D8] flex items-center justify-center shrink-0 mt-0.5">
                <Briefcase className="w-3.5 h-3.5" />
              </span>
              <div className="min-w-0">
                <div className="text-[12px] font-extrabold text-[#171B35] truncate">
                  {experience.position}
                </div>
                <div className="text-[10.5px] font-semibold text-[#59627A]">
                  {experience.company}
                </div>
                <p className="mt-0.5 text-[9.5px] text-[#76809A] line-clamp-2 leading-relaxed">
                  {experience.description}
                </p>
              </div>
            </div>

            <span className="px-3 py-1 rounded-full text-[9.5px] font-bold bg-[#EEF3FF] text-[#5865D8] whitespace-nowrap shrink-0">
              {experience.duration}
            </span>
          </section>
        )}
      </main>
    </div>
  );
};
