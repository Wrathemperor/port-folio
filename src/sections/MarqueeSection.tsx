import React, { useEffect, useRef, useState } from 'react';
import { 
  Cpu, 
  Code2, 
  Database, 
  Terminal, 
  Cloud, 
  ShieldCheck, 
  Boxes, 
  Workflow, 
  Activity,
  Award
} from 'lucide-react';

interface MarqueeItem {
  name: string;
  category: string;
  badge?: string;
  icon: React.ReactNode;
}

const row1Items: MarqueeItem[] = [
  { name: 'Model Context Protocol (MCP)', category: 'Agentic AI', badge: '16 Tool Endpoints', icon: <Boxes className="w-5 h-5 text-cyan-400" /> },
  { name: 'Claude Code & Codex', category: 'Autonomous Coding', badge: 'Agent Workflows', icon: <Terminal className="w-5 h-5 text-purple-400" /> },
  { name: 'TensorFlow & Keras', category: 'Deep Learning', badge: 'ResNet50V2', icon: <Workflow className="w-5 h-5 text-emerald-400" /> },
  { name: 'Tree-sitter AST Parsing', category: 'Static Analysis', badge: 'Grammar Index', icon: <Code2 className="w-5 h-5 text-blue-400" /> },
  { name: 'Google Antigravity', category: 'Agent Orchestration', badge: 'Tool Calling', icon: <Cpu className="w-5 h-5 text-amber-400" /> },
  { name: 'Docker & GCP Cloud Run', category: 'MLOps Pipeline', badge: 'Sub-50ms Latency', icon: <Cloud className="w-5 h-5 text-rose-400" /> },
  { name: 'Perceptual Hashing (pHash)', category: 'Statistical Matching', badge: 'Cosine/Hamming', icon: <ShieldCheck className="w-5 h-5 text-indigo-400" /> },
  { name: 'Linux CLI & Bash Scripting', category: 'Systems Tooling', badge: 'Git Hooks Automation', icon: <Terminal className="w-5 h-5 text-teal-400" /> },
  { name: 'PostgreSQL & SQLite Graph', category: 'Data Stores', badge: 'Relational Graph', icon: <Database className="w-5 h-5 text-green-400" /> },
];

const row2Items: MarqueeItem[] = [
  { name: 'CodeX-RAY MCP Server', category: 'Featured System', badge: 'AST & 16 Tools', icon: <Code2 className="w-5 h-5 text-purple-400" /> },
  { name: 'Superdesign Orchestrator', category: 'Multi-Agent Suite', badge: 'Targeted Repair', icon: <Workflow className="w-5 h-5 text-amber-400" /> },
  { name: 'HAM10000 Transfer Learning', category: 'Deep Learning', badge: '85.7% Accuracy', icon: <Cpu className="w-5 h-5 text-cyan-400" /> },
  { name: 'Kinetic Armor Service', category: 'MLOps & pHash', badge: 'Cloud Run / NoSQL', icon: <ShieldCheck className="w-5 h-5 text-rose-400" /> },
  { name: 'AWS Solutions Architect SAA-C03', category: 'Cloud Certification', badge: 'Active 2026', icon: <Award className="w-5 h-5 text-yellow-400" /> },
  { name: 'VIT-AP 9.01 CGPA', category: 'Academic Excellence', badge: 'Class of 2027', icon: <Award className="w-5 h-5 text-emerald-400" /> },
  { name: 'Smart Expiry Edge ML', category: 'Mobile Telemetry', badge: 'ML Kit OCR', icon: <Activity className="w-5 h-5 text-blue-400" /> },
  { name: 'Active Equity Trading', category: 'Market Analysis', badge: 'Risk Management', icon: <Activity className="w-5 h-5 text-teal-400" /> },
];

export const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (sectionRef.current) {
            const rect = sectionRef.current.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            // Calculate how far through the viewport the section is
            const distance = (windowHeight - rect.top) * 0.28;
            setScrollOffset(distance);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Repeat items for seamless continuous rendering
  const duplicatedRow1 = [...row1Items, ...row1Items, ...row1Items];
  const duplicatedRow2 = [...row2Items, ...row2Items, ...row2Items];

  return (
    <section 
      ref={sectionRef} 
      className="relative py-20 bg-[#0C0C0C]/50 backdrop-blur-sm overflow-hidden select-none border-y border-[#27272A]/50"
    >
      {/* Background ambient accents */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[300px] bg-purple-950/15 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[300px] bg-cyan-950/15 blur-[120px] pointer-events-none" />

      {/* Row 1: Moves right on scroll */}
      <div className="overflow-hidden py-3">
        <div 
          className="flex gap-5 whitespace-nowrap will-change-transform transition-transform duration-75 ease-out"
          style={{ transform: `translate3d(${-600 + scrollOffset}px, 0, 0)` }}
        >
          {duplicatedRow1.map((item, idx) => (
            <div
              key={`row1-${idx}`}
              className="flex items-center gap-4 px-6 py-4 rounded-2xl bg-[#121214]/90 border border-[#27272A] hover:border-[#BBCCD7] transition-all duration-300 shadow-[0_8px_20px_rgba(0,0,0,0.6)] backdrop-blur-md group shrink-0"
            >
              <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/5 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-white font-medium text-base tracking-tight group-hover:text-[#BBCCD7] transition-colors">
                    {item.name}
                  </h4>
                  {item.badge && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono tracking-wide bg-white/5 border border-white/10 text-[#94A3B8]">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className="text-xs font-mono text-[#646973] uppercase tracking-wider block">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Moves left on scroll */}
      <div className="overflow-hidden py-3 mt-4">
        <div 
          className="flex gap-5 whitespace-nowrap will-change-transform transition-transform duration-75 ease-out"
          style={{ transform: `translate3d(${-scrollOffset}px, 0, 0)` }}
        >
          {duplicatedRow2.map((item, idx) => (
            <div
              key={`row2-${idx}`}
              className="flex items-center gap-4 px-6 py-4 rounded-2xl bg-[#121214]/90 border border-[#27272A] hover:border-[#BBCCD7] transition-all duration-300 shadow-[0_8px_20px_rgba(0,0,0,0.6)] backdrop-blur-md group shrink-0"
            >
              <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/5 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-white font-medium text-base tracking-tight group-hover:text-[#BBCCD7] transition-colors">
                    {item.name}
                  </h4>
                  {item.badge && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono tracking-wide bg-white/5 border border-white/10 text-emerald-400/90">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className="text-xs font-mono text-[#646973] uppercase tracking-wider block">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
