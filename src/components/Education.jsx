import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../config/portfolioData';
import SectionHeading from './SectionHeading';

export default function Education() {
  const { education } = portfolioData;

  return (
    <section
      id="education"
      className="section-padding relative bg-slate-100/70 dark:bg-surface-900/35 border-y border-slate-200/70 dark:border-white/[0.05]"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow={education.eyebrow}
          heading={education.heading}
          subtitle={education.subtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {education.items.map((edu, idx) => (
            <motion.article
              key={edu.degree}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-5">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug mb-2">
                  {edu.degree}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {edu.institution}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/70 dark:border-white/[0.07] flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {edu.scoreLabel}
                </span>
                <span className="text-lg font-display font-bold text-gradient">
                  {edu.scoreValue}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
