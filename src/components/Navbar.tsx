import React, { useState, useEffect } from 'react';
import { Download, Menu, X, ArrowUpRight, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Journey', href: '#journey' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pt-4 transition-all duration-300">
      <nav
        aria-label="Main Navigation"
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B1426]/85 backdrop-blur-xl border border-[#56B8D9]/30 shadow-[0_10px_35px_rgba(2,4,10,0.7)] py-3 px-5 sm:px-7'
            : 'bg-[#080D19]/60 backdrop-blur-md border border-[#56B8D9]/20 py-4 px-5 sm:px-7'
        } flex items-center justify-between`}
      >
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="group flex items-center gap-3 cursor-pointer select-none"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#2776D2] via-[#56B8D9] to-[#7C3AED] p-[1.5px] shadow-[0_0_15px_rgba(86,184,217,0.4)]">
            <div className="w-full h-full bg-[#05070D] rounded-[10px] flex items-center justify-center group-hover:bg-transparent transition-colors duration-300">
              <span className="font-orbitron font-bold text-sm tracking-wider text-white">A</span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-orbitron font-extrabold tracking-widest text-sm text-white group-hover:text-[#56B8D9] transition-colors">
              MD ARYAN
            </span>
            <span className="text-[10px] font-mono-tech tracking-wider text-[#AAB6CC]">
              PORTFOLIO // 2026
            </span>
          </div>
        </a>

        {/* Desktop Nav Items */}
        <div className="hidden md:flex items-center gap-1 lg:gap-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative px-3.5 py-1.5 text-xs lg:text-sm font-medium tracking-wide rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'text-[#56B8D9] bg-[#56B8D9]/10 border border-[#56B8D9]/30 shadow-[0_0_12px_rgba(86,184,217,0.25)]'
                    : 'text-[#AAB6CC] hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-gradient-to-r from-[#56B8D9] to-[#A855F7] rounded-full" />
                )}
              </a>
            );
          })}
        </div>

        {/* CTA Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={PORTFOLIO_DATA.personal.cvPath}
            download="MD_Aryan_Resume.pdf"
            className="liquid-glass-btn-primary flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold tracking-wider font-space uppercase"
            aria-label="Download MD Aryan CV"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download CV</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex sm:hidden items-center gap-2">
          <a
            href={PORTFOLIO_DATA.personal.cvPath}
            download="MD_Aryan_Resume.pdf"
            className="p-2 rounded-lg bg-[#56B8D9]/15 border border-[#56B8D9]/30 text-[#56B8D9]"
            aria-label="Download CV"
          >
            <Download className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 focus:outline-none"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#56B8D9]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden mt-2 max-w-7xl mx-auto bg-[#0B1426]/95 backdrop-blur-2xl rounded-2xl border border-[#56B8D9]/30 shadow-2xl p-5 animate-in fade-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium tracking-wide ${
                    isActive
                      ? 'text-[#56B8D9] bg-[#56B8D9]/15 border border-[#56B8D9]/30'
                      : 'text-[#AAB6CC] hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-60" />
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-white/10">
              <a
                href={PORTFOLIO_DATA.personal.cvPath}
                download="MD_Aryan_Resume.pdf"
                className="liquid-glass-btn-primary w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-semibold tracking-wider font-space uppercase"
              >
                <Download className="w-4 h-4" />
                <span>Download CV (PDF)</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
