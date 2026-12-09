import React, { useState } from 'react';
import { ContactButton } from '../components/ContactButton';
import { Magnet } from '../components/Magnet';
import { FadeIn } from '../components/FadeIn';
import { 
  Github, 
  Linkedin, 
  FileDown, 
  Terminal, 
  Cpu, 
  Binary, 
  Layers, 
  Menu, 
  X,
  Code2
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <section className="relative min-h-screen flex flex-col justify-between px-4 sm:px-8 md:px-12 lg:px-16 pt-6 pb-10 sm:pb-14 bg-transparent overflow-hidden select-none">
      {/* Background ambient lighting effects */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[700px] sm:w-[1000px] h-[400px] bg-gradient-to-b from-[#646973]/20 via-[#3B82F6]/5 to-transparent blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[350px] bg-[#9333EA]/10 blur-[160px] pointer-events-none -z-10" />
      
      {/* Navigation Bar */}
      <FadeIn y={-20} duration={0.6} delay={0.1}>
        <header className="relative z-50 flex items-center justify-between border-b border-[#27272A]/70 pb-5">
          {/* Brand identity */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1E2024] to-[#121214] border border-[#3F3F46] flex items-center justify-center text-[#BBCCD7] group-hover:border-[#BBCCD7] transition-all duration-300 shadow-md">
              <Terminal className="w-5 h-5 text-[#BBCCD7] group-hover:text-white transition-colors" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight text-white block group-hover:text-[#BBCCD7] transition-colors">
                ANVAY KHANDAGALE
              </span>
              <span className="text-[11px] font-mono tracking-widest text-[#94A3B8] block -mt-1">
                AGENTIC AI & MLOPS ARCHITECT
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm uppercase tracking-wider text-[#A1A1AA] font-medium">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#competencies" className="hover:text-white transition-colors">Expertise</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#education" className="hover:text-white transition-colors">Education</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </nav>

          {/* Action Links & Socials */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Download Resume Button (Empty href placeholder for user to add link later) */}
            <a
              href="#" /* USER ACTION: Add your resume file URL or /resume.pdf path here */
              onClick={(e) => {
                if (e.currentTarget.getAttribute('href') === '#') {
                  e.preventDefault();
                  alert('Resume download link placeholder. Please add your resume link in HeroSection.tsx');
                }
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono tracking-wider border border-[#3F3F46] text-[#D7E2EA] hover:border-[#BBCCD7] hover:bg-white/5 transition-all duration-200"
              title="Download Resume (Link placeholder)"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>RESUME</span>
            </a>

            {/* GitHub Profile */}
            <a
              href="https://github.com/Wrathemperor"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-[#3F3F46] flex items-center justify-center text-[#A1A1AA] hover:text-white hover:border-[#BBCCD7] hover:bg-white/5 transition-all duration-200"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>

            {/* LinkedIn Profile */}
            <a
              href="https://linkedin.com/in/anvay-khandagale-17a816292"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-[#3F3F46] flex items-center justify-center text-[#A1A1AA] hover:text-white hover:border-[#BBCCD7] hover:bg-white/5 transition-all duration-200"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-white/80 hover:text-white"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </header>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 p-5 rounded-2xl bg-[#121214] border border-[#27272A] flex flex-col gap-4 text-sm uppercase tracking-wider text-[#D7E2EA]">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">About</a>
            <a href="#competencies" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Expertise</a>
            <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Projects</a>
            <a href="#education" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Education</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Contact</a>
            <div className="pt-3 border-t border-[#27272A] flex items-center gap-4">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  alert('Resume placeholder. Link can be added anytime.');
                }}
                className="inline-flex items-center gap-2 text-xs font-mono text-[#BBCCD7]"
              >
                <FileDown className="w-4 h-4" /> RESUME
              </a>
              <a href="https://github.com/Wrathemperor" target="_blank" rel="noopener noreferrer" className="text-xs font-mono text-[#BBCCD7]">
                GITHUB
              </a>
              <a href="https://linkedin.com/in/anvay-khandagale-17a816292" target="_blank" rel="noopener noreferrer" className="text-xs font-mono text-[#BBCCD7]">
                LINKEDIN
              </a>
            </div>
          </div>
        )}
      </FadeIn>

      {/* Hero Center Content */}
      <div className="relative my-auto py-12 sm:py-16 flex flex-col items-center justify-center text-center">
        {/* Subtitle Tagline */}
        <FadeIn delay={0.2} y={20}>
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[#BBCCD7] text-xs sm:text-sm font-mono tracking-widest uppercase mb-4 sm:mb-6 shadow-inner">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>MODEL CONTEXT PROTOCOL (MCP) • MULTI-AGENT SYSTEMS • DEEP LEARNING & MLOPS</span>
          </div>
        </FadeIn>

        {/* Massive Hero Heading */}
        <FadeIn delay={0.3} y={40} duration={0.85}>
          <h1 className="hero-heading text-[14vw] sm:text-[15.5vw] md:text-[16.5vw] lg:text-[17.2vw] font-black tracking-tighter leading-[0.88] uppercase select-none transition-transform">
            HI, I'M ANVAY
          </h1>
        </FadeIn>

        {/* Magnetic Interactive Systems Node / 3D Architecture Centerpiece */}
        <div className="mt-6 sm:mt-8 z-20">
          <Magnet padding={180} strength={3.5}>
            <div className="cursor-pointer group relative p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#18181B]/90 to-[#0F0F11]/90 border border-[#3F3F46]/80 hover:border-[#BBCCD7] shadow-[0_20px_50px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.15)] transition-all duration-300 backdrop-blur-xl max-w-sm sm:max-w-md w-full">
              {/* Subtle top indicator bar */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10 text-xs font-mono text-[#94A3B8]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                  <span className="ml-1 text-white/70">mcp_agentic_pipeline.ts</span>
                </div>
                <span className="text-emerald-400 font-semibold">9.01 CGPA</span>
              </div>

              {/* Interactive pipeline graphics */}
              <div className="mt-4 space-y-2.5 text-left font-mono text-xs sm:text-[13px]">
                <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5 group-hover:border-[#BBCCD7]/30 transition-colors">
                  <span className="flex items-center gap-2 text-[#BBCCD7]">
                    <Code2 className="w-4 h-4 text-purple-400" />
                    <span>MCP Server & AST</span>
                  </span>
                  <span className="text-[#646973] text-[11px]">16 Endpoints</span>
                </div>
                
                <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5 group-hover:border-[#BBCCD7]/30 transition-colors">
                  <span className="flex items-center gap-2 text-[#BBCCD7]">
                    <Layers className="w-4 h-4 text-cyan-400" />
                    <span>Multi-Agent Benchmark</span>
                  </span>
                  <span className="text-[#646973] text-[11px]">Targeted Repair</span>
                </div>

                <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5 group-hover:border-[#BBCCD7]/30 transition-colors">
                  <span className="flex items-center gap-2 text-[#BBCCD7]">
                    <Cpu className="w-4 h-4 text-emerald-400" />
                    <span>Deep Learning & MLOps</span>
                  </span>
                  <span className="text-emerald-400/90 text-[11px]">Docker / Cloud Run</span>
                </div>
              </div>

              {/* Cursor tracking prompt */}
              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-[#646973]">
                <span className="flex items-center gap-1.5">
                  <Binary className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Claude & Antigravity</span>
                </span>
                <span className="text-emerald-400 font-semibold group-hover:text-white transition-colors">Internship Jan '27</span>
              </div>
            </div>
          </Magnet>
        </div>
      </div>

      {/* Hero Bottom Bar */}
      <FadeIn delay={0.5} y={30}>
        <div className="relative z-20 flex flex-col sm:flex-row items-center sm:items-end justify-between gap-6 pt-6 border-t border-[#27272A]/70">
          <div className="max-w-xl text-center sm:text-left">
            <p className="text-sm sm:text-base text-[#BBCCD7] leading-relaxed font-light">
              <strong className="text-white font-medium">Anvay Khandagale</strong> is a final-year Computer Science undergraduate (VIT-AP, 9.01 CGPA) and AWS Certified Solutions Architect specializing in Model Context Protocol (MCP) servers, multi-agent systems, deep learning pipelines, and MLOps. Available for a 6-month in-office internship starting January 2027.
            </p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-3 text-xs font-mono text-[#94A3B8]">
              <span className="px-2.5 py-1 rounded bg-[#18181B] border border-[#27272A] text-cyan-300">Hyderabad / Pune, India</span>
              <span className="px-2.5 py-1 rounded bg-[#18181B] border border-[#27272A]">AWS SAA-C03 Certified</span>
              <span className="px-2.5 py-1 rounded bg-[#18181B] border border-[#27272A] text-emerald-400">+91 9822745998</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <ContactButton label="Contact Me" href="#contact" />
          </div>
        </div>
      </FadeIn>
    </section>
  );
};
