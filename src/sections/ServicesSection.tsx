import React from 'react';
import { FadeIn } from '../components/FadeIn';
import { ArrowUpRight, Bot, BrainCircuit, Terminal, Database, TrendingUp } from 'lucide-react';

interface DomainItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  technologies: string[];
  icon: React.ReactNode;
}

const domains: DomainItem[] = [
  {
    id: '01',
    title: 'Agentic AI & MCP Tooling',
    tagline: 'MODEL CONTEXT PROTOCOL, MULTI-AGENT SYSTEMS & SKILLS',
    description:
      'Designing and building custom Model Context Protocol (MCP) servers, tool-calling endpoints, and multi-agent workflow systems. Harnessing Claude Code, OpenAI Codex, and Google Antigravity to automate developer workflows, optimize AST symbol lookups, and cut token usage.',
    technologies: ['Model Context Protocol (MCP)', 'Claude Code', 'Codex & Antigravity', 'Multi-Agent Systems', 'Tool Calling', 'RAG'],
    icon: <Bot className="w-6 h-6 text-[#0C0C0C]" />,
  },
  {
    id: '02',
    title: 'Deep Learning & Statistical Models',
    tagline: 'TENSORFLOW, RESNET50V2, FINE-TUNING & TF-IDF',
    description:
      'Training and fine-tuning convolutional neural networks and transfer learning architectures (ResNet50V2) on large-scale datasets. Implementing stratified sampling, data augmentation, hyperparameter tuning, TF-IDF ranking, and perceptual hashing (pHash) algorithms.',
    technologies: ['TensorFlow & Keras', 'ResNet50V2', 'Transfer Learning', 'TF-IDF Scoring', 'pHash Matching', 'NumPy / Pandas'],
    icon: <BrainCircuit className="w-6 h-6 text-[#0C0C0C]" />,
  },
  {
    id: '03',
    title: 'MLOps, Linux & Cloud Systems',
    tagline: 'DOCKER, CLOUD RUN, BASH AUTOMATION & AWS SAA-C03',
    description:
      'Productionizing ML services with Docker containerization, sub-50ms query latencies, and serverless deployment on GCP Cloud Run. Building automated Git post-commit hooks and debounced file-watchers across Linux environments, backed by AWS Solutions Architect certification.',
    technologies: ['Docker', 'Linux CLI / Bash', 'Git Hooks & CI/CD', 'GCP Cloud Run', 'AWS SAA-C03 (EC2, S3, IAM)', 'Model Monitoring'],
    icon: <Terminal className="w-6 h-6 text-[#0C0C0C]" />,
  },
  {
    id: '04',
    title: 'Full-Stack Languages & Data Architecture',
    tagline: 'PYTHON, TYPESCRIPT, C/C++, SQL & FIRESTORE',
    description:
      'Engineering robust backends, static analysis engines, and interactive web/mobile frontends. Architecting high-performance schemas across PostgreSQL, SQLite, MySQL, and Firestore NoSQL with clean type-safe contracts.',
    technologies: ['Python', 'TypeScript / Node.js', 'PostgreSQL / SQLite', 'C / C++', 'Java', 'Firestore NoSQL', 'React'],
    icon: <Database className="w-6 h-6 text-[#0C0C0C]" />,
  },
  {
    id: '05',
    title: 'Finance & Equity Trading Mechanics',
    tagline: 'ACTIVE STOCK TRADING, MARKET ANALYSIS & RISK SIZING',
    description:
      'Hands-on experience in active stock trading, order execution dynamics, and equity market research. Applying technical and fundamental market analysis, quantitative indicators, position sizing, and disciplined risk management frameworks.',
    technologies: ['Active Equity Trading', 'Order Execution', 'Technical Analysis', 'Fundamental Screening', 'Position Sizing', 'Risk Control'],
    icon: <TrendingUp className="w-6 h-6 text-[#0C0C0C]" />,
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section 
      id="competencies" 
      className="relative bg-white text-[#0C0C0C] rounded-t-[50px] sm:rounded-t-[70px] pt-24 pb-28 px-4 sm:px-8 md:px-14 lg:px-20 z-10 transition-all select-none"
    >
      {/* Top Header */}
      <div className="max-w-6xl mx-auto mb-16 sm:mb-20">
        <FadeIn y={30} duration={0.7}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/10 pb-8">
            <div>
              <span className="text-xs sm:text-sm font-mono tracking-widest uppercase text-[#52525B] block mb-2">
                // TECHNICAL CAPABILITIES & DOMAINS
              </span>
              <h2 className="text-[11vw] sm:text-[9vw] md:text-[7vw] lg:text-[6.5rem] font-black uppercase tracking-tighter leading-none text-[#0C0C0C]">
                DOMAINS
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-[#52525B] font-light leading-relaxed">
              Specialized engineering competencies across Model Context Protocol tooling, deep learning pipelines, MLOps, Linux systems, and market analysis.
            </p>
          </div>
        </FadeIn>
      </div>

      {/* 5 Service Rows */}
      <div className="max-w-6xl mx-auto divide-y divide-black/10">
        {domains.map((domain, index) => (
          <FadeIn key={domain.id} delay={index * 0.1} y={30}>
            <div className="group py-12 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start transition-colors duration-300 hover:bg-black/[0.015] px-2 sm:px-4 rounded-3xl">
              {/* Left Column: Number & Icon */}
              <div className="lg:col-span-3 flex items-center gap-5">
                <span className="text-4xl sm:text-5xl font-mono font-bold tracking-tighter text-[#A1A1AA] group-hover:text-[#0C0C0C] transition-colors">
                  {domain.id}
                </span>
                <div className="p-3 rounded-2xl bg-black/5 group-hover:bg-black/10 transition-colors">
                  {domain.icon}
                </div>
              </div>

              {/* Middle Column: Title & Description */}
              <div className="lg:col-span-6 space-y-3">
                <span className="text-xs font-mono tracking-wider uppercase text-[#71717A] block">
                  {domain.tagline}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0C0C0C] group-hover:translate-x-1 transition-transform duration-300">
                  {domain.title}
                </h3>
                <p className="text-sm sm:text-base text-[#52525B] font-light leading-relaxed">
                  {domain.description}
                </p>
              </div>

              {/* Right Column: Technology Tags & Indicator */}
              <div className="lg:col-span-3 flex flex-col justify-between h-full gap-4 pt-2">
                <div className="flex flex-wrap gap-2">
                  {domain.technologies.map((tech) => (
                    <span 
                      key={tech} 
                      className="px-2.5 py-1 rounded-full text-xs font-mono bg-black/5 border border-black/10 text-[#3F3F46]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="hidden lg:flex items-center justify-end text-black/30 group-hover:text-[#0C0C0C] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">
                  <ArrowUpRight className="w-6 h-6" />
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};
