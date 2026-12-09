import React, { useState } from 'react';
import { FadeIn } from '../components/FadeIn';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  Copy, 
  Check, 
  FileDown, 
  Terminal, 
  ArrowUp
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('anvay220305@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer 
      id="contact" 
      className="relative bg-[#09090B]/85 backdrop-blur-md pt-28 pb-16 px-4 sm:px-8 md:px-14 lg:px-20 border-t border-[#27272A] overflow-hidden select-none"
    >
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-purple-900/10 via-cyan-900/10 to-transparent blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Main CTA Block */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <FadeIn y={30} duration={0.7}>
            <span className="text-xs sm:text-sm font-mono tracking-widest uppercase text-cyan-400 block mb-3">
              // READY FOR IMPACT
            </span>
            <h2 className="hero-heading text-[11vw] sm:text-[9vw] md:text-[7vw] lg:text-[6.5rem] font-black uppercase tracking-tighter leading-tight">
              GET IN TOUCH
            </h2>
            <p className="max-w-2xl mx-auto mt-4 text-base sm:text-lg text-[#BBCCD7] font-light leading-relaxed">
              Seeking a 6-month in-office internship starting January 2027 and high-impact engineering roles in Agentic AI systems, Model Context Protocol (MCP) tooling, Deep Learning, and MLOps architecture.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="mailto:anvay220305@gmail.com"
                className="group relative inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-semibold text-white tracking-wide text-sm uppercase transition-all duration-300 transform hover:scale-[1.03] active:scale-[0.98] outline outline-2 outline-white/20 hover:outline-white/60 outline-offset-2 shadow-[inset_0px_1px_1px_rgba(255,255,255,0.4),0_10px_25px_rgba(147,51,234,0.3)] bg-gradient-to-r from-[#7C3AED] via-[#9333EA] to-[#F97316]"
              >
                <Mail className="w-4 h-4 text-white" />
                <span>anvay220305@gmail.com</span>
              </a>

              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full text-xs font-mono tracking-wider uppercase border border-[#3F3F46] text-[#D7E2EA] hover:border-[#BBCCD7] hover:bg-white/5 transition-all duration-300"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#94A3B8]" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </FadeIn>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 py-12 border-y border-[#27272A]/70">
          {/* Card 1: Direct Contact */}
          <div className="p-6 rounded-3xl bg-[#121214] border border-[#27272A]">
            <span className="text-xs font-mono text-[#646973] uppercase tracking-wider block mb-2">Direct Contact</span>
            <div className="space-y-1.5 font-mono text-xs sm:text-sm text-[#D7E2EA]">
              <p className="flex items-center gap-2 text-white font-medium">
                <Mail className="w-3.5 h-3.5 text-purple-400" /> anvay220305@gmail.com
              </p>
              <p className="flex items-center gap-2 text-[#94A3B8]">
                <Phone className="w-3.5 h-3.5 text-emerald-400" /> +91 9822745998
              </p>
            </div>
          </div>

          {/* Card 2: Locations */}
          <div className="p-6 rounded-3xl bg-[#121214] border border-[#27272A]">
            <span className="text-xs font-mono text-[#646973] uppercase tracking-wider block mb-2">Locations</span>
            <div className="font-mono text-xs sm:text-sm text-[#D7E2EA] space-y-1">
              <p className="flex items-center gap-2 text-white">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" /> Hyderabad / Pune, India
              </p>
              <p className="text-xs text-[#94A3B8]">VIT-AP University, AP</p>
            </div>
          </div>

          {/* Card 3: Social & Code Repos */}
          <div className="p-6 rounded-3xl bg-[#121214] border border-[#27272A]">
            <span className="text-xs font-mono text-[#646973] uppercase tracking-wider block mb-2">Profiles</span>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/Wrathemperor"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#BBCCD7] hover:bg-white/10 text-white transition-all"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/anvay-khandagale-17a816292"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#BBCCD7] hover:bg-white/10 text-white transition-all"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#" /* Placeholder for resume download */
                onClick={(e) => {
                  if (e.currentTarget.getAttribute('href') === '#') {
                    e.preventDefault();
                    alert('Resume placeholder. Link can be added anytime.');
                  }
                }}
                className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#BBCCD7] hover:bg-white/10 text-white transition-all flex items-center gap-1.5 text-xs font-mono"
                title="Download Resume"
              >
                <FileDown className="w-4 h-4" />
                <span>RESUME</span>
              </a>
            </div>
          </div>

          {/* Card 4: Target Roles */}
          <div className="p-6 rounded-3xl bg-[#121214] border border-[#27272A]">
            <span className="text-xs font-mono text-[#646973] uppercase tracking-wider block mb-2">Target Roles</span>
            <p className="text-xs font-mono text-emerald-400 font-semibold">
              6-Month Internship (Jan 2027)
            </p>
            <p className="text-xs font-mono text-[#94A3B8] mt-1">
              Agentic AI, MCP Tooling & MLOps Pipelines
            </p>
          </div>
        </div>

        {/* Bottom Sub-Footer */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#646973]">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#BBCCD7]" />
            <span>© 2026 Anvay Khandagale. Built with Vite, React, TypeScript, Tailwind CSS & Framer Motion.</span>
          </div>

          <button
            onClick={scrollToTop}
            className="group flex items-center gap-1.5 text-[#BBCCD7] hover:text-white transition-colors"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </footer>
  );
};
