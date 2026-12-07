import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../../data/portfolioData';

export const ProcessSection: React.FC = () => {
  return (
    <section className="py-24 md:py-36 relative bg-bg-card border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#00F0FF] uppercase tracking-widest mb-3">
              <Sparkles className="w-4 h-4" /> WORKFLOW
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-extrabold text-white tracking-tight">
              How I work
            </h2>
          </div>
          <p className="text-white/60 text-base md:text-lg max-w-md font-light leading-relaxed">
            A proven 4-step creative process designed to transform raw ideas into pixel-perfect digital experiences.
          </p>
        </div>

        {/* Timeline Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-3xl bg-bg-surface border border-white/10 hover:border-[#00F0FF]/40 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Subtle Step glow on hover */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00F0FF]/5 rounded-full blur-2xl group-hover:bg-[#00F0FF]/15 transition-colors pointer-events-none" />

              <div>
                {/* Step Number & Connector */}
                <div className="flex items-center justify-between mb-8">
                  <span className="text-4xl font-display font-extrabold text-[#00F0FF] tracking-tight">
                    {item.step}
                  </span>
                  {idx < PROCESS_STEPS.length - 1 && (
                    <ArrowRight className="hidden lg:block w-5 h-5 text-white/20 group-hover:text-[#00F0FF] group-hover:translate-x-1 transition-all" />
                  )}
                </div>

                {/* Step Title & Desc */}
                <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-[#00F0FF] transition-colors">
                  {item.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6 font-light">
                  {item.description}
                </p>
              </div>

              {/* Sub-bullets */}
              <div className="pt-6 border-t border-white/10 space-y-2">
                {item.details.map((detail, dIdx) => (
                  <div key={dIdx} className="text-xs text-white/50 flex items-start gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#00F0FF] mt-1.5 shrink-0" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
