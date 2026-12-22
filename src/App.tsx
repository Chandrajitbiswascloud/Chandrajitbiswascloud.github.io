import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Lock, Mail, MapPin, Phone, Send, X } from 'lucide-react';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactButton } from './components/ContactButton';
import { LiveProjectButton } from './components/LiveProjectButton';
import {
  PERSONAL_INFO,
  VERIFIED_LINKS,
  type ProjectEntry,
} from './data/portfolioData';

export function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleOpenContact = () => {
    setSubmitted(false);
    setIsContactOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setIsContactOpen(false);
      setFormState({ name: '', email: '', message: '' });
    }, 1400);
  };

  return (
    <main
      className="min-h-screen w-full bg-[#0C0C0C] text-[#D7E2EA]"
      style={{ overflowX: 'clip' }}
    >
      <HeroSection onContactClick={handleOpenContact} />
      <AboutSection onContactClick={handleOpenContact} />
      <ServicesSection />
      <ProjectsSection onSelectProject={setSelectedProject} />

      {/* Synchronized Footer & Direct Links */}
      <footer
        id="contact"
        className="w-full bg-[#0C0C0C] border-t border-[#D7E2EA]/15 px-6 md:px-10 py-14 sm:py-20"
      >
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10">
          <div className="space-y-4 max-w-2xl">
            <h2 className="hero-heading text-3xl sm:text-5xl font-black uppercase tracking-tight">
              {PERSONAL_INFO.fullName}
            </h2>
            <p className="text-sm sm:text-base font-semibold text-[#F0F6FA]">
              {PERSONAL_INFO.headline}
            </p>
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#D7E2EA]/90">
              <MapPin className="w-4 h-4 shrink-0 text-[#BBCCD7]" />
              <span>{PERSONAL_INFO.location}</span>
            </p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              {VERIFIED_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#D7E2EA]/15 hover:border-white transition-colors"
                >
                  {link.href.startsWith('mailto:') && <Mail className="w-3.5 h-3.5 text-[#BBCCD7]" />}
                  {link.href.startsWith('tel:') && <Phone className="w-3.5 h-3.5 text-[#BBCCD7]" />}
                  <span>{link.label}</span>
                  {link.external && <ArrowUpRight className="w-3.5 h-3.5" />}
                </a>
              ))}
            </div>
          </div>

          <div className="shrink-0">
            <ContactButton onClick={handleOpenContact} />
          </div>
        </div>
      </footer>

      {/* Contact Modal */}
      <AnimatePresence>
        {isContactOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsContactOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-[32px] border-2 border-[#D7E2EA]/40 bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA] my-8"
            >
              <button
                type="button"
                aria-label="Close contact dialog"
                onClick={() => setIsContactOpen(false)}
                className="absolute right-5 top-5 rounded-full border border-[#D7E2EA]/30 p-2 text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-2">
                <Mail className="w-5 h-5 text-[#BBCCD7]" />
                <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                  Connect with {PERSONAL_INFO.fullName}
                </span>
              </div>
              <h3 className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight mb-4">
                Let&apos;s Talk
              </h3>

              <div className="flex flex-wrap gap-2 mb-5">
                {VERIFIED_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="inline-flex items-center gap-1 rounded-full border border-[#D7E2EA]/25 px-3 py-1 text-[11px] uppercase tracking-wider text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors"
                  >
                    <span>{link.label}</span>
                    {link.external && <ArrowUpRight className="w-3 h-3" />}
                  </a>
                ))}
              </div>

              {submitted ? (
                <div className="py-10 flex flex-col items-center text-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#D7E2EA]/10 border border-[#D7E2EA]/40 flex items-center justify-center">
                    <Check className="w-6 h-6 text-[#BBCCD7]" />
                  </div>
                  <p className="text-lg font-medium uppercase tracking-wide">Message Received</p>
                  <p className="text-sm font-light text-[#D7E2EA]/60">
                    Thanks for reaching out. {PERSONAL_INFO.fullName} will get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1.5">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-white/5 px-4 py-3 text-sm text-[#D7E2EA] placeholder-[#D7E2EA]/30 focus:border-[#BBCCD7] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="you@domain.com"
                      className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-white/5 px-4 py-3 text-sm text-[#D7E2EA] placeholder-[#D7E2EA]/30 focus:border-[#BBCCD7] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1.5">
                      Project Brief
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Tell Chandrajit about your AI/ML, data, or full-stack project..."
                      className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-white/5 px-4 py-3 text-sm text-[#D7E2EA] placeholder-[#D7E2EA]/30 focus:border-[#BBCCD7] focus:outline-none resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="mt-2 inline-flex items-center justify-center gap-2 rounded-full text-white font-medium uppercase tracking-widest px-8 py-3.5 text-sm cursor-pointer transition-transform duration-200 hover:scale-[1.02]"
                    style={{
                      background:
                        'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                      boxShadow:
                        '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                      outline: '2px solid #FFFFFF',
                      outlineOffset: '-3px',
                    }}
                  >
                    <Send className="w-4 h-4" />
                    Send Inquiry
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Project Showcase Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-[36px] border-2 border-[#D7E2EA]/50 bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA] my-8"
            >
              <button
                type="button"
                aria-label="Close project preview"
                onClick={() => setSelectedProject(null)}
                className="absolute right-5 top-5 rounded-full border border-[#D7E2EA]/30 p-2 text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-5 pr-10">
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#D7E2EA]">
                  {selectedProject.number} — {selectedProject.subtitle}
                </span>
                <h3 className="hero-heading text-3xl sm:text-5xl font-black uppercase tracking-tight mt-1">
                  {selectedProject.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2 mb-5">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#D7E2EA]/40 bg-[#D7E2EA]/10 px-3.5 py-1 text-xs sm:text-sm font-semibold text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="list-disc pl-5 space-y-2 mb-6 text-sm sm:text-base font-medium text-[#F0F6FA] leading-relaxed">
                {selectedProject.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3">
                {selectedProject.repoUrl && (
                  <LiveProjectButton
                    href={selectedProject.repoUrl}
                    label={selectedProject.repoLabel ?? 'View Repository'}
                  />
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D7E2EA]/60 text-white font-semibold uppercase tracking-widest px-6 py-3 text-xs sm:text-sm hover:bg-[#D7E2EA]/15 transition-colors"
                  >
                    <span>{selectedProject.liveLabel ?? 'Live Demo'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                {!selectedProject.repoUrl &&
                  !selectedProject.liveUrl &&
                  selectedProject.statusLabel && (
                    <span className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D7E2EA]/40 bg-[#D7E2EA]/10 text-[#D7E2EA] font-semibold uppercase tracking-widest px-6 py-3 text-xs sm:text-sm">
                      <Lock className="w-4 h-4 shrink-0" />
                      <span>{selectedProject.statusLabel}</span>
                    </span>
                  )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default App;
