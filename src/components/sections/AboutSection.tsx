import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle, Code2 } from 'lucide-react';
import { PERSONAL_INFO, STATS, SKILLS } from '../../data/portfolioData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-36 relative bg-bg-card border-y border-white/10">
      {/* Background glow radial */}
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-[#7000FF]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header Eyebrow */}
        <div className="flex items-center gap-2 text-xs font-mono text-[#00F0FF] uppercase tracking-widest mb-4">
          <Sparkles className="w-4 h-4" /> ABOUT ME
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Main Editorial Statement & Bio Column */}
          <div className="lg:col-span-7 space-y-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-[1.1]"
            >
              Designing with purpose,{' '}
              <span className="text-[#00F0FF]">not decoration.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg md:text-xl text-white/80 leading-relaxed font-light"
            >
              {PERSONAL_INFO.aboutBio}
            </motion.p>

            {/* Editable Statistics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
              {STATS.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#00F0FF]/30 transition-colors"
                >
                  <div className="text-3xl md:text-4xl font-display font-extrabold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm font-medium text-[#00F0FF] mb-1">{stat.label}</div>
                  <div className="text-xs text-white/40">{stat.subtext}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Skills & Capability Column */}
          <div className="lg:col-span-5 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-8 rounded-3xl bg-bg-surface border border-white/10 relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-display font-bold text-white flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-[#00F0FF]" /> Core Capabilities
                </h3>
                <span className="text-xs font-mono text-white/40 uppercase">EXPERT SKILLS</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {SKILLS.map((skill) => (
                  <div
                    key={skill}
                    data-cursor="hover"
                    className="p-3 rounded-xl bg-white/[0.04] border border-white/5 hover:border-[#00F0FF]/40 hover:bg-[#00F0FF]/5 text-white/90 text-sm font-medium transition-all duration-300 flex items-center gap-2 group"
                  >
                    <CheckCircle className="w-4 h-4 text-[#00F0FF] opacity-60 group-hover:opacity-100 transition-opacity" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
