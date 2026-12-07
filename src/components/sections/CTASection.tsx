import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { MagneticButton } from '../ui/MagneticButton';

export const CTASection: React.FC = () => {
  return (
    <section className="py-24 md:py-36 relative overflow-hidden bg-[#080808]">
      {/* Background Animated Grid Pattern & Glows */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-r from-[#00F0FF]/15 to-[#7000FF]/15 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="p-10 md:p-20 rounded-3xl bg-bg-card/80 border border-white/15 backdrop-blur-xl shadow-2xl relative"
        >
          {/* Top Eyebrow Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/20 text-xs font-mono tracking-widest uppercase mb-8">
            <Sparkles className="w-3.5 h-3.5" /> LET'S CONNECT
          </div>

          {/* Heading */}
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-white tracking-tight leading-tight mb-6">
            Have an idea? <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[#00F0FF]">
              Let's make it happen.
            </span>
          </h2>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto font-light leading-relaxed mb-10">
            I'm always open to interesting projects, collaborations, and creative challenges.
          </p>

          {/* Magnetic CTA Button */}
          <div className="flex justify-center">
            <MagneticButton href="#contact" variant="primary" className="text-lg py-4 px-9">
              Start a Conversation <ArrowUpRight className="w-5 h-5 ml-1" />
            </MagneticButton>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
