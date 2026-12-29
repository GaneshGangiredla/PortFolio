import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
  UserRound,
} from 'lucide-react';
import { portfolioData } from '../config/portfolioData';
import TechIcon from './TechIcon';

const floatingPositions = [
  '-top-5 left-6 animate-float-slow',
  '-top-5 right-6 animate-float-medium',
  '-bottom-5 left-6 animate-float-fast',
  '-bottom-5 right-6 animate-float-slow',
];

export default function Hero() {
  const { personal, hero } = portfolioData;

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-grid-pattern opacity-60" />
        <div className="absolute top-12 left-1/4 w-[460px] h-[460px] rounded-full bg-blue-500/15 dark:bg-blue-600/15 blur-[110px] animate-pulse-soft" />
        <div className="absolute bottom-8 right-1/4 w-[440px] h-[440px] rounded-full bg-violet-500/15 dark:bg-violet-600/15 blur-[110px] animate-pulse-soft" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-50 dark:from-surface-950 to-transparent" />
      </div>

      <div className="section-container w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              {personal.availabilityBadge}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="text-base sm:text-lg font-medium text-indigo-600 dark:text-indigo-400 mb-3"
            >
              {hero.greeting}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight leading-[1.1] text-slate-900 dark:text-white"
            >
              Full-Stack Java Developer{' '}
              <span className="text-gradient">Building Scalable Digital Experiences.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              {hero.description}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
            >
              <a href={hero.primaryCta.href} className="btn-primary">
                {hero.primaryCta.label}
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href={hero.secondaryCta.href} className="btn-secondary">
                {hero.secondaryCta.label}
              </a>
              <a
                href={personal.resumeUrl}
                download={personal.resumeFileName}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
              >
                <Download className="w-4 h-4" />
                {hero.resumeCta.label}
              </a>
            </motion.div>

            {/* Social Links + Location */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.38 }}
              className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-5 pt-6 border-t border-slate-200/80 dark:border-white/[0.08]"
            >
              <div className="flex items-center gap-2.5">
                <a
                  href={personal.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="flex items-center justify-center w-10 h-10 rounded-xl glass-card text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:border-indigo-500/40"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={personal.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex items-center justify-center w-10 h-10 rounded-xl glass-card text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:border-indigo-500/40"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={personal.social.email}
                  aria-label="Send email"
                  className="flex items-center justify-center w-10 h-10 rounded-xl glass-card text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:border-indigo-500/40"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
              <span className="hidden sm:inline-block w-px h-5 bg-slate-300 dark:bg-white/15" />
              <span className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
                <MapPin className="w-4 h-4 text-indigo-500" />
                {personal.location}
              </span>
            </motion.div>
          </div>

          {/* Right Visual: Easy-to-Replace Profile Photo / Developer Code Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative max-w-[460px] mx-auto w-full my-6 lg:my-0"
          >
            {/* Outer subtle gradient halo */}
            <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-blue-500/20 via-indigo-500/15 to-violet-500/20 blur-2xl -z-10" />

            <div className="relative glass-panel rounded-3xl p-5 sm:p-6 overflow-hidden">
              {/* Top window chrome */}
              <div className="flex items-center justify-between mb-5 pb-3.5 border-b border-slate-200/70 dark:border-white/[0.08]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  <Terminal className="w-3 h-3 text-indigo-400" />
                  developer.profile.java
                </span>
              </div>

              {/* Swappable Profile Image Slot OR Clean Developer Monogram Placeholder */}
              {personal.profileImage ? (
                <div className="relative aspect-[5/4] w-full rounded-2xl overflow-hidden border border-slate-200/70 dark:border-white/[0.1] bg-surface-950 mb-5 shadow-inner">
                  <img
                    src={personal.profileImage}
                    alt={personal.profileImageAlt}
                    className="w-full h-full object-cover object-[50%_42%]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-surface-950/85 via-surface-950/35 to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                    <div>
                      <p className="font-display font-semibold text-sm text-white leading-tight drop-shadow">
                        {personal.name}
                      </p>
                      <p className="text-[11px] text-slate-200/90 drop-shadow">
                        Full-Stack Java &amp; Web Developer
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-slate-100 to-indigo-50/70 dark:from-surface-850 dark:to-surface-950 border border-slate-200/80 dark:border-white/[0.07] py-9 px-6 mb-5">
                  <div className="relative flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-blue-600/20 via-indigo-600/20 to-violet-600/25 border border-indigo-500/35 shadow-inner mb-3.5">
                    <span className="font-display text-3xl font-bold text-gradient">
                      {personal.initials}
                    </span>
                    <span className="absolute -bottom-1 -right-1 flex items-center justify-center w-7 h-7 rounded-full bg-white dark:bg-surface-900 border border-slate-200 dark:border-white/[0.12] text-indigo-500">
                      <UserRound className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <p className="font-display font-semibold text-base text-slate-900 dark:text-white">
                    {personal.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 text-center">
                    Full-Stack Java &amp; Web Developer
                  </p>
                </div>
              )}

              {/* Developer Spec Code Block */}
              <div className="rounded-2xl bg-slate-900 dark:bg-black/40 border border-slate-800 dark:border-white/[0.06] p-3.5 sm:p-4 font-mono text-[11px] sm:text-xs leading-relaxed text-left overflow-x-auto">
                <p className="text-slate-400">
                  <span className="text-violet-400">const</span>{' '}
                  <span className="text-blue-300">developer</span> = {'{'}
                </p>
                {hero.terminalSnippet.map((line) => (
                  <p key={line.key} className="pl-3 sm:pl-4 text-slate-300 break-words">
                    <span className="text-indigo-300">{line.key}</span>:{' '}
                    <span className="text-emerald-300">{line.value}</span>,
                  </p>
                ))}
                <p className="text-slate-400">{'};'}</p>
              </div>
            </div>

            {/* Floating Tech Chips */}
            {hero.floatingTech.map((tech, idx) => (
              <div
                key={tech.label}
                className={`hidden sm:flex absolute ${floatingPositions[idx % floatingPositions.length]} items-center gap-2 px-3 py-1.5 rounded-xl glass-panel text-xs font-medium text-slate-800 dark:text-slate-100 pointer-events-none select-none`}
              >
                <span className="text-indigo-600 dark:text-indigo-400">
                  <TechIcon name={tech.icon} className="w-3.5 h-3.5" />
                </span>
                {tech.label}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
