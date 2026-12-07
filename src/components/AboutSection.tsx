import React from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { PERSONAL_INFO, VERIFIED_LINKS } from '../data/portfolioData';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';

interface AboutSectionProps {
  onContactClick: () => void;
}

const DECORATIVE_IMAGES = {
  moon: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
  object3d:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
  lego: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
  group3d:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
};

export const AboutSection: React.FC<AboutSectionProps> = ({ onContactClick }) => {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Top-left: Moon icon */}
      <div className="pointer-events-none absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px] z-0">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <img
            src={DECORATIVE_IMAGES.moon}
            alt="3D moon render"
            className="w-full h-auto object-contain select-none"
          />
        </FadeIn>
      </div>

      {/* Bottom-left: 3D object */}
      <div className="pointer-events-none absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px] z-0">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <img
            src={DECORATIVE_IMAGES.object3d}
            alt="Abstract 3D object"
            className="w-full h-auto object-contain select-none"
          />
        </FadeIn>
      </div>

      {/* Top-right: Lego icon */}
      <div className="pointer-events-none absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px] z-0">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <img
            src={DECORATIVE_IMAGES.lego}
            alt="3D modular block icon"
            className="w-full h-auto object-contain select-none"
          />
        </FadeIn>
      </div>

      {/* Bottom-right: 3D group */}
      <div className="pointer-events-none absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px] z-0">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <img
            src={DECORATIVE_IMAGES.group3d}
            alt="3D geometric sculpture"
            className="w-full h-auto object-contain select-none"
          />
        </FadeIn>
      </div>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center gap-12 sm:gap-16 md:gap-20 max-w-3xl">
        <div className="flex flex-col items-center gap-10 sm:gap-12 md:gap-14">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text={PERSONAL_INFO.bioSummary}
            className="text-[#F0F6FA] font-semibold text-center leading-relaxed max-w-[640px]"
            style={{ fontSize: 'clamp(1.05rem, 2.1vw, 1.45rem)' }}
          />
        </div>

        {/* Location & Verified Links */}
        <FadeIn delay={0.15} y={20} className="flex flex-col items-center gap-4">
          <p className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#D7E2EA]/90 font-medium text-center">
            <MapPin className="w-4 h-4 shrink-0 text-[#BBCCD7]" />
            <span>{PERSONAL_INFO.location}</span>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {VERIFIED_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/50 bg-[#0C0C0C]/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#D7E2EA]/15 hover:border-white transition-colors"
              >
                {link.href.startsWith('mailto:') && <Mail className="w-3.5 h-3.5 text-[#BBCCD7]" />}
                {link.href.startsWith('tel:') && <Phone className="w-3.5 h-3.5 text-[#BBCCD7]" />}
                <span>{link.label}</span>
                {link.external && <ArrowUpRight className="w-3.5 h-3.5" />}
              </a>
            ))}
          </div>
        </FadeIn>

        <ContactButton onClick={onContactClick} />
      </div>
    </section>
  );
};
