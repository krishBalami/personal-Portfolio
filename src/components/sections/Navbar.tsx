import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { MagneticButton } from '../ui/MagneticButton';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Work', href: '#work' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'py-3' : 'py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between px-6 py-3 rounded-full transition-all duration-300 ${
              isScrolled
                ? 'bg-[#080808]/80 backdrop-blur-xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
                : 'bg-transparent border border-transparent'
            }`}
          >
            {/* Logo */}
            <a
              href="#home"
              data-cursor="hover"
              className="text-lg md:text-xl font-display font-extrabold tracking-wider text-white hover:text-[#00F0FF] transition-colors flex items-center gap-2"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#00F0FF] animate-pulse" />
              {PERSONAL_INFO.name.toUpperCase()}
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  data-cursor="hover"
                  className="text-sm font-medium text-white/70 hover:text-white transition-colors relative py-1 group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#00F0FF] group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </nav>

            {/* Desktop CTA Button */}
            <div className="hidden md:block">
              <MagneticButton href="#contact" variant="primary">
                Let's Talk <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-cursor="hover"
              className="md:hidden p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 border border-white/10 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-bg-dark/95 backdrop-blur-2xl md:hidden pt-28 px-6 flex flex-col justify-between pb-12"
          >
            <div className="space-y-6">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="block text-2xl font-display font-bold text-white hover:text-[#00F0FF] transition-colors py-2 border-b border-white/5"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>

            <div className="space-y-4">
              <MagneticButton
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                variant="primary"
                className="w-full text-center"
              >
                Let's Talk <ArrowUpRight className="w-5 h-5 ml-1" />
              </MagneticButton>
              <div className="text-center text-xs text-white/40 font-mono">
                ● {PERSONAL_INFO.statusText}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
