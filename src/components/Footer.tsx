import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Heart, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative pt-16 pb-12 overflow-hidden border-t border-[#56B8D9]/20 bg-[#05070D]">
      {/* Liquid chrome glow gradient bar */}
      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#56B8D9] to-transparent shadow-[0_0_20px_#56B8D9]" />
      
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-gradient-to-t from-[#2776D2]/15 via-[#7C3AED]/10 to-transparent blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#2776D2] via-[#56B8D9] to-[#7C3AED] p-[1.5px] shadow-[0_0_12px_rgba(86,184,217,0.4)]">
                <div className="w-full h-full bg-[#05070D] rounded-[9px] flex items-center justify-center">
                  <span className="font-orbitron font-bold text-xs text-white">A</span>
                </div>
              </div>
              <span className="font-orbitron font-extrabold text-lg tracking-widest text-white">
                {personal.name}
              </span>
            </div>
            <p className="text-xs font-mono-tech text-[#AAB6CC]">
              {personal.title} // DU South Campus
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-[#0B1426] border border-[#56B8D9]/25 flex items-center justify-center text-[#AAB6CC] hover:text-[#56B8D9] hover:border-[#56B8D9] hover:shadow-[0_0_15px_rgba(86,184,217,0.3)] transition-all"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-[#0B1426] border border-[#56B8D9]/25 flex items-center justify-center text-[#AAB6CC] hover:text-[#56B8D9] hover:border-[#56B8D9] hover:shadow-[0_0_15px_rgba(86,184,217,0.3)] transition-all"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="w-10 h-10 rounded-xl bg-[#0B1426] border border-[#56B8D9]/25 flex items-center justify-center text-[#AAB6CC] hover:text-[#56B8D9] hover:border-[#56B8D9] hover:shadow-[0_0_15px_rgba(86,184,217,0.3)] transition-all"
              aria-label="Email Aryan"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          {/* Back to Top Button */}
          <button
            type="button"
            onClick={scrollToTop}
            className="liquid-glass-btn-secondary flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono-tech tracking-wider uppercase cursor-pointer"
            aria-label="Scroll back to top"
          >
            <span>Top</span>
            <ArrowUp className="w-4 h-4 text-[#56B8D9]" />
          </button>

        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-space text-[#AAB6CC] gap-4">
          <p>
            &copy; {new Date().getFullYear()} MD ARYAN. All rights reserved.
          </p>
          <p className="flex items-center gap-1 font-mono-tech text-[11px]">
            <span>DESIGNED WITH</span>
            <span className="text-[#56B8D9]">LIQUID GLASS</span>
            <span>&amp; 3D ARCHITECTURE</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
