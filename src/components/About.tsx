import React, { useState } from 'react';
import { User, Code2, Cpu, Server, Database } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const FOCUS_AREAS = [
  {
    icon: Code2,
    title: 'Full-Stack Web Development',
    detail: 'JavaScript, HTML5, CSS3, Bootstrap & EJS interfaces',
    accent: 'text-[#56B8D9]',
    border: 'border-[#56B8D9]/25',
  },
  {
    icon: Cpu,
    title: 'AI / ML & NLP',
    detail: 'Python, Scikit-Learn, spaCy & NLTK intelligence pipelines',
    accent: 'text-[#A855F7]',
    border: 'border-[#A855F7]/25',
  },
  {
    icon: Server,
    title: 'Backend & REST APIs',
    detail: 'Node.js, Express.js & Flask scalable server systems',
    accent: 'text-[#56B8D9]',
    border: 'border-[#56B8D9]/25',
  },
  {
    icon: Database,
    title: 'Data & Databases',
    detail: 'MongoDB, Mongoose, SQL, Pandas & NumPy analytics',
    accent: 'text-[#A855F7]',
    border: 'border-[#A855F7]/25',
  },
];

export const About: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <section id="about" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-[#7C3AED]/12 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-[#56B8D9]/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#56B8D9]/10 border border-[#56B8D9]/30 text-xs font-mono-tech text-[#56B8D9] mb-4">
            <User className="w-3.5 h-3.5" />
            <span>ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-orbitron tracking-tight text-white mb-4">
            ARCHITECTING <span className="cyan-violet-gradient">DIGITAL INTELLIGENCE</span>
          </h2>
          <p className="text-sm sm:text-base text-[#AAB6CC] font-space max-w-2xl">
            Passionate software developer and AI/ML enthusiast committed to turning intricate algorithmic challenges into intuitive, scalable digital experiences.
          </p>
        </div>

        {/* Master Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Personal Photo 02 (02-about-sunglasses.webp) with 3D Tilt Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div
              className="relative w-full max-w-[400px] aspect-[4/5] rounded-3xl p-2 bg-gradient-to-tr from-[#2776D2]/40 via-[#7C3AED]/30 to-[#56B8D9]/50 shadow-[0_0_50px_rgba(86,184,217,0.25)] transition-transform duration-200 ease-out cursor-pointer"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `perspective(1000px) rotateY(${mousePos.x * 12}deg) rotateX(${-mousePos.y * 12}deg)`,
              }}
            >
              {/* Glass Frame Container */}
              <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-[#0B1426] border border-white/20">
                <img
                  src={personal.images.about}
                  alt="MD Aryan - About Profile with Futuristic Sunglasses and Digital Globe"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />

                {/* Holographic Sheen Overlay */}
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle at ${mousePos.x * 100 + 50}% ${
                      mousePos.y * 100 + 50
                    }%, rgba(86, 184, 217, 0.25) 0%, transparent 60%)`,
                  }}
                />

                {/* Cyber Corner Decals */}
                <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#56B8D9]" />
                <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#A855F7]" />
                <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#56B8D9]" />
                <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#A855F7]" />

                {/* Floating Spec Badge inside frame */}
                <div className="absolute bottom-4 inset-x-4 liquid-glass-pill py-2.5 px-3 rounded-xl flex items-center justify-between text-xs font-mono-tech">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#56B8D9] animate-pulse" />
                    <span className="text-white font-bold">MD ARYAN</span>
                  </div>
                  <span className="text-[#56B8D9]">M.Sc. INFORMATICS</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio Narrative, Core Focus Areas & Academic Highlights */}
          <div className="lg:col-span-7 flex flex-col gap-6">

            {/* Narrative text */}
            <div className="space-y-4 text-sm sm:text-base text-[#AAB6CC] font-space leading-relaxed">
              <p>
                Hello! I&apos;m <span className="text-white font-semibold">MD Aryan</span>, currently pursuing my <span className="text-[#56B8D9] font-semibold">M.Sc. in Informatics</span> at the esteemed <span className="text-white font-semibold">University of Delhi – South Campus</span>. My foundational training includes a Bachelor of Computer Applications (BCA) from Anugrah Narayan College, Patna, where I developed strong grounding in algorithms, object-oriented design, and database engineering.
              </p>
              <p>
                I specialize in bridging the gap between <span className="text-white font-semibold">full-stack web development</span> and <span className="text-[#A855F7] font-semibold">artificial intelligence</span>. Whether engineering NLP pipelines for ATS resume analyzers, creating automated resume builders, or designing accessible digital literacy software for senior citizens, I focus on software that solves tangible real-world problems.
              </p>
            </div>

            {/* Core Focus Areas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {FOCUS_AREAS.map(({ icon: Icon, title, detail, accent, border }) => (
                <div
                  key={title}
                  className={`liquid-glass-card rounded-2xl p-4 border ${border} flex items-start gap-3.5`}
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <Icon className={`w-5 h-5 ${accent}`} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-orbitron font-bold text-white leading-snug">
                      {title}
                    </h3>
                    <p className="text-xs text-[#AAB6CC] font-space mt-1 leading-relaxed">
                      {detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Metrics Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
              <div className="liquid-glass-card p-3.5 rounded-xl flex flex-col">
                <span className="text-xs font-mono-tech text-[#56B8D9] tracking-wider">EDUCATION</span>
                <span className="text-base font-orbitron font-bold text-white mt-1">DU South Campus</span>
                <span className="text-[11px] text-[#AAB6CC] font-space">M.Sc. Informatics</span>
              </div>

              <div className="liquid-glass-card p-3.5 rounded-xl flex flex-col">
                <span className="text-xs font-mono-tech text-[#A855F7] tracking-wider">FOUNDATION</span>
                <span className="text-base font-orbitron font-bold text-white mt-1">BCA Graduate</span>
                <span className="text-[11px] text-[#AAB6CC] font-space">A.N. College, Patna (69%)</span>
              </div>

              <div className="col-span-2 sm:col-span-1 liquid-glass-card p-3.5 rounded-xl flex flex-col">
                <span className="text-xs font-mono-tech text-[#56B8D9] tracking-wider">PROJECTS</span>
                <span className="text-base font-orbitron font-bold text-white mt-1">3+ Deployed</span>
                <span className="text-[11px] text-[#AAB6CC] font-space">AI &amp; Web Solutions</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
