import React, { useState } from 'react';
import {
  FolderGit2,
  ExternalLink,
  Github,
  CheckCircle,
  X,
  Sparkles,
  ArrowRight,
  Layers,
  Cpu,
  HeartHandshake,
  FileText,
} from 'lucide-react';
import { PORTFOLIO_DATA, Project } from '../data/portfolioData';

export const Projects: React.FC = () => {
  const { projects } = PORTFOLIO_DATA;
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const getProjectIcon = (category: string) => {
    switch (category) {
      case 'AI / ML':
        return <Cpu className="w-5 h-5 text-[#56B8D9]" />;
      case 'Web Platform':
        return <HeartHandshake className="w-5 h-5 text-[#A855F7]" />;
      case 'Full Stack':
        return <FileText className="w-5 h-5 text-[#2776D2]" />;
      default:
        return <Layers className="w-5 h-5 text-[#56B8D9]" />;
    }
  };

  return (
    <section id="projects" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-[#56B8D9]/10 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#7C3AED]/12 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#56B8D9]/10 border border-[#56B8D9]/30 text-xs font-mono-tech text-[#56B8D9] mb-4">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>FEATURED IMPLEMENTATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-orbitron tracking-tight text-white mb-4">
            ENGINEERED <span className="cyan-violet-gradient">PROJECTS</span>
          </h2>
          <p className="text-sm sm:text-base text-[#AAB6CC] font-space">
            Signature software solutions spanning artificial intelligence, assistive digital literacy, and automated document generation.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className="liquid-glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between group hover:-translate-y-2 transition-all duration-300 relative overflow-hidden"
            >
              {/* Subtle card top glow */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#56B8D9]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div>
                {/* Header info */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#05070D] border border-[#56B8D9]/30 flex items-center justify-center shadow-[0_0_15px_rgba(86,184,217,0.25)]">
                    {getProjectIcon(proj.category)}
                  </div>
                  <span className="text-[10px] font-mono-tech px-2.5 py-1 rounded-md bg-[#56B8D9]/10 border border-[#56B8D9]/25 text-[#56B8D9] uppercase tracking-wider font-semibold">
                    {proj.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold font-orbitron text-white group-hover:text-[#56B8D9] transition-colors mb-2">
                  {proj.title}
                </h3>
                
                <p className="text-xs font-mono-tech text-[#A855F7] mb-3">
                  {proj.subtitle}
                </p>

                <p className="text-sm text-[#AAB6CC] font-space leading-relaxed mb-6">
                  {proj.description}
                </p>

                {/* Key Features List */}
                <div className="space-y-2 mb-6">
                  {proj.features.slice(0, 3).map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#CCD9F5] font-space">
                      <CheckCircle className="w-3.5 h-3.5 text-[#56B8D9] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {proj.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono-tech px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-[#AAB6CC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(proj)}
                  className="liquid-glass-btn-secondary flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold font-space tracking-wide flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                {proj.githubUrl && (
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-[#56B8D9]/20 border border-white/10 hover:border-[#56B8D9]/40 text-[#AAB6CC] hover:text-[#56B8D9] transition-colors"
                    aria-label={`GitHub Repository for ${proj.title}`}
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Modal Window for Case Study / Detailed Architecture */}
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <div className="relative w-full max-w-2xl bg-[#080D19] border border-[#56B8D9]/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_60px_rgba(86,184,217,0.3)] max-h-[90vh] overflow-y-auto">
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[#AAB6CC] hover:text-white transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="flex items-center gap-2 text-xs font-mono-tech text-[#56B8D9] mb-2 uppercase">
                <span>CASE STUDY // SYSTEM OVERVIEW</span>
              </div>
              <h3 id="modal-project-title" className="text-2xl sm:text-3xl font-black font-orbitron text-white mb-1">
                {selectedProject.title}
              </h3>
              <p className="text-xs sm:text-sm font-mono-tech text-[#A855F7] mb-4">
                {selectedProject.subtitle}
              </p>

              {/* Description */}
              <p className="text-sm text-[#AAB6CC] font-space leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              {/* System Architecture Blueprint */}
              {selectedProject.architecture && (
                <div className="mb-6 p-4 rounded-2xl bg-[#05070D] border border-white/10">
                  <div className="text-xs font-mono-tech text-[#56B8D9] uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Layers className="w-4 h-4" />
                    <span>System Architecture Blueprint:</span>
                  </div>
                  <div className="space-y-2">
                    {selectedProject.architecture.map((arch, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-[#CCD9F5] font-mono-tech">
                        <span className="text-[#56B8D9] font-bold">0{idx + 1}.</span>
                        <span>{arch}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Core Features */}
              <div className="mb-6">
                <div className="text-xs font-mono-tech text-white uppercase tracking-wider mb-2 font-bold">
                  Key Capabilities:
                </div>
                <div className="space-y-2">
                  {selectedProject.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#AAB6CC] font-space">
                      <CheckCircle className="w-4 h-4 text-[#56B8D9] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats Grid */}
              {selectedProject.stats && (
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {selectedProject.stats.map((st, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-[#0B1426] border border-[#56B8D9]/20 text-center">
                      <div className="text-[10px] font-mono-tech text-[#AAB6CC] uppercase">{st.label}</div>
                      <div className="text-sm sm:text-base font-orbitron font-bold text-white mt-1">{st.value}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Footer Actions */}
              <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.technologies.map((t) => (
                    <span key={t} className="text-[10px] font-mono-tech px-2 py-0.5 rounded bg-white/5 text-[#AAB6CC]">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="liquid-glass-btn-primary flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold font-space"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="liquid-glass-btn-secondary px-4 py-2 rounded-xl text-xs font-medium font-space cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
