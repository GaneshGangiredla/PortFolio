import { motion } from 'framer-motion';
import { BrainCircuit, Layers, Layout, Server } from 'lucide-react';
import { portfolioData } from '../config/portfolioData';
import SectionHeading from './SectionHeading';

const iconMap = {
  Layers,
  Server,
  Layout,
  BrainCircuit,
};

export default function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="section-padding relative">
      <div className="section-container">
        <SectionHeading
          eyebrow={about.eyebrow}
          heading={about.heading}
          subtitle={about.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 glass-panel rounded-3xl p-7 sm:p-8"
          >
            <div className="space-y-4 text-slate-700 dark:text-slate-300 leading-relaxed text-[15px] sm:text-base">
              {about.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>
          </motion.div>

          {/* 4 Info Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {about.cards.map((card, idx) => {
              const Icon = iconMap[card.icon] || Layers;
              return (
                <motion.article
                  key={card.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {card.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
