import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Palette, Compass, Smartphone, Sparkles, Check } from 'lucide-react';
import { SERVICES } from '../../data/portfolioData';
import { TiltCard } from '../ui/TiltCard';

export const ServicesSection: React.FC = () => {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout':
        return <Layout className="w-8 h-8 text-[#00F0FF]" />;
      case 'Figma':
        return <Palette className="w-8 h-8 text-[#00F0FF]" />;
      case 'Compass':
        return <Compass className="w-8 h-8 text-[#00F0FF]" />;
      case 'Smartphone':
        return <Smartphone className="w-8 h-8 text-[#00F0FF]" />;
      default:
        return <Layout className="w-8 h-8 text-[#00F0FF]" />;
    }
  };

  return (
    <section id="services" className="py-24 md:py-36 relative bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#00F0FF] uppercase tracking-widest mb-3">
              <Sparkles className="w-4 h-4" /> SERVICES
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-extrabold text-white tracking-tight">
              What I do
            </h2>
          </div>
          <p className="text-white/60 text-base md:text-lg max-w-md font-light leading-relaxed">
            Crafting tailored digital solutions designed to elevate your brand presence and drive user conversion.
          </p>
        </div>

        {/* 4 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <TiltCard className="h-full">
                <div className="p-8 md:p-10 flex flex-col justify-between h-full space-y-6">
                  
                  <div>
                    {/* Icon & Service Number */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="p-3.5 rounded-2xl bg-white/[0.05] border border-white/10 group-hover:border-[#00F0FF]/40 transition-colors">
                        {getServiceIcon(service.iconName)}
                      </div>
                      <span className="text-sm font-mono text-white/30">
                        0{index + 1}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-[#00F0FF] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-white/70 text-base leading-relaxed font-light mb-6">
                      {service.description}
                    </p>
                  </div>

                  {/* Feature Highlights */}
                  <div className="pt-6 border-t border-white/10 grid grid-cols-2 gap-2.5">
                    {service.highlights.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-xs md:text-sm text-white/80 font-medium">
                        <Check className="w-3.5 h-3.5 text-[#00F0FF]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
