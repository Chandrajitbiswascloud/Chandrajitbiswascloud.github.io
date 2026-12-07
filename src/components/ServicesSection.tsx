import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ACTIVITIES_DATA,
  EDUCATION_ENTRIES,
  EXPERIENCE_ENTRIES,
  SKILL_CATEGORIES,
} from '../data/portfolioData';
import { FadeIn } from './FadeIn';

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="skills"
      className="relative w-full bg-[#FFFFFF] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 pb-28 sm:pb-36 md:pb-44"
    >
      {/* TECHNICAL SKILLS */}
      <FadeIn delay={0} y={40}>
        <h2
          className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Skills
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto border-t border-[rgba(12,12,12,0.15)]">
        {SKILL_CATEGORIES.map((group, i) => (
          <FadeIn key={group.number} delay={i * 0.1} y={30}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-10 md:gap-16 py-8 sm:py-10 md:py-12 border-b border-[rgba(12,12,12,0.15)]">
              <span
                className="font-black text-[#0C0C0C] leading-none shrink-0"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {group.number}
              </span>

              <div className="flex flex-col gap-3 sm:gap-4 w-full">
                <h3
                  className="font-bold uppercase text-[#0C0C0C] leading-tight"
                  style={{ fontSize: 'clamp(1.1rem, 2.3vw, 2.15rem)' }}
                >
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#0C0C0C]/30 bg-[#0C0C0C]/[0.06] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#0C0C0C]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>

      {/* EXPERIENCE & VIRTUAL INTERNSHIPS */}
      <div id="experience" className="pt-20 sm:pt-28 md:pt-32">
        <FadeIn delay={0} y={40}>
          <h2
            className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-24"
            style={{ fontSize: 'clamp(2.5rem, 10vw, 140px)' }}
          >
            Experience
          </h2>
        </FadeIn>

        <div className="max-w-5xl mx-auto border-t border-[rgba(12,12,12,0.15)]">
          {EXPERIENCE_ENTRIES.map((exp, i) => (
            <FadeIn key={exp.number} delay={i * 0.1} y={30}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-10 md:gap-16 py-8 sm:py-10 md:py-12 border-b border-[rgba(12,12,12,0.15)]">
                <span
                  className="font-black text-[#0C0C0C] leading-none shrink-0"
                  style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
                >
                  {exp.number}
                </span>

                <div className="flex flex-col gap-2 sm:gap-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3
                      className="font-bold uppercase text-[#0C0C0C] leading-tight"
                      style={{ fontSize: 'clamp(1.1rem, 2.3vw, 2.15rem)' }}
                    >
                      {exp.role}
                    </h3>
                    <span className="text-xs sm:text-sm uppercase tracking-widest text-[#0C0C0C]/80 font-bold">
                      {exp.duration}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base font-bold text-[#0C0C0C]/90">
                    {exp.organization}
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-[#0C0C0C]/90 font-medium leading-relaxed max-w-2xl">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.15rem)' }}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* EDUCATION */}
      <div id="education" className="pt-20 sm:pt-28 md:pt-32">
        <FadeIn delay={0} y={40}>
          <h2
            className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-24"
            style={{ fontSize: 'clamp(2.5rem, 10vw, 140px)' }}
          >
            Education
          </h2>
        </FadeIn>

        <div className="max-w-5xl mx-auto border-t border-[rgba(12,12,12,0.15)]">
          {EDUCATION_ENTRIES.map((edu, i) => (
            <FadeIn key={edu.number} delay={i * 0.1} y={30}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-10 md:gap-16 py-8 sm:py-10 md:py-12 border-b border-[rgba(12,12,12,0.15)]">
                <span
                  className="font-black text-[#0C0C0C] leading-none shrink-0"
                  style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
                >
                  {edu.number}
                </span>

                <div className="flex flex-col gap-2 sm:gap-3 w-full">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3
                      className="font-bold uppercase text-[#0C0C0C] leading-tight"
                      style={{ fontSize: 'clamp(1.1rem, 2.3vw, 2.15rem)' }}
                    >
                      {edu.institution}
                    </h3>
                    {edu.duration && (
                      <span className="text-xs sm:text-sm uppercase tracking-widest text-[#0C0C0C]/80 font-bold">
                        {edu.duration}
                      </span>
                    )}
                  </div>

                  <p className="text-sm sm:text-base font-bold text-[#0C0C0C]/90">{edu.degree}</p>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="text-xs uppercase tracking-wider text-[#0C0C0C]/80 font-bold mr-1">
                      {edu.courseworkLabel}:
                    </span>
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded-full border border-[#0C0C0C]/30 bg-[#0C0C0C]/[0.06] px-3 py-1 text-xs sm:text-sm font-semibold text-[#0C0C0C]"
                      >
                        {course}
                      </span>
                    ))}
                  </div>

                  {edu.verificationLink && (
                    <div className="pt-2">
                      <a
                        href={edu.verificationLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#0C0C0C] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0C0C0C] hover:bg-[#0C0C0C] hover:text-white transition-colors"
                      >
                        <span>{edu.verificationLink.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* COMPETITIONS, CLUBS & EXTRACURRICULARS */}
      <div id="activities" className="pt-20 sm:pt-28 md:pt-32">
        <FadeIn delay={0} y={40}>
          <h2
            className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-24"
            style={{ fontSize: 'clamp(2.2rem, 8vw, 110px)' }}
          >
            Beyond Code
          </h2>
        </FadeIn>

        <div className="max-w-5xl mx-auto border-t border-[rgba(12,12,12,0.15)]">
          {ACTIVITIES_DATA.map((activity, i) => (
            <FadeIn key={activity.number} delay={i * 0.1} y={30}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-10 md:gap-16 py-8 sm:py-10 md:py-12 border-b border-[rgba(12,12,12,0.15)]">
                <span
                  className="font-black text-[#0C0C0C] leading-none shrink-0"
                  style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
                >
                  {activity.number}
                </span>

                <div className="flex flex-col gap-2 sm:gap-3">
                  <h3
                    className="font-bold uppercase text-[#0C0C0C] leading-tight"
                    style={{ fontSize: 'clamp(1.1rem, 2.3vw, 2.15rem)' }}
                  >
                    {activity.title}
                  </h3>
                  <p
                    className="font-medium leading-relaxed max-w-2xl text-[#0C0C0C]/90"
                    style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.15rem)' }}
                  >
                    {activity.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
