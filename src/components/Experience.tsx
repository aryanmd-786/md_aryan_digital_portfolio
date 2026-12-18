import React from 'react';
import { Briefcase, Calendar, CheckCircle2, Building, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Experience: React.FC = () => {
  const { experiences } = PORTFOLIO_DATA;

  return (
    <section id="experience" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-[#2776D2]/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/3 left-1/4 w-[450px] h-[450px] bg-[#7C3AED]/12 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#56B8D9]/10 border border-[#56B8D9]/30 text-xs font-mono-tech text-[#56B8D9] mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            <span>CAREER TRAJECTORY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-orbitron tracking-tight text-white mb-4">
            PROFESSIONAL <span className="cyan-violet-gradient">EXPERIENCE</span>
          </h2>
          <p className="text-sm sm:text-base text-[#AAB6CC] font-space">
            Practical industry internships delivering artificial intelligence workflows and responsive frontend architectures in collaboration with AICTE and IBM SkillsBuild.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Central glowing vertical timeline track */}
          <div className="absolute top-4 bottom-4 left-4 sm:left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-[#56B8D9] via-[#2776D2] to-[#7C3AED] opacity-40" />

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={exp.id}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Glowing Node */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-6 z-20">
                    <div className="w-6 h-6 rounded-full bg-[#05070D] border-2 border-[#56B8D9] flex items-center justify-center shadow-[0_0_15px_#56B8D9]">
                      <div className="w-2 h-2 rounded-full bg-[#56B8D9] animate-ping" />
                    </div>
                  </div>

                  {/* Card Content Container */}
                  <div className="w-full sm:w-[calc(50%-40px)] pl-12 sm:pl-0">
                    <div className="liquid-glass-card p-6 sm:p-7 rounded-3xl group hover:-translate-y-1 transition-all duration-300">
                      
                      {/* Period Badge & Tag */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[#56B8D9] bg-[#56B8D9]/10 border border-[#56B8D9]/25 px-2.5 py-1 rounded-md">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{exp.period}</span>
                        </span>
                        <span className="text-[11px] font-mono-tech text-[#AAB6CC]">
                          {exp.type}
                        </span>
                      </div>

                      {/* Role & Org */}
                      <h3 className="text-xl font-bold font-orbitron text-white group-hover:text-[#56B8D9] transition-colors mb-1">
                        {exp.role}
                      </h3>
                      
                      <div className="text-xs sm:text-sm font-space text-[#CCD9F5] font-medium flex items-center gap-1.5 mb-2">
                        <Building className="w-4 h-4 text-[#A855F7]" />
                        <span>{exp.organisation}</span>
                      </div>

                      <div className="text-xs font-mono-tech text-[#AAB6CC] mb-4">
                        {exp.collaboration}
                      </div>

                      {/* Responsibilities list */}
                      <div className="space-y-2 mb-5">
                        {exp.responsibilities.map((resp, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#AAB6CC] font-space leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-[#56B8D9] shrink-0 mt-0.5" />
                            <span>{resp}</span>
                          </div>
                        ))}
                      </div>

                      {/* Technologies tags */}
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                        {exp.technologies.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] font-mono-tech px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[#CCD9F5]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
