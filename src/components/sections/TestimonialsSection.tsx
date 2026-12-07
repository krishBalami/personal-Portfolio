import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../../data/portfolioData';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section id="testimonials" className="py-24 md:py-36 relative bg-[#080808]">
      {/* Glow radial */}
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-[#00F0FF]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20 gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#00F0FF] uppercase tracking-widest mb-3">
              <Sparkles className="w-4 h-4" /> TESTIMONIALS
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-extrabold text-white tracking-tight">
              Kind words from clients
            </h2>
          </div>

          {/* Slider navigation buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={prevTestimonial}
              data-cursor="hover"
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 hover:bg-white/15 hover:border-[#00F0FF] flex items-center justify-center text-white transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextTestimonial}
              data-cursor="hover"
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 hover:bg-white/15 hover:border-[#00F0FF] flex items-center justify-center text-white transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Featured Interactive Testimonial Carousel Card */}
        <div className="relative min-h-[320px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="p-8 md:p-14 rounded-3xl bg-bg-card border border-white/10 relative overflow-hidden shadow-2xl"
            >
              <Quote className="absolute top-6 right-8 w-24 h-24 text-white/[0.03] pointer-events-none" />

              {/* Rating stars */}
              <div className="flex items-center gap-1 text-[#00F0FF] mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>

              {/* Quote text */}
              <p className="text-xl md:text-3xl font-display font-medium text-white leading-snug mb-10 max-w-4xl">
                "{current.quote}"
              </p>

              {/* Client Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                <img
                  src={current.avatar}
                  alt={current.author}
                  className="w-14 h-14 rounded-full object-cover border border-[#00F0FF]/40"
                />
                <div>
                  <h4 className="text-lg font-bold text-white">{current.author}</h4>
                  <p className="text-sm text-white/60">
                    {current.role} • <span className="text-[#00F0FF]">{current.company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {TESTIMONIALS.map((t, idx) => (
            <button
              key={t.id}
              onClick={() => setCurrentIndex(idx)}
              data-cursor="hover"
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'w-8 bg-[#00F0FF]' : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
