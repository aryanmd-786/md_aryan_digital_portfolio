import React from 'react';
import {
  Code2,
  Cpu,
  Layers,
  Database,
  ArrowRight,
  Send,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const { personal, technicalBadges } = PORTFOLIO_DATA;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const getBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-4 h-4 text-[#56B8D9]" />;
      case 'Cpu':
        return <Cpu className="w-4 h-4 text-[#A855F7]" />;
      case 'Layers':
        return <Layers className="w-4 h-4 text-[#2776D2]" />;
      case 'Database':
        return <Database className="w-4 h-4 text-[#56B8D9]" />;
      default:
        return <Code2 className="w-4 h-4 text-[#56B8D9]" />;
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center justify-center overflow-hidden"
    >
      {/* Background ambient lighting glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-[#2776D2]/25 via-[#7C3AED]/20 to-[#56B8D9]/15 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-[#56B8D9]/10 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-[#A855F7]/12 blur-[130px] pointer-events-none rounded-full" />

      {/* Futuristic Grid Accent */}
      <div className="absolute inset-0 tech-grid-bg opacity-30 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Top Header Badge */}
        <div className="flex justify-center mb-6">
          <div className="liquid-glass-pill inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono-tech tracking-wider text-[#AAB6CC]">
            <span className="w-2 h-2 rounded-full bg-[#56B8D9] animate-pulse" />
            <span className="text-[#56B8D9] font-semibold">STATUS // AVAILABLE</span>
            <span className="text-white/30">•</span>
            <span>DELHI, INDIA</span>
          </div>
        </div>

        {/* The Master Composition Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          
          {/* Left Column: Branding, Title & CTA */}
          <div className="lg:col-span-5 z-20 text-center lg:text-left flex flex-col items-center lg:items-start order-2 lg:order-1">
            
            {/* Identity Tag */}
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech tracking-widest text-[#56B8D9] uppercase mb-2">
              <span className="text-[#7C3AED] font-bold">//</span>
              <span>ENGINEER • ARCHITECT • PROBLEM SOLVER</span>
            </div>

            {/* Custom Geometric Display Name (Wissam inspiration) */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight font-orbitron mb-3 text-white">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F5F7FF] to-[#CCD9F5] drop-shadow-[0_2px_15px_rgba(255,255,255,0.2)]">
                {personal.name}
              </span>
            </h1>

            {/* Professional Subtitle */}
            <div className="inline-block px-3 py-1 rounded-md bg-[#56B8D9]/10 border border-[#56B8D9]/25 mb-4">
              <p className="font-mono-tech text-xs sm:text-sm font-semibold tracking-wider text-[#56B8D9] uppercase">
                {personal.title}
              </p>
            </div>

            {/* Personal Manifesto */}
            <p className="text-sm sm:text-base text-[#AAB6CC] font-space max-w-xl mb-7 leading-relaxed">
              &ldquo;{personal.shortBio}&rdquo;
            </p>

            {/* CTA Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 w-full mb-8">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="liquid-glass-btn-primary flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold font-space tracking-wide cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="liquid-glass-btn-secondary flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-medium font-space tracking-wide cursor-pointer"
              >
                <span>Get In Touch</span>
                <Send className="w-4 h-4 text-[#56B8D9]" />
              </button>

              <a
                href={personal.cvPath}
                download="MD_Aryan_Resume.pdf"
                className="liquid-glass-btn-secondary flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-medium font-space tracking-wide"
                aria-label="Download CV"
              >
                <Download className="w-4 h-4 text-[#A855F7]" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Social Connection Icons */}
            <div className="flex items-center gap-3">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-[#0B1426] border border-[#56B8D9]/25 flex items-center justify-center text-[#AAB6CC] hover:text-[#56B8D9] hover:border-[#56B8D9]/60 hover:shadow-[0_0_15px_rgba(86,184,217,0.3)] transition-all"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-[#0B1426] border border-[#56B8D9]/25 flex items-center justify-center text-[#AAB6CC] hover:text-[#56B8D9] hover:border-[#56B8D9]/60 hover:shadow-[0_0_15px_rgba(86,184,217,0.3)] transition-all"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="w-10 h-10 rounded-xl bg-[#0B1426] border border-[#56B8D9]/25 flex items-center justify-center text-[#AAB6CC] hover:text-[#56B8D9] hover:border-[#56B8D9]/60 hover:shadow-[0_0_15px_rgba(86,184,217,0.3)] transition-all"
                aria-label="Email Contact"
              >
                <Mail className="w-4 h-4" />
              </a>
              <div className="h-4 w-[1px] bg-white/10 mx-1" />
              <div className="text-[11px] font-mono-tech text-[#AAB6CC]">
                {personal.email}
              </div>
            </div>

          </div>

          {/* Right Center: 3D Typography + Orbital Rings + Real Transparent Portrait + Badges */}
          <div className="lg:col-span-7 relative flex items-center justify-center order-1 lg:order-2 select-none min-h-[460px] sm:min-h-[560px] lg:min-h-[640px]">
            
            {/* Layer 3: Oversized Metallic 3D "PORTFOLIO" Typography Behind Portrait */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none z-0">
              <span className="block font-orbitron font-black text-6xl sm:text-8xl md:text-9xl lg:text-[130px] xl:text-[150px] leading-none tracking-tight chrome-title-3d opacity-90 select-none">
                PORTFOLIO
              </span>
            </div>

            {/* Layer 4: Cyan-Violet Glowing Orbital Rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-5">
              {/* Ring 1 - Large Ellipse */}
              <div className="w-[320px] sm:w-[480px] lg:w-[560px] h-[140px] sm:h-[220px] lg:h-[260px] rounded-[100%] border-2 border-[#56B8D9]/40 shadow-[0_0_35px_rgba(86,184,217,0.35)] rotate-[-18deg] animate-[spin_35s_linear_infinite]" />
              
              {/* Ring 2 - Secondary Violet Ellipse */}
              <div className="absolute w-[300px] sm:w-[440px] lg:w-[520px] h-[160px] sm:h-[240px] lg:h-[280px] rounded-[100%] border border-[#A855F7]/35 shadow-[0_0_30px_rgba(168,85,247,0.3)] rotate-[32deg] animate-[spin_45s_linear_infinite_reverse]" />
              
              {/* Glowing Energy Node on Ring */}
              <div className="absolute top-[28%] right-[18%] w-3 h-3 rounded-full bg-[#56B8D9] shadow-[0_0_20px_#56B8D9,0_0_40px_#2776D2]" />
              <div className="absolute bottom-[26%] left-[16%] w-2.5 h-2.5 rounded-full bg-[#A855F7] shadow-[0_0_20px_#A855F7,0_0_35px_#7C3AED]" />
            </div>

            {/* Layer 5: The Actual Transparent Hero Portrait (01-hero-portrait.png) */}
            <div className="relative z-10 flex justify-center items-end max-w-[360px] sm:max-w-[460px] lg:max-w-[500px]">
              <img
                src={personal.images.hero}
                alt="MD Aryan - Software Developer & AI/ML Enthusiast"
                className="w-full h-auto object-contain drop-shadow-[0_20px_45px_rgba(0,0,0,0.85)] filter contrast-[1.04] brightness-[1.02]"
                loading="eager"
              />
              {/* Grounding bottom gradient fade so portrait integrates smoothly */}
              <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#02040A] via-[#02040A]/70 to-transparent pointer-events-none" />
            </div>

            {/* Layer 6: Floating Technical Glass Badges */}
            <div className="hidden sm:block absolute top-[12%] right-[2%] z-20">
              <div className="liquid-glass-card px-4 py-2.5 rounded-xl flex items-center gap-2.5 shadow-xl hover:scale-105 transition-transform duration-300">
                <Code2 className="w-4 h-4 text-[#56B8D9]" />
                <div className="flex flex-col">
                  <span className="font-mono-tech text-[10px] text-[#AAB6CC]">SPECIALTY</span>
                  <span className="font-orbitron font-bold text-xs tracking-wider text-white">WEB DEV</span>
                </div>
              </div>
            </div>

            <div className="hidden sm:block absolute top-[36%] right-[-1%] z-20">
              <div className="liquid-glass-card px-4 py-2.5 rounded-xl flex items-center gap-2.5 shadow-xl hover:scale-105 transition-transform duration-300">
                <Cpu className="w-4 h-4 text-[#A855F7]" />
                <div className="flex flex-col">
                  <span className="font-mono-tech text-[10px] text-[#AAB6CC]">FOCUS</span>
                  <span className="font-orbitron font-bold text-xs tracking-wider text-[#56B8D9]">AI / ML</span>
                </div>
              </div>
            </div>

            <div className="hidden sm:block absolute bottom-[24%] right-[0%] z-20">
              <div className="liquid-glass-card px-4 py-2.5 rounded-xl flex items-center gap-2.5 shadow-xl hover:scale-105 transition-transform duration-300">
                <Layers className="w-4 h-4 text-[#2776D2]" />
                <div className="flex flex-col">
                  <span className="font-mono-tech text-[10px] text-[#AAB6CC]">ARCHITECTURE</span>
                  <span className="font-orbitron font-bold text-xs tracking-wider text-white">BACKEND</span>
                </div>
              </div>
            </div>

            <div className="hidden sm:block absolute bottom-[8%] right-[4%] z-20">
              <div className="liquid-glass-card px-4 py-2.5 rounded-xl flex items-center gap-2.5 shadow-xl hover:scale-105 transition-transform duration-300">
                <Database className="w-4 h-4 text-[#56B8D9]" />
                <div className="flex flex-col">
                  <span className="font-mono-tech text-[10px] text-[#AAB6CC]">ANALYTICS</span>
                  <span className="font-orbitron font-bold text-xs tracking-wider text-white">DATA SCIENCE</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Mobile Technical Badges Strip (visible on mobile where floating badges are tucked) */}
        <div className="sm:hidden mt-8 grid grid-cols-2 gap-2.5">
          {technicalBadges.map((badge) => (
            <div key={badge.title} className="liquid-glass-card p-3 rounded-xl flex items-center gap-2">
              {getBadgeIcon(badge.icon)}
              <div className="flex flex-col">
                <span className="font-orbitron font-bold text-[11px] text-white tracking-wider">
                  {badge.title}
                </span>
                <span className="text-[10px] font-space text-[#AAB6CC] line-clamp-1">
                  {badge.desc}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
