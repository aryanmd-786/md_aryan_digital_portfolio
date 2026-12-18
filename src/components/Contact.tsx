import React, { useState } from 'react';
import {
  Send,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Download,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { validateContactForm, ContactFormData } from '../utils/rules';

export const Contact: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;

  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateContactForm(formData);

    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }

    setIsSubmitting(true);
    // Simulate real transmission and mailto option
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 700);
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setSubmitted(false);
    setErrors({});
  };

  return (
    <section id="contact" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-r from-[#2776D2]/15 via-[#7C3AED]/20 to-[#56B8D9]/15 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#56B8D9]/10 border border-[#56B8D9]/30 text-xs font-mono-tech text-[#56B8D9] mb-4">
            <Mail className="w-3.5 h-3.5" />
            <span>COMMUNICATION CHANNEL</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-orbitron tracking-tight text-white mb-4">
            LET&apos;S BUILD SOMETHING <span className="cyan-violet-gradient">AMAZING TOGETHER</span>
          </h2>
          <p className="text-sm sm:text-base text-[#AAB6CC] font-space">
            Have a project, idea, or engineering opportunity? I&apos;d love to hear from you. Get in touch directly or dispatch a message below.
          </p>
        </div>

        {/* Master Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          
          {/* Left Column: Direct Info Cards & CV */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            
            <div className="liquid-glass-card p-6 rounded-3xl border border-[#56B8D9]/30 shadow-xl">
              <span className="text-xs font-mono-tech text-[#56B8D9] uppercase tracking-wider mb-4 block">
                // Direct Coordinates:
              </span>

              <div className="space-y-4">
                <a
                  href={`mailto:${personal.email}`}
                  className="flex items-center gap-3.5 text-sm text-[#AAB6CC] hover:text-[#56B8D9] transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#05070D] border border-white/10 flex items-center justify-center text-[#56B8D9] group-hover:border-[#56B8D9] transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono-tech text-[#AAB6CC]">EMAIL</span>
                    <span className="font-space text-white group-hover:text-[#56B8D9]">{personal.email}</span>
                  </div>
                </a>

                <a
                  href={`tel:${personal.phone.replace(/[^0-9+]/g, '')}`}
                  className="flex items-center gap-3.5 text-sm text-[#AAB6CC] hover:text-[#56B8D9] transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#05070D] border border-white/10 flex items-center justify-center text-[#A855F7] group-hover:border-[#A855F7] transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono-tech text-[#AAB6CC]">PHONE</span>
                    <span className="font-space text-white group-hover:text-[#A855F7]">{personal.phone}</span>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 text-sm text-[#AAB6CC]">
                  <div className="w-10 h-10 rounded-xl bg-[#05070D] border border-white/10 flex items-center justify-center text-[#2776D2]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono-tech text-[#AAB6CC]">LOCATION</span>
                    <span className="font-space text-white">{personal.location}</span>
                  </div>
                </div>
              </div>

              {/* Social Profiles */}
              <div className="pt-6 mt-6 border-t border-white/10">
                <span className="text-xs font-mono-tech text-[#AAB6CC] uppercase tracking-wider mb-3 block">
                  Connect on Socials:
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={personal.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#56B8D9] hover:bg-[#56B8D9]/10 text-white flex items-center justify-center gap-2 text-xs font-space transition-all"
                  >
                    <Linkedin className="w-4 h-4 text-[#56B8D9]" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#A855F7] hover:bg-[#A855F7]/10 text-white flex items-center justify-center gap-2 text-xs font-space transition-all"
                  >
                    <Github className="w-4 h-4 text-[#A855F7]" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

              {/* Download CV CTA */}
              <div className="pt-5 mt-5 border-t border-white/10">
                <a
                  href={personal.cvPath}
                  download="MD_Aryan_Resume.pdf"
                  className="liquid-glass-btn-primary w-full py-3 px-4 rounded-xl text-xs font-semibold font-space tracking-wider uppercase flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Curriculum Vitae</span>
                </a>
              </div>

            </div>

          </div>

          {/* Right Column: Validated Interactive Form */}
          <div className="lg:col-span-7">
            <div className="liquid-glass-card p-7 sm:p-9 rounded-3xl border border-[#56B8D9]/30 shadow-2xl">
              
              {submitted ? (
                <div className="text-center py-10 space-y-4 animate-in fade-in zoom-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-[#56B8D9]/20 border border-[#56B8D9] text-[#56B8D9] mx-auto flex items-center justify-center shadow-[0_0_25px_#56B8D9]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold font-orbitron text-white">
                    MESSAGE TRANSMITTED
                  </h3>
                  <p className="text-sm text-[#AAB6CC] font-space max-w-md mx-auto">
                    Thank you, <span className="text-white font-semibold">{formData.name}</span>. Your message has been prepared for dispatch to <span className="text-[#56B8D9]">{personal.email}</span>.
                  </p>

                  <div className="pt-4 flex flex-wrap justify-center gap-3">
                    <a
                      href={`mailto:${personal.email}?subject=${encodeURIComponent(
                        formData.subject || 'Portfolio Inquiry'
                      )}&body=${encodeURIComponent(
                        `From: ${formData.name} (${formData.email})\n\n${formData.message}`
                      )}`}
                      className="liquid-glass-btn-primary px-5 py-2.5 rounded-xl text-xs font-semibold font-space tracking-wide flex items-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>Launch Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="liquid-glass-btn-secondary px-5 py-2.5 rounded-xl text-xs font-medium font-space cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name Field */}
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-mono-tech text-[#AAB6CC] mb-1.5 uppercase">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Alex Hunter"
                        className={`w-full px-4 py-3 rounded-xl bg-[#05070D]/80 border ${
                          errors.name ? 'border-red-500' : 'border-white/10 focus:border-[#56B8D9]'
                        } text-white text-sm font-space focus:outline-none transition-colors`}
                      />
                      {errors.name && (
                        <p className="text-[11px] text-red-400 font-mono-tech mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Email Field */}
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-mono-tech text-[#AAB6CC] mb-1.5 uppercase">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. alex@company.com"
                        className={`w-full px-4 py-3 rounded-xl bg-[#05070D]/80 border ${
                          errors.email ? 'border-red-500' : 'border-white/10 focus:border-[#56B8D9]'
                        } text-white text-sm font-space focus:outline-none transition-colors`}
                      />
                      {errors.email && (
                        <p className="text-[11px] text-red-400 font-mono-tech mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject Field */}
                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-mono-tech text-[#AAB6CC] mb-1.5 uppercase">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. Collaboration on AI/ML or Web Engineering"
                      className="w-full px-4 py-3 rounded-xl bg-[#05070D]/80 border border-white/10 focus:border-[#56B8D9] text-white text-sm font-space focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Message Field */}
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-mono-tech text-[#AAB6CC] mb-1.5 uppercase">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share details regarding your project, inquiry, or software development initiative..."
                      className={`w-full px-4 py-3 rounded-xl bg-[#05070D]/80 border ${
                        errors.message ? 'border-red-500' : 'border-white/10 focus:border-[#56B8D9]'
                      } text-white text-sm font-space focus:outline-none transition-colors resize-none`}
                    />
                    {errors.message && (
                      <p className="text-[11px] text-red-400 font-mono-tech mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="liquid-glass-btn-primary w-full py-3.5 px-6 rounded-xl text-xs sm:text-sm font-semibold font-space tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>TRANSMITTING PACKETS...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Transmit Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
