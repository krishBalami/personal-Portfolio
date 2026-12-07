import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { MagneticButton } from '../ui/MagneticButton';
import { Hero3DVisual } from '../canvas/Hero3DVisual';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 md:pt-40 md:pb-28 flex flex-col justify-between overflow-hidden bg-grid-pattern"
    >
      {/* Background ambient radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00F0FF]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-[#7000FF]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content Column */}
          <div className="lg:col-span-7 space-y-8">
            {/* Status indicator badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.05] border border-white/10 backdrop-blur-md"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F0FF] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00F0FF]"></span>
              </span>
              <span className="text-xs md:text-sm font-mono tracking-wide text-white/90">
                {PERSONAL_INFO.statusText}
              </span>
            </motion.div>

            {/* Small eyebrow text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="text-xs md:text-sm font-mono tracking-[0.25em] text-[#00F0FF] uppercase flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> {PERSONAL_INFO.eyebrow}
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-white leading-[1.08]"
            >
              I design digital experiences that make brands{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[#00F0FF]">
                impossible to ignore.
              </span>
            </motion.h1>

            {/* Short Bio */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-lg md:text-xl text-white/70 max-w-2xl leading-relaxed font-light"
            >
              {PERSONAL_INFO.shortBio}
            </motion.p>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-wrap items-center gap-4 pt-4"
            >
              <MagneticButton href="#work" variant="primary">
                View My Work <ArrowDown className="w-4 h-4 ml-1" />
              </MagneticButton>

              <MagneticButton href="#contact" variant="secondary">
                Let's Work Together <ArrowUpRight className="w-4 h-4 ml-1" />
              </MagneticButton>
            </motion.div>
          </div>

          {/* Hero Right 3D Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="lg:col-span-5 flex items-center justify-center relative"
          >
            <Hero3DVisual />
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-12 flex items-center justify-between text-xs font-mono text-white/40 border-t border-white/5"
      >
        <div className="flex items-center gap-2">
          <span>SCROLL TO EXPLORE</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-ping" />
        </div>
        <a href="#work" data-cursor="hover" className="hover:text-white transition-colors flex items-center gap-1">
          SELECTED PROJECTS <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
};
