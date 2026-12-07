import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Project } from '../../types/portfolio';
import { MagneticButton } from './MagneticButton';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 md:p-8 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-bg-card border border-white/15 rounded-3xl overflow-y-auto shadow-2xl z-10 custom-scrollbar text-white my-auto"
        >
          {/* Close button sticky */}
          <div className="sticky top-0 right-0 p-6 flex justify-end z-20 pointer-events-none">
            <button
              onClick={onClose}
              data-cursor="hover"
              className="pointer-events-auto w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white backdrop-blur-md transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 md:p-10 -mt-16">
            {/* Header tags & title */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="px-3 py-1 text-xs font-mono rounded-full bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/20">
                {project.category}
              </span>
              <span className="px-3 py-1 text-xs font-mono rounded-full bg-white/5 text-white/60 border border-white/10">
                {project.year}
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight mb-6">
              {project.name}
            </h2>

            {/* Main Featured Image */}
            <div className="relative rounded-2xl overflow-hidden mb-10 border border-white/10 group">
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-[320px] md:h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/80 via-transparent to-transparent" />
            </div>

            {/* Overview & Live Button Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 border-b border-white/10 pb-10">
              <div className="md:col-span-2">
                <h3 className="text-xl font-semibold mb-3 text-[#00F0FF]">Project Overview</h3>
                <p className="text-white/80 leading-relaxed text-base md:text-lg">
                  {project.fullDesc}
                </p>
              </div>
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs uppercase font-mono tracking-wider text-white/40 mb-2">Tools & Tech</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span key={tool} className="px-2.5 py-1 text-xs rounded-md bg-white/5 border border-white/10 text-white/80">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {project.liveUrl && (
                  <MagneticButton href={project.liveUrl} variant="primary" className="w-full text-center">
                    Visit Live Project <ArrowUpRight className="w-4 h-4 ml-1" />
                  </MagneticButton>
                )}
              </div>
            </div>

            {/* Challenge & Approach Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
                <h3 className="text-lg font-semibold mb-2 text-white flex items-center gap-2">
                  <span className="text-[#00F0FF]">01.</span> The Challenge
                </h3>
                <p className="text-white/70 text-sm md:text-base leading-relaxed">
                  {project.challenge}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
                <h3 className="text-lg font-semibold mb-2 text-white flex items-center gap-2">
                  <span className="text-[#00F0FF]">02.</span> Design Approach
                </h3>
                <p className="text-white/70 text-sm md:text-base leading-relaxed">
                  {project.approach}
                </p>
              </div>
            </div>

            {/* Results Section */}
            <div className="p-6 rounded-2xl bg-[#00F0FF]/5 border border-[#00F0FF]/20 mb-12">
              <h3 className="text-lg font-semibold mb-2 text-[#00F0FF] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" /> Measured Impact & Result
              </h3>
              <p className="text-white/90 text-base md:text-lg leading-relaxed">
                {project.result}
              </p>
            </div>

            {/* Image Gallery */}
            {project.gallery && project.gallery.length > 0 && (
              <div>
                <h3 className="text-xl font-semibold mb-6 text-white">Visual Highlights</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {project.gallery.map((imgUrl, idx) => (
                    <div key={idx} className="rounded-xl overflow-hidden border border-white/10 bg-black/40">
                      <img src={imgUrl} alt={`${project.name} preview ${idx + 1}`} className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
