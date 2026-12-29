import { motion } from 'framer-motion';
import { Award, BadgeCheck, Calendar, Sparkles, Star } from 'lucide-react';
import { portfolioData } from '../config/portfolioData';
import SectionHeading from './SectionHeading';

const iconMap = {
  Award,
  Sparkles,
  BadgeCheck,
  Star,
};

export default function Certifications() {
  const { certifications } = portfolioData;

  return (
    <section id="certifications" className="section-padding relative">
      <div className="section-container">
        <SectionHeading
          eyebrow={certifications.eyebrow}
          heading={certifications.heading}
          subtitle={certifications.subtitle}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.items.map((cert, idx) => {
            const Icon = iconMap[cert.icon] || Award;
            return (
              <motion.article
                key={`${cert.title}-${cert.issuer}`}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">
                      {cert.badge}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug mb-1.5">
                    {cert.title}
                  </h3>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                    {cert.issuer}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-white/[0.07] flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <Calendar className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                  <span>{cert.date}</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
