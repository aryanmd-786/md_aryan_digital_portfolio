import React, { useState } from 'react';
import { Cpu, Terminal, Code, Database, Wrench, Layers, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

type SkillCategory = 'all' | 'programming' | 'aiml' | 'backend' | 'frontend' | 'database' | 'tools';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('all');
  const { skills } = PORTFOLIO_DATA;

  const categories = [
    { id: 'all' as SkillCategory, label: 'All Technologies', icon: Layers },
    { id: 'programming' as SkillCategory, label: 'Languages', icon: Code },
    { id: 'aiml' as SkillCategory, label: 'AI & Data Intelligence', icon: Cpu },
    { id: 'backend' as SkillCategory, label: 'Backend & APIs', icon: Terminal },
    { id: 'frontend' as SkillCategory, label: 'Frontend UI', icon: Layers },
    { id: 'database' as SkillCategory, label: 'Databases & ODM', icon: Database },
    { id: 'tools' as SkillCategory, label: 'Developer Tools', icon: Wrench },
  ];

  const getSkillsToDisplay = () => {
    switch (selectedCategory) {
      case 'programming':
        return skills.programming.map((s) => ({ ...s, cat: 'Language' }));
      case 'aiml':
        return skills.aiml.map((s) => ({ ...s, cat: 'AI / ML' }));
      case 'backend':
        return skills.backend.map((s) => ({ ...s, cat: 'Backend' }));
      case 'frontend':
        return skills.frontend.map((s) => ({ ...s, cat: 'Frontend' }));
      case 'database':
        return skills.database.map((s) => ({ ...s, cat: 'Database' }));
      case 'tools':
        return skills.tools.map((s) => ({ ...s, cat: 'Tools' }));
      case 'all':
      default:
        return [
          ...skills.programming.map((s) => ({ ...s, cat: 'Language' })),
          ...skills.aiml.map((s) => ({ ...s, cat: 'AI / ML' })),
          ...skills.backend.map((s) => ({ ...s, cat: 'Backend' })),
          ...skills.frontend.map((s) => ({ ...s, cat: 'Frontend' })),
          ...skills.database.map((s) => ({ ...s, cat: 'Database' })),
          ...skills.tools.map((s) => ({ ...s, cat: 'Tools' })),
        ];
    }
  };

  const displayedSkills = getSkillsToDisplay();

  return (
    <section id="skills" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#2776D2]/10 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#56B8D9]/10 border border-[#56B8D9]/30 text-xs font-mono-tech text-[#56B8D9] mb-4">
            <Cpu className="w-3.5 h-3.5" />
            <span>TECHNICAL PROFICIENCY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-orbitron tracking-tight text-white mb-4">
            SKILLS & <span className="cyan-violet-gradient">CAPABILITIES</span>
          </h2>
          <p className="text-sm sm:text-base text-[#AAB6CC] font-space">
            A comprehensive overview of core programming languages, machine learning libraries, backend runtimes, and database systems confirmed in academic and professional projects.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium font-space tracking-wide transition-all cursor-pointer ${
                  isSelected
                    ? 'liquid-glass-btn-primary shadow-[0_0_20px_rgba(86,184,217,0.4)]'
                    : 'liquid-glass-card text-[#AAB6CC] hover:text-white hover:border-[#56B8D9]/40'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {displayedSkills.map((skill, index) => (
            <div
              key={`${skill.name}-${index}`}
              className="liquid-glass-card p-5 sm:p-6 rounded-2xl flex flex-col justify-between group hover:translate-y-[-4px] transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono-tech px-2.5 py-1 rounded-md bg-[#56B8D9]/10 border border-[#56B8D9]/25 text-[#56B8D9] uppercase tracking-wider">
                    {skill.cat}
                  </span>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono-tech text-[#AAB6CC]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#56B8D9]" />
                    <span>{skill.level}</span>
                  </div>
                </div>

                <h3 className="text-lg font-bold font-orbitron text-white group-hover:text-[#56B8D9] transition-colors mb-2">
                  {skill.name}
                </h3>

                <p className="text-xs sm:text-sm text-[#AAB6CC] font-space leading-relaxed">
                  {skill.desc}
                </p>
              </div>

              {/* Bottom Subtle Accent Line */}
              <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-[#56B8D9]/20 to-transparent mt-4 group-hover:via-[#56B8D9]/60 transition-colors" />
            </div>
          ))}
        </div>

        {/* Technical Architecture Badge Bar (Wissam inspiration) */}
        <div className="mt-12 liquid-glass-card p-6 rounded-2xl flex flex-wrap items-center justify-around gap-6 border border-[#56B8D9]/25 text-center">
          <div className="flex flex-col items-center">
            <span className="font-orbitron font-extrabold text-xl text-white">PYTHON</span>
            <span className="text-[10px] font-mono-tech text-[#56B8D9] mt-0.5">AI / ML CORE</span>
          </div>
          <div className="w-[1px] h-8 bg-white/10 hidden sm:block" />
          <div className="flex flex-col items-center">
            <span className="font-orbitron font-extrabold text-xl text-white">NODE.JS</span>
            <span className="text-[10px] font-mono-tech text-[#56B8D9] mt-0.5">BACKEND SERVICES</span>
          </div>
          <div className="w-[1px] h-8 bg-white/10 hidden sm:block" />
          <div className="flex flex-col items-center">
            <span className="font-orbitron font-extrabold text-xl text-white">SPACY & NLTK</span>
            <span className="text-[10px] font-mono-tech text-[#A855F7] mt-0.5">NLP PIPELINES</span>
          </div>
          <div className="w-[1px] h-8 bg-white/10 hidden sm:block" />
          <div className="flex flex-col items-center">
            <span className="font-orbitron font-extrabold text-xl text-white">MONGODB & SQL</span>
            <span className="text-[10px] font-mono-tech text-[#56B8D9] mt-0.5">DATA STORAGE</span>
          </div>
        </div>

      </div>
    </section>
  );
};
