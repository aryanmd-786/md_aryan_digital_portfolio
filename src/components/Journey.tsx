import React from 'react';
import { GraduationCap, Award, BookOpen, MapPin, Calendar, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Journey: React.FC = () => {
  const { education, personal } = PORTFOLIO_DATA;

  return (
    <section id="journey" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-10 w-[550px] h-[550px] bg-[#56B8D9]/10 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#7C3AED]/12 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#56B8D9]/10 border border-[#56B8D9]/30 text-xs font-mono-tech text-[#56B8D9] mb-4">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC FOUNDATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-orbitron tracking-tight text-white mb-4">
            EDUCATION & <span className="cyan-violet-gradient">JOURNEY</span>
          </h2>
          <p className="text-sm sm:text-base text-[#AAB6CC] font-space">
            A continuous quest for computing excellence, from foundational sciences to advanced informatics and machine intelligence research at the University of Delhi.
          </p>
        </div>

        {/* Master Two-Column Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Personal Photo 03 (03-journey-laptop.png) in Presentation Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[420px] rounded-3xl p-2 bg-gradient-to-tr from-[#2776D2]/40 via-[#7C3AED]/30 to-[#56B8D9]/50 shadow-[0_0_50px_rgba(86,184,217,0.25)]">
              
              <div className="relative w-full rounded-[22px] overflow-hidden bg-[#0B1426] border border-white/20 aspect-[4/3] sm:aspect-[16/11]">
                <img
                  src={personal.images.journey}
                  alt="MD Aryan - Presentation Stage with Keynote Laptop"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />

                {/* Subtle cyber scanlines */}
                <div className="absolute inset-0 scanline-overlay pointer-events-none" />

                {/* Cyber Corner Decals */}
                <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#56B8D9]" />
                <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#A855F7]" />
                <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#56B8D9]" />
                <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#A855F7]" />

                {/* Floating stage badge */}
                <div className="absolute bottom-3 inset-x-3 liquid-glass-pill py-2 px-3 rounded-xl flex items-center justify-between text-xs font-mono-tech">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#56B8D9] animate-pulse" />
                    <span className="text-white font-bold">KEYNOTE STAGE</span>
                  </div>
                  <span className="text-[#56B8D9]">UNIVERSITY OF DELHI</span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Educational Milestones */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {education.map((edu, idx) => (
              <div
                key={edu.id}
                className="liquid-glass-card p-6 sm:p-7 rounded-2xl relative group hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-mono-tech text-[#56B8D9] bg-[#56B8D9]/10 border border-[#56B8D9]/25 px-2.5 py-0.5 rounded-md flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{edu.period}</span>
                  </span>

                  {edu.score && (
                    <span className="text-xs font-mono-tech text-[#A855F7] bg-[#A855F7]/10 border border-[#A855F7]/30 px-2.5 py-0.5 rounded-md font-bold">
                      SCORE: {edu.score}
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold font-orbitron text-white group-hover:text-[#56B8D9] transition-colors mb-1">
                  {edu.degree}
                </h3>

                <div className="text-sm font-space text-[#CCD9F5] font-semibold mb-1">
                  {edu.institution}
                </div>

                {edu.campus && (
                  <div className="text-xs font-mono-tech text-[#AAB6CC] flex items-center gap-1.5 mb-3">
                    <MapPin className="w-3.5 h-3.5 text-[#56B8D9]" />
                    <span>{edu.campus}</span>
                  </div>
                )}

                <p className="text-xs sm:text-sm text-[#AAB6CC] font-space leading-relaxed">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
