import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../config/portfolioData';
import SectionHeading from './SectionHeading';

export default function Experience() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="section-padding relative">
      <div className="section-container">
        <SectionHeading
          eyebrow={experience.eyebrow}
          heading={experience.heading}
          subtitle={experience.subtitle}
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute left-5 md:left-7 top-3 bottom-3 w-px bg-gradient-to-b from-blue-500/60 via-indigo-500/40 to-transparent"
          />

          <div className="space-y-10">
            {experience.items.map((role, idx) => (
              <motion.article
                key={`${role.company}-${role.position}`}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="relative pl-14 md:pl-20"
              >
                {/* Timeline Node */}
                <span className="absolute left-2 md:left-4 top-6 flex items-center justify-center w-6 h-6 rounded-full bg-slate-50 dark:bg-surface-950 border-2 border-indigo-500 shadow-[0_0_0_4px_rgba(99,102,241,0.16)]">
                  <span className="w-2 h-2 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                </span>

                <div className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1.5">
                        <Briefcase className="w-3.5 h-3.5" />
                        {role.type}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                        {role.position}
                      </h3>
                      <p className="text-base font-medium text-slate-700 dark:text-slate-300 mt-0.5">
                        {role.company}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20 whitespace-nowrap">
                      <Calendar className="w-3.5 h-3.5" />
                      {role.duration}
                    </span>
                  </div>

                  <ul className="space-y-2.5 mb-6">
                    {role.responsibilities.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200/70 dark:border-white/[0.07]">
                    {role.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-white/[0.05] border border-slate-200/80 dark:border-white/[0.07]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
