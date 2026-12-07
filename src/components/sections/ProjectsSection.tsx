import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import { Project } from '../../types/portfolio';
import { TiltCard } from '../ui/TiltCard';
import { ProjectModal } from '../ui/ProjectModal';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="work" className="py-24 md:py-36 relative bg-[#080808]">
      {/* Background glow accent */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#00F0FF]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#00F0FF] uppercase tracking-widest mb-3">
              <Sparkles className="w-4 h-4" /> PORTFOLIO
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-extrabold text-white tracking-tight">
              Selected Work
            </h2>
          </div>
          <p className="text-white/60 text-base md:text-lg max-w-md font-light leading-relaxed">
            A selection of digital experiences I've designed with a focus on clarity, creativity, and impact.
          </p>
        </div>

        {/* Project Cards Masonry-inspired Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {PROJECTS.map((project, index) => {
            const isFeatured = project.isFeatured || index === 0;
            const colSpanClass = isFeatured
              ? 'md:col-span-12 lg:col-span-12'
              : index % 3 === 1
              ? 'md:col-span-6 lg:col-span-7'
              : 'md:col-span-6 lg:col-span-5';

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={colSpanClass}
              >
                <TiltCard
                  onClick={() => setSelectedProject(project)}
                  dataCursor="view"
                  className="h-full"
                >
                  <div className={`flex flex-col ${isFeatured ? 'lg:flex-row' : ''} h-full`}>
                    
                    {/* Visual / Image area */}
                    <div
                      className={`relative overflow-hidden bg-black/50 ${
                        isFeatured
                          ? 'w-full lg:w-3/5 h-[360px] md:h-[500px]'
                          : 'w-full h-[280px] md:h-[360px]'
                      }`}
                    >
                      <img
                        src={project.image}
                        alt={project.name}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      
                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />

                      {/* Year badge */}
                      <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs font-mono text-white/80">
                        {project.year}
                      </div>

                      {/* Arrow Icon Indicator */}
                      <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-white group-hover:bg-[#00F0FF] group-hover:text-black group-hover:border-[#00F0FF] transition-all duration-300 transform group-hover:translate-x-1 group-hover:-translate-y-1">
                        <ArrowUpRight className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Card Content Details */}
                    <div
                      className={`p-6 md:p-8 flex flex-col justify-between ${
                        isFeatured ? 'w-full lg:w-2/5' : 'w-full'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-mono text-[#00F0FF] uppercase tracking-wider mb-2">
                          {project.category}
                        </div>

                        <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-3 group-hover:text-[#00F0FF] transition-colors">
                          {project.name}
                        </h3>

                        <p className="text-white/60 text-sm md:text-base leading-relaxed mb-6 font-light">
                          {project.shortDesc}
                        </p>
                      </div>

                      {/* Tag badges */}
                      <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 text-xs rounded-md bg-white/[0.04] text-white/50 border border-white/5"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
