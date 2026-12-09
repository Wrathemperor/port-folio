import React from 'react';
import { FadeIn } from '../components/FadeIn';
import { ContactButton } from '../components/ContactButton';
import ProfileCard from '../components/ProfileCard';
import { 
  GraduationCap, 
  Award, 
  Workflow, 
  Cloud, 
  CheckCircle2,
  Sparkles,
  Bot,
  BrainCircuit,
  MapPin
} from 'lucide-react';

export const AboutSection: React.FC = () => {
  const bioSummary = "Final-year B.Tech Computer Science student at VIT-AP (9.01 CGPA) and AWS Certified Solutions Architect experienced in building Model Context Protocol (MCP) servers, multi-agent systems, machine learning models, and MLOps pipelines. Hands-on builder of custom MCP tool-calling endpoints, reusable agent skills, and automated coding workflows using Claude Code, OpenAI Codex, and Google Antigravity. Skilled in training and fine-tuning deep learning models in Python and TensorFlow across Linux, SQL, Git, and Bash environments, with practical personal experience in active stock trading and equity market analysis. Available for a 6-month in-office internship starting January 2027.";

  return (
    <section 
      id="about" 
      className="relative min-h-screen py-24 sm:py-28 px-4 sm:px-8 md:px-12 lg:px-20 bg-transparent flex flex-col items-center justify-center overflow-hidden border-b border-[#27272A]/60"
    >
      {/* 4 Corner Technical Interactive Badges / Decorators */}
      {/* Top Left: MCP & Agent Tooling */}
      <div className="hidden xl:block absolute top-12 left-10 w-72 pointer-events-none">
        <FadeIn x={-80} delay={0.2}>
          <div className="p-5 rounded-2xl bg-[#121214]/80 border border-[#27272A] shadow-2xl backdrop-blur-md">
            <div className="flex items-center gap-3 text-cyan-400 mb-2">
              <Bot className="w-5 h-5" />
              <span className="text-xs font-mono tracking-widest uppercase">MCP & Agentic AI</span>
            </div>
            <p className="text-xs text-[#BBCCD7] font-mono leading-relaxed">
              16 MCP tool-calling endpoints, AST symbol indexing & token optimization.
            </p>
          </div>
        </FadeIn>
      </div>

      {/* Top Right: Deep Learning & MLOps */}
      <div className="hidden xl:block absolute top-12 right-10 w-72 pointer-events-none">
        <FadeIn x={80} delay={0.25}>
          <div className="p-5 rounded-2xl bg-[#121214]/80 border border-[#27272A] shadow-2xl backdrop-blur-md">
            <div className="flex items-center gap-3 text-purple-400 mb-2">
              <BrainCircuit className="w-5 h-5" />
              <span className="text-xs font-mono tracking-widest uppercase">Deep Learning & MLOps</span>
            </div>
            <p className="text-xs text-[#BBCCD7] font-mono leading-relaxed">
              ResNet50V2 transfer learning, pHash matching, Docker & Cloud Run.
            </p>
          </div>
        </FadeIn>
      </div>

      {/* Bottom Left: Multi-Agent Systems */}
      <div className="hidden xl:block absolute bottom-16 left-10 w-72 pointer-events-none">
        <FadeIn x={-80} delay={0.3}>
          <div className="p-5 rounded-2xl bg-[#121214]/80 border border-[#27272A] shadow-2xl backdrop-blur-md">
            <div className="flex items-center gap-3 text-emerald-400 mb-2">
              <Workflow className="w-5 h-5" />
              <span className="text-xs font-mono tracking-widest uppercase">Agentic Workflows</span>
            </div>
            <p className="text-xs text-[#BBCCD7] font-mono leading-relaxed">
              Deterministic evaluation benchmarks & targeted validation repair.
            </p>
          </div>
        </FadeIn>
      </div>

      {/* Bottom Right: Cloud & Accreditations */}
      <div className="hidden xl:block absolute bottom-16 right-10 w-72 pointer-events-none">
        <FadeIn x={80} delay={0.35}>
          <div className="p-5 rounded-2xl bg-[#121214]/80 border border-[#27272A] shadow-2xl backdrop-blur-md">
            <div className="flex items-center gap-3 text-amber-400 mb-2">
              <Cloud className="w-5 h-5" />
              <span className="text-xs font-mono tracking-widest uppercase">AWS SAA-C03</span>
            </div>
            <p className="text-xs text-[#BBCCD7] font-mono leading-relaxed">
              Solutions Architect Associate (Active thru 03/2026) + IBM GenAI.
            </p>
          </div>
        </FadeIn>
      </div>

      {/* Section Heading */}
      <FadeIn y={40} duration={0.8}>
        <div className="text-center mb-10 sm:mb-16">
          <span className="text-xs sm:text-sm font-mono tracking-widest uppercase text-[#94A3B8] block mb-2">
            // PROFILE & ARCHITECTURE
          </span>
          <h2 className="hero-heading text-[12vw] sm:text-[10vw] md:text-[8vw] lg:text-[7.5rem] font-black uppercase tracking-tighter leading-none select-none">
            ABOUT ME
          </h2>
        </div>
      </FadeIn>

      {/* Center Showcase: ProfileCard + Bio Narrative */}
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Interactive React Bits Holographic ProfileCard */}
        <div className="lg:col-span-5 flex justify-center">
          <FadeIn delay={0.2} y={30}>
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-emerald-500/20 rounded-[28px] blur-xl opacity-50 group-hover:opacity-80 transition duration-700 pointer-events-none" />
              <ProfileCard
                name="Anvay Khandagale"
                title="Agentic AI & MLOps Architect"
                handle="Wrathemperor"
                status="Available Jan 2027"
                statusColor="#22c55e"
                contactText="Contact"
                avatarUrl="/avatar.png"
                miniAvatarUrl="/avatar.png"
                holo={0.8}
                glare={0.5}
                tiltStrength={12}
                parallax={8}
                radius={18}
                enableTilt={true}
                intro={true}
                showUserInfo={true}
                theme="dark"
                className="shadow-2xl"
                onContactClick={() => {
                  const el = document.getElementById('contact');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
              />
            </div>
          </FadeIn>
        </div>

        {/* Narrative & Credentials Column */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <FadeIn delay={0.3} y={30}>
            {/* Quick Status Badges */}
            <div className="flex flex-wrap items-center gap-2.5 mb-5 text-xs font-mono">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                6-Month Internship Available Jan 2027
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[#BBCCD7]">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                Hyderabad / Pune, India
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-amber-300">
                <Sparkles className="w-3.5 h-3.5" />
                9.01 CGPA • VIT-AP
              </span>
            </div>

            {/* Professional Summary */}
            <p className="text-base sm:text-lg text-[#D7E2EA] font-light leading-relaxed mb-6">
              {bioSummary}
            </p>

            {/* Core Capability Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/10 text-xs font-mono">
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/30 transition-colors">
                <span className="text-cyan-400 block font-semibold mb-1">// AGENTIC AI & MCP</span>
                <span className="text-[#94A3B8]">Model Context Protocol, Claude Code, Codex, Antigravity & tool calling.</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-purple-500/30 transition-colors">
                <span className="text-purple-400 block font-semibold mb-1">// DEEP LEARNING & ML</span>
                <span className="text-[#94A3B8]">TensorFlow, Keras, ResNet50V2, fine-tuning, stratified evaluation.</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-emerald-500/30 transition-colors">
                <span className="text-emerald-400 block font-semibold mb-1">// MLOPS & CLOUD</span>
                <span className="text-[#94A3B8]">Docker, Linux CLI, Bash, CI/CD hooks, Cloud Run, AWS SAA-C03.</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-amber-500/30 transition-colors">
                <span className="text-amber-400 block font-semibold mb-1">// FINANCE & TRADING</span>
                <span className="text-[#94A3B8]">Active stock & equity trading, order execution, position sizing & risk.</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Core Academic & Certification Highlights Bar */}
      <div id="education" className="w-full max-w-5xl mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Education Item 1 */}
        <FadeIn delay={0.1} y={20}>
          <div className="p-6 rounded-3xl bg-[#121214]/90 border border-[#27272A] hover:border-[#BBCCD7] transition-all duration-300 shadow-xl h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8] mb-3">
                <span className="flex items-center gap-1.5 text-cyan-400">
                  <GraduationCap className="w-4 h-4" /> B.TECH CSE
                </span>
                <span>2023 — 2027</span>
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">
                Vellore Institute of Technology
              </h3>
              <p className="text-xs font-mono text-[#94A3B8] mt-1">VIT-AP • Available Jan 2027</p>
              <div className="mt-4 p-3 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-between">
                <span className="text-xs text-[#BBCCD7]">Current CGPA</span>
                <span className="text-lg font-bold font-mono text-emerald-400">9.01 / 10.0</span>
              </div>
            </div>
            <p className="text-xs text-[#646973] mt-4 font-mono leading-relaxed">
              Coursework: Machine Learning, DSA, Operating Systems (Linux), DBMS (SQL), OOP
            </p>
          </div>
        </FadeIn>

        {/* Education Item 2 */}
        <FadeIn delay={0.2} y={20}>
          <div className="p-6 rounded-3xl bg-[#121214]/90 border border-[#27272A] hover:border-[#BBCCD7] transition-all duration-300 shadow-xl h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8] mb-3">
                <span className="flex items-center gap-1.5 text-purple-400">
                  <Award className="w-4 h-4" /> HIGHER SECONDARY
                </span>
                <span>2021 — 2022</span>
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">
                Dr. Kalmadi Shamarao JC
              </h3>
              <p className="text-xs font-mono text-[#94A3B8] mt-1">Pune, Maharashtra</p>
              <div className="mt-4 grid grid-cols-2 gap-2 text-center">
                <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                  <span className="text-[11px] text-[#BBCCD7] block">Class X</span>
                  <span className="text-base font-bold font-mono text-emerald-400">97.0%</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                  <span className="text-[11px] text-[#BBCCD7] block">Class XII</span>
                  <span className="text-base font-bold font-mono text-white">78.5%</span>
                </div>
              </div>
            </div>
            <p className="text-xs text-[#646973] mt-4 font-mono">
              Strong mathematical, scientific and analytical academic foundation.
            </p>
          </div>
        </FadeIn>

        {/* Certifications Item */}
        <FadeIn delay={0.3} y={20}>
          <div className="p-6 rounded-3xl bg-[#121214]/90 border border-[#27272A] hover:border-[#BBCCD7] transition-all duration-300 shadow-xl h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8] mb-3">
                <span className="flex items-center gap-1.5 text-amber-400">
                  <CheckCircle2 className="w-4 h-4" /> CREDENTIALS
                </span>
                <span className="text-emerald-400">ACTIVE</span>
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">
                AWS Solutions Architect
              </h3>
              <p className="text-xs font-mono text-[#94A3B8] mt-1">Associate (SAA-C03) • Active thru 03/2026</p>
              
              <div className="mt-4 space-y-2 text-xs font-mono">
                <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] text-[#BBCCD7]">
                  <span>Generative AI (IBM watsonx)</span>
                  <span className="text-cyan-400">IBM Certified</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] text-[#BBCCD7]">
                  <span>HackerRank 3-Star</span>
                  <span className="text-emerald-400">Python & SQL</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] text-[#BBCCD7]">
                  <span>AWS Academy Graduate</span>
                  <span className="text-amber-400">Cloud Arch & Found.</span>
                </div>
              </div>
            </div>
            <p className="text-xs text-[#646973] mt-4 font-mono">
              AWS Certified Cloud Architecture, Deep Learning & Systems Design.
            </p>
          </div>
        </FadeIn>
      </div>

      {/* Call to action button */}
      <FadeIn delay={0.4} y={30}>
        <div className="mt-14 flex items-center justify-center">
          <ContactButton label="Let's Collaborate" href="#contact" />
        </div>
      </FadeIn>
    </section>
  );
};
