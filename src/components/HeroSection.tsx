import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { PERSONAL_INFO, VERIFIED_LINKS } from '../data/portfolioData';
import { ContactButton } from './ContactButton';
import { Magnet } from './Magnet';
import portraitImg from '../assets/portrait.png';

interface HeroSectionProps {
  onContactClick: () => void;
}

const PORTRAIT_URL = portraitImg;

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact', isContact: true },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onContactClick }) => {
  const externalLinks = VERIFIED_LINKS.filter((link) => link.external);

  return (
    <section
      className="relative min-h-screen w-full flex flex-col justify-between bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      {/* Top area: Navbar + Massive Heading */}
      <div className="relative z-20 w-full">
        <header>
          <nav
            aria-label="Primary navigation"
            className="w-full flex items-center justify-between gap-2 px-5 sm:px-6 md:px-10 pt-5 sm:pt-6 md:pt-8"
          >
            {NAV_ITEMS.map((item) =>
              item.isContact ? (
                <button
                  key={item.label}
                  type="button"
                  onClick={onContactClick}
                  className="text-[#D7E2EA] font-semibold uppercase tracking-wider text-xs sm:text-sm md:text-lg lg:text-[1.35rem] hover:opacity-70 transition-opacity duration-200 cursor-pointer bg-transparent border-0"
                >
                  {item.label}
                </button>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-[#D7E2EA] font-semibold uppercase tracking-wider text-xs sm:text-sm md:text-lg lg:text-[1.35rem] hover:opacity-70 transition-opacity duration-200"
                >
                  {item.label}
                </a>
              )
            )}
          </nav>
        </header>

        <div className="w-full px-4 md:px-8 mt-5 sm:mt-4 md:-mt-1">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
            className="hero-heading font-black uppercase tracking-tight leading-[0.95] whitespace-normal sm:whitespace-nowrap w-full text-center text-[11.5vw] sm:text-[8.2vw] md:text-[8.4vw] lg:text-[8.5vw] select-none"
          >
            {PERSONAL_INFO.fullName}
          </motion.h1>
        </div>
      </div>

      {/* Centered Magnetic Portrait */}
      <Magnet
        padding={150}
        strength={3}
        activeTransition="transform 0.3s ease-out"
        inactiveTransition="transform 0.6s ease-in-out"
        className="relative mx-auto my-4 sm:my-0 sm:absolute sm:left-1/2 sm:-translate-x-1/2 z-10 w-[230px] sm:w-[340px] md:w-[420px] lg:w-[480px] sm:bottom-0 pointer-events-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <img
            src={PORTRAIT_URL}
            alt={`${PERSONAL_INFO.fullName} portrait`}
            className="w-full h-auto object-contain select-none pointer-events-none"
          />
        </motion.div>
      </Magnet>

      {/* Bottom Bar */}
      <div className="relative z-20 w-full flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 px-6 md:px-10 pb-7 sm:pb-8 md:pb-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="max-w-md space-y-3"
        >
          <p
            className="text-white font-semibold uppercase tracking-wide leading-snug"
            style={{ fontSize: 'clamp(0.8rem, 1.2vw, 1.1rem)' }}
          >
            {PERSONAL_INFO.headline}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-[#F0F6FA] font-medium">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 shrink-0 text-[#BBCCD7]" />
              {PERSONAL_INFO.location}
            </span>
            <a
              href={PERSONAL_INFO.emailHref}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 shrink-0 text-[#BBCCD7]" />
              {PERSONAL_INFO.email}
            </a>
            <a
              href={PERSONAL_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 shrink-0 text-[#BBCCD7]" />
              {PERSONAL_INFO.phone}
            </a>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {externalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[#D7E2EA]/50 bg-[#0C0C0C]/85 backdrop-blur-sm px-3.5 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#D7E2EA]/15 hover:border-white transition-colors"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
          className="shrink-0 self-end"
        >
          <ContactButton onClick={onContactClick} />
        </motion.div>
      </div>
    </section>
  );
};
