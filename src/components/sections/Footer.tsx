import React from 'react';
import { PERSONAL_INFO } from '../../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-[#080808] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand Info */}
          <div>
            <a
              href="#home"
              data-cursor="hover"
              className="text-xl font-display font-extrabold tracking-wider text-white hover:text-[#00F0FF] transition-colors"
            >
              {PERSONAL_INFO.name.toUpperCase()}
            </a>
            <p className="text-xs font-mono text-white/40 mt-1">
              Web Designer • Digital Creative
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            {PERSONAL_INFO.socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="text-xs font-mono text-white/60 hover:text-[#00F0FF] transition-colors"
              >
                {s.name}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-xs font-mono text-white/40">
            © 2026 {PERSONAL_INFO.name}. All rights reserved.
          </div>

        </div>
      </div>
    </footer>
  );
};
