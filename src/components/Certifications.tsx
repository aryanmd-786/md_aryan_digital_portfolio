import React from 'react';
import { Award, ShieldCheck, CheckCircle2, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Certifications: React.FC = () => {
  const { certifications } = PORTFOLIO_DATA;

  return (
    <section id="certifications" className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#56B8D9]/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#56B8D9]/10 border border-[#56B8D9]/30 text-xs font-mono-tech text-[#56B8D9] mb-4">
            <Award className="w-3.5 h-3.5" />
            <span>VERIFIED CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-orbitron tracking-tight text-white mb-4">
            HONORS & <span className="cyan-violet-gradient">CERTIFICATIONS</span>
          </h2>
          <p className="text-sm sm:text-base text-[#AAB6CC] font-space">
            Industry credentials and specialized training in artificial intelligence, blockchain, database engineering, and full-stack software development.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="liquid-glass-card p-6 rounded-2xl relative group hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#05070D] border border-[#56B8D9]/30 flex items-center justify-center text-[#56B8D9] group-hover:scale-110 group-hover:border-[#56B8D9] transition-all shadow-[0_0_15px_rgba(86,184,217,0.25)]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono-tech px-2.5 py-0.5 rounded-full bg-[#7C3AED]/20 border border-[#7C3AED]/40 text-[#A855F7] font-semibold uppercase">
                    {cert.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold font-orbitron text-white group-hover:text-[#56B8D9] transition-colors mb-2">
                  {cert.title}
                </h3>

                <p className="text-xs font-mono-tech text-[#AAB6CC]">
                  {cert.category}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono-tech text-[#56B8D9]">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Credential</span>
                </div>
                <span className="text-[#AAB6CC]">MD ARYAN</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
