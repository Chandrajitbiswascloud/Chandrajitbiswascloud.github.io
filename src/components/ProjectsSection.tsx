import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight, Eye, Lock } from 'lucide-react';
import { PROJECTS_DATA, type ProjectEntry } from '../data/portfolioData';
import { FadeIn } from './FadeIn';
import { LiveProjectButton } from './LiveProjectButton';

interface StickyProjectCardProps {
  project: ProjectEntry;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  onSelectProject: (project: ProjectEntry) => void;
}

const StickyProjectCard: React.FC<StickyProjectCardProps> = ({
  project,
  index,
  totalCards,
  progress,
  onSelectProject,
}) => {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const rangeStart = index * (1 / totalCards);
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div className="py-3 sm:py-4 flex items-start justify-center">
      <div className="sticky top-16 md:top-20 w-full max-w-6xl mx-auto">
        <motion.article
          style={{
            scale,
            top: `${index * 20}px`,
            transformOrigin: 'top center',
          }}
          className="relative w-full rounded-[32px] sm:rounded-[44px] border-2 border-[#D7E2EA]/80 bg-[#111315] p-6 sm:p-8 md:p-10 shadow-2xl"
        >
          {/* Top Row: Number, Title, Subtitle, Direct Project & Repo Links */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5 sm:mb-6">
            <div className="flex items-start sm:items-center gap-4 sm:gap-6">
              <span
                className="font-black leading-none text-white shrink-0"
                style={{ fontSize: 'clamp(2.5rem, 6vw, 80px)' }}
              >
                {project.number}
              </span>

              <div className="flex flex-col gap-1">
                <h3
                  className="font-extrabold uppercase text-white leading-tight tracking-tight"
                  style={{ fontSize: 'clamp(1.2rem, 2.3vw, 2.05rem)' }}
                >
                  {project.title}
                </h3>
                <p className="text-sm sm:text-base font-semibold tracking-wide text-[#D7E2EA]">
                  {project.subtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {project.repoUrl && (
                <LiveProjectButton
                  href={project.repoUrl}
                  label={project.repoLabel ?? 'View Repository'}
                />
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D7E2EA]/60 text-white font-semibold uppercase tracking-widest px-5 py-2.5 sm:py-3 text-xs hover:bg-[#D7E2EA]/15 transition-colors duration-200"
                >
                  <span>{project.liveLabel ?? 'Live Demo'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              {!project.repoUrl && !project.liveUrl && project.statusLabel && (
                <span className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D7E2EA]/40 bg-[#D7E2EA]/10 text-[#D7E2EA] font-semibold uppercase tracking-widest px-5 py-2.5 sm:py-3 text-xs">
                  <Lock className="w-3.5 h-3.5 shrink-0" />
                  <span>{project.statusLabel}</span>
                </span>
              )}
              <button
                type="button"
                aria-label={`View ${project.title} details`}
                onClick={() => onSelectProject(project)}
                className="inline-flex items-center justify-center rounded-full border border-[#D7E2EA]/60 p-2.5 sm:p-3 text-white hover:bg-[#D7E2EA]/15 transition-colors duration-200 cursor-pointer"
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Tech Stack Badges */}
          <div className="flex flex-wrap gap-2 mb-5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[#D7E2EA]/40 bg-[#D7E2EA]/10 px-3.5 py-1 text-xs sm:text-sm font-semibold text-white"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Highlights Bullet Points */}
          <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base md:text-[17px] font-medium text-[#F0F6FA] leading-relaxed max-w-4xl">
            {project.highlights.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </motion.article>
      </div>
    </div>
  );
};

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectEntry) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 w-full bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-24 sm:pb-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-12 sm:mb-16 md:mb-24"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Projects
        </h2>
      </FadeIn>

      <div ref={containerRef} className="relative space-y-6">
        {PROJECTS_DATA.map((project, index) => (
          <StickyProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={PROJECTS_DATA.length}
            progress={scrollYProgress}
            onSelectProject={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
};
