import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, CheckCircle2, Sparkles, ArrowUpRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { ContactFormData } from '../../types/portfolio';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    projectType: 'Web Design',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const projectTypes = [
    'Web Design',
    'UI/UX Design',
    'Creative Direction',
    'Responsive Design System',
    'Other / Collaboration',
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic client validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    // Simulate API request timeout
    setTimeout(() => {
      setStatus('success');
      // Trigger subtle confetti burst
      try {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.7 },
          colors: ['#00F0FF', '#7000FF', '#FFFFFF'],
        });
      } catch (err) {
        // ignore fallback
      }
      setFormData({
        name: '',
        email: '',
        projectType: 'Web Design',
        message: '',
      });
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 md:py-36 relative bg-bg-card border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Contact Left Column: Info & Socials */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#00F0FF] uppercase tracking-widest mb-3">
                <Sparkles className="w-4 h-4" /> GET IN TOUCH
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-extrabold text-white tracking-tight leading-none mb-6">
                Let's talk about your next project.
              </h2>
              <p className="text-white/70 text-base md:text-lg font-light leading-relaxed">
                Whether you need a new website from scratch, a design refresh, or visual direction, feel free to drop me a message.
              </p>
            </div>

            {/* Email link box */}
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              data-cursor="hover"
              className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#00F0FF]/40 transition-colors flex items-center gap-4 group block"
            >
              <div className="w-12 h-12 rounded-xl bg-[#00F0FF]/10 border border-[#00F0FF]/20 flex items-center justify-center text-[#00F0FF]">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-mono text-white/40 uppercase">Direct Email</div>
                <div className="text-base md:text-lg font-bold text-white group-hover:text-[#00F0FF] transition-colors">
                  {PERSONAL_INFO.email}
                </div>
              </div>
            </a>

            {/* Social Links Grid */}
            <div>
              <h3 className="text-sm font-mono text-white/40 uppercase mb-4">Connect on Social</h3>
              <div className="grid grid-cols-2 gap-3">
                {PERSONAL_INFO.socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/20 hover:bg-white/5 text-white/80 font-medium text-sm transition-all flex items-center justify-between group"
                  >
                    <span>{s.name}</span>
                    <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-[#00F0FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Right Column: Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 md:p-12 rounded-3xl bg-bg-surface border border-white/10 shadow-2xl relative"
            >
              <h3 className="text-2xl font-display font-bold text-white mb-6">
                Send a Message
              </h3>

              {status === 'success' ? (
                <div className="p-8 rounded-2xl bg-[#00F0FF]/10 border border-[#00F0FF]/30 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#00F0FF] mx-auto animate-bounce" />
                  <h4 className="text-xl font-bold text-white">Message Sent Successfully!</h4>
                  <p className="text-white/70 text-sm">
                    Thank you for reaching out. I'll review your project details and get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="px-6 py-2.5 rounded-full bg-white/10 text-white text-xs font-mono uppercase hover:bg-white/20 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {status === 'error' && (
                    <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-xs font-mono uppercase text-white/60 mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Erick Brown"
                        className="w-full px-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-white focus:outline-none focus:border-[#00F0FF] transition-colors placeholder:text-white/20 text-sm"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-mono uppercase text-white/60 mb-2">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="erick.brown@example.com"
                        className="w-full px-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-white focus:outline-none focus:border-[#00F0FF] transition-colors placeholder:text-white/20 text-sm"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="projectType" className="block text-xs font-mono uppercase text-white/60 mb-2">
                      Project Type
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#141416] border border-white/10 text-white focus:outline-none focus:border-[#00F0FF] transition-colors text-sm"
                    >
                      {projectTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-mono uppercase text-white/60 mb-2">
                      Project Details & Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your goals, timeline, and budget..."
                      className="w-full px-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-white focus:outline-none focus:border-[#00F0FF] transition-colors placeholder:text-white/20 text-sm resize-none"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    data-cursor="hover"
                    className="w-full py-4 rounded-full bg-white text-black font-semibold hover:bg-[#00F0FF] hover:text-black transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.15)] disabled:opacity-50"
                  >
                    {status === 'submitting' ? (
                      <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider">
                        <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        Sending Message...
                      </span>
                    ) : (
                      <>
                        Send Message <Send className="w-4 h-4 ml-1" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
