import { motion } from 'framer-motion';
import { Boxes, Cloud, Code2, Cpu, Database, Sparkles } from 'lucide-react';
import { portfolioData } from '../config/portfolioData';
import SectionHeading from './SectionHeading';
import TechIcon from './TechIcon';

const categoryIcons = {
  Code2,
  Boxes,
  Database,
  Cloud,
  Sparkles,
  Cpu,
};

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      className="section-padding relative bg-slate-100/70 dark:bg-surface-900/35 border-y border-slate-200/70 dark:border-white/[0.05]"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow={skills.eyebrow}
          heading={skills.heading}
          subtitle={skills.subtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.categories.map((category, idx) => {
            const CatIcon = categoryIcons[category.icon] || Code2;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                    <CatIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white leading-snug">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.items.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-[13px] font-medium bg-slate-100/90 dark:bg-white/[0.04] text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-white/[0.08] hover:border-indigo-500/40 hover:bg-indigo-500/[0.06] dark:hover:bg-indigo-500/10 transition-colors"
                    >
                      <span className="text-indigo-600 dark:text-indigo-400">
                        <TechIcon name={skill.icon} className="w-3.5 h-3.5" />
                      </span>
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
