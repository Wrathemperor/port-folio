import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GithubLinkButton } from '../components/GithubLinkButton';
import { LiveProjectButton } from '../components/LiveProjectButton';
import { FadeIn } from '../components/FadeIn';
import { Check } from 'lucide-react';

interface ProjectData {
  number: string;
  title: string;
  category: string;
  subtitle: string;
  description: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  bulletPoints: string[];
  codePreview: {
    filename: string;
    snippet: string[];
  };
  liveUrl?: string;
  githubUrl?: string;
}

const projects: ProjectData[] = [
  {
    number: '01',
    title: 'CodeX-RAY',
    category: 'MCP SERVER & AGENTIC TOOLING',
    subtitle: 'Model Context Protocol (MCP) Server & Code Knowledge Graph Engine',
    description:
      'Built a local static analysis engine and Model Context Protocol (MCP) server that parses source repositories into Abstract Syntax Trees (ASTs) with Tree-sitter and stores functions, classes, and call graphs in SQLite for deep agentic queryability.',
    stack: ['TypeScript', 'Node.js', 'Tree-sitter', 'SQLite', 'Bash/Git Hooks', 'MCP Protocol'],
    metrics: [
      { label: 'MCP Endpoints', value: '16 Tool Calls' },
      { label: 'Token Reduction', value: '> 30% Saved' },
      { label: 'Sync Pipeline', value: '300ms Debounce' },
    ],
    bulletPoints: [
      'Built a local static analysis engine and Model Context Protocol (MCP) server that parses source repositories into ASTs with Tree-sitter and stores symbols in SQLite.',
      'Implemented 16 MCP tool-calling endpoints with hybrid TF-IDF statistical ranking and call-graph queries so Claude Code and coding agents inspect symbols directly and cut token usage by > 30%.',
      'Configured Bash Git post-commit hooks and a 300ms debounced file-watcher pipeline on Linux to update the local SQLite graph index automatically without a background daemon.',
    ],
    codePreview: {
      filename: 'codexray_mcp_server.ts',
      snippet: [
        '// Model Context Protocol (MCP) Tool Calling Handler',
        'server.setRequestHandler(ListToolsRequestSchema, async () => ({',
        '  tools: [AST_SYMBOL_LOOKUP, HYBRID_TFIDF_RANKER, CALL_GRAPH_RESOLVER]',
        '}));',
        'server.setRequestHandler(CallToolRequestSchema, async (req) => {',
        '  const { symbol, depth } = req.params.arguments;',
        '  const graph = await sqliteGraph.queryCallHierarchy(symbol, depth);',
        '  return { content: [{ type: "text", text: formatGraphForAgent(graph) }] };',
        '});',
      ],
    },
    liveUrl: '#',
    githubUrl: 'https://github.com/Wrathemperor',
  },
  {
    number: '02',
    title: 'Superdesign',
    category: 'MULTI-AGENT WORKFLOW & BENCHMARK',
    subtitle: 'Multi-Agent Workflow Orchestrator & Evaluation Benchmark',
    description:
      'Designed a deterministic, multi-stage agentic pipeline that orchestrates LLM tool calls to compile functional requirements into validated SQL schemas, REST API routes, UI component trees, and auth configs.',
    stack: ['Python', 'Claude Code', 'Google Antigravity', 'REST APIs', 'SQL', 'Evaluation Suite'],
    metrics: [
      { label: 'Benchmark Suite', value: '20 Test Cases' },
      { label: 'Recovery Strategy', value: 'Targeted Repair' },
      { label: 'Output Control', value: 'Deterministic IR' },
    ],
    bulletPoints: [
      'Designed a deterministic, multi-stage agentic pipeline that orchestrates LLM tool calls to compile requirements into validated SQL schemas, REST APIs, and UI trees.',
      'Built an automated evaluation suite and Targeted Repair Engine tested across a 20-case benchmark with Google Antigravity and Claude Code.',
      'Isolates and re-runs only failed validation stages to drastically reduce token cost and output variance across execution cycles.',
    ],
    codePreview: {
      filename: 'superdesign_orchestrator.py',
      snippet: [
        '# Multi-Agent Targeted Repair & Benchmark Validation',
        'class AgentWorkflowOrchestrator:',
        '    def execute_stage(self, stage_name: str, payload: dict):',
        '        result = self.agent_runner.invoke(stage_name, payload)',
        '        validation = self.evaluator.validate_schema(result)',
        '        if not validation.passed:',
        '            # Targeted repair isolates failed stage without full rerun',
        '            return self.repair_engine.patch_stage(stage_name, validation.errors)',
        '        return result',
      ],
    },
    liveUrl: '#',
    githubUrl: 'https://github.com/Wrathemperor',
  },
  {
    number: '03',
    title: 'Deep Learning (HAM10000)',
    category: 'DEEP LEARNING & FINE-TUNING',
    subtitle: 'Multiclass Deep Learning & ResNet50V2 Transfer Learning Pipeline',
    description:
      'Trained and benchmarked a custom convolutional neural network (CNN) against a fine-tuned ResNet50V2 transfer learning architecture on the imbalanced 10,015-image HAM10000 dataset using Python and TensorFlow.',
    stack: ['Python', 'TensorFlow', 'ResNet50V2', 'Transfer Learning', 'Pandas', 'NumPy'],
    metrics: [
      { label: 'Test Accuracy', value: '85.7%' },
      { label: 'Balanced F1-Score', value: '85.1%' },
      { label: 'Dataset Scale', value: '10,015 Images' },
    ],
    bulletPoints: [
      'Trained and benchmarked a custom CNN against a fine-tuned ResNet50V2 transfer learning architecture on the 10,015-image HAM10000 dataset.',
      'Applied stratified preprocessing, minority-class oversampling, and data augmentation to overcome extreme class distribution skew.',
      'Conducted hyperparameter fine-tuning to improve clinical recall, reaching 85.7% test accuracy and an 85.1% balanced F1-score.',
    ],
    codePreview: {
      filename: 'ham10000_resnet_finetune.py',
      snippet: [
        '# ResNet50V2 Fine-Tuning on HAM10000 Dataset',
        'base_model = tf.keras.applications.ResNet50V2(weights="imagenet", include_top=False)',
        'base_model.trainable = False  # Freeze initial feature extractor',
        'x = tf.keras.layers.GlobalAveragePooling2D()(base_model.output)',
        'outputs = tf.keras.layers.Dense(7, activation="softmax")(x)',
        'model = tf.keras.Model(inputs=base_model.input, outputs=outputs)',
        '# Fine-tune unfrozen top stages with stratified sample weighting',
        'model.fit(train_ds, class_weight=stratified_weights, epochs=25)',
      ],
    },
    liveUrl: '#',
    githubUrl: 'https://github.com/Wrathemperor',
  },
  {
    number: '04',
    title: 'Kinetic Armor',
    category: 'STATISTICAL MATCHING & MLOPS',
    subtitle: 'Productionized Statistical Matching & MLOps Cloud Run Service',
    description:
      'Developed a statistical image-matching backend using perceptual hashing (pHash) distance algorithms and an automated LLM evaluation step to detect near-duplicate assets across resized or color-edited files.',
    stack: ['Python', 'Flask', 'Docker', 'GCP Cloud Run', 'Firestore NoSQL', 'pHash'],
    metrics: [
      { label: 'Query Latency', value: '< 50ms' },
      { label: 'Algorithm', value: 'pHash / Hamming' },
      { label: 'Deployment', value: 'GCP Cloud Run' },
    ],
    bulletPoints: [
      'Developed statistical image-matching backend using perceptual hashing (pHash) distance algorithms and automated LLM verification.',
      'Containerized the inference service with Docker and deployed on GCP Cloud Run with automated CI/CD triggers.',
      'Integrated Firestore NoSQL indexing to sustain sub-50ms query read latency under concurrent traffic.',
    ],
    codePreview: {
      filename: 'kinetic_armor_service.py',
      snippet: [
        '# Containerized Perceptual Hashing & Sub-50ms Firestore Matching',
        'def evaluate_asset_near_match(image_bytes: bytes) -> dict:',
        '    hash_val = compute_dct_phash(image_bytes)',
        '    matches = firestore_client.query_within_hamming_radius(hash_val, radius=4)',
        '    if matches and requires_semantic_verification(matches):',
        '        return run_automated_llm_eval_step(image_bytes, matches)',
        '    return {"status": "match_detected", "latency_ms": 38.4}',
      ],
    },
    liveUrl: '#',
    githubUrl: 'https://github.com/Wrathemperor',
  },
  {
    number: '05',
    title: 'Smart Expiry Scanner',
    category: 'EDGE ML & MOBILE TELEMETRY',
    subtitle: 'Edge ML Inference & Android Telemetry Mobile Application',
    description:
      'Built an offline-first Android mobile app in React Native and TypeScript that captures product packaging via the native Android camera pipeline and runs on-device Google ML Kit OCR inference with zero cloud latency.',
    stack: ['Android', 'React Native', 'TypeScript', 'Google ML Kit OCR', 'SQLite'],
    metrics: [
      { label: 'Cloud Latency', value: '0ms (On-Device)' },
      { label: 'Inference Engine', value: 'ML Kit OCR' },
      { label: 'Storage Layer', value: 'Offline SQLite' },
    ],
    bulletPoints: [
      'Built an offline-first Android app in React Native & TypeScript capturing product packaging via native camera pipeline.',
      'Executed on-device Google ML Kit OCR inference with zero cloud roundtrip latency.',
      'Implemented local SQLite persistence with regex date normalization heuristics and automated expiry notification scheduling.',
    ],
    codePreview: {
      filename: 'SmartExpiryScanner.tsx',
      snippet: [
        '// On-Device ML Kit OCR Edge Pipeline in React Native',
        'const processCameraFrame = async (frame: CameraFrame) => {',
        '  const ocrResult = await MLKitOCR.recognize(frame.imageUri);',
        '  const dates = extractExpiryTimestamps(ocrResult.blocks);',
        '  if (dates.length > 0) {',
        '    await localSqliteDb.insertTrackedItem({ timestamp: dates[0], confidence: 0.94 });',
        '  }',
        '};',
      ],
    },
    liveUrl: '#',
    githubUrl: 'https://github.com/Wrathemperor',
  },
];

const ProjectCard: React.FC<{
  project: ProjectData;
  index: number;
  totalCards: number;
}> = ({ project, index, totalCards }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.035;
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, targetScale]);
  const topOffset = 80 + index * 26;

  return (
    <div
      ref={containerRef}
      className="min-h-[85vh] sm:min-h-[80vh] flex items-start justify-center sticky mb-12"
      style={{ top: `${topOffset}px` }}
    >
      <motion.div
        style={{ scale }}
        className="w-full max-w-6xl p-6 sm:p-10 md:p-12 rounded-[40px] sm:rounded-[55px] bg-[#121214] border-2 border-[#D7E2EA]/30 hover:border-[#D7E2EA]/70 transition-colors duration-300 shadow-[0_30px_90px_rgba(0,0,0,0.9)] backdrop-blur-xl flex flex-col justify-between"
      >
        {/* Card Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-white/10 pb-6 sm:pb-8">
          <div className="flex items-center gap-5 sm:gap-6">
            <span className="text-4xl sm:text-6xl font-black font-mono tracking-tighter text-[#646973]">
              {project.number}
            </span>
            <div>
              <span className="text-xs sm:text-sm font-mono tracking-widest uppercase text-cyan-400 block">
                {project.category}
              </span>
              <h3 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mt-1">
                {project.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <GithubLinkButton href={project.githubUrl} />
            <LiveProjectButton href={project.liveUrl} />
          </div>
        </div>

        {/* Card Body: Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-6 sm:my-8 items-start">
          {/* Left Column: Description, Key Metrics & Highlights */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm sm:text-base text-[#BBCCD7] font-light leading-relaxed">
              {project.description}
            </p>

            {/* Metrics Grid */}
            <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/5">
              {project.metrics.map((m) => (
                <div key={m.label} className="text-center sm:text-left">
                  <span className="text-[10px] sm:text-xs font-mono text-[#94A3B8] block uppercase">
                    {m.label}
                  </span>
                  <span className="text-xs sm:text-base font-mono font-bold text-white block mt-0.5">
                    {m.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Bullet points */}
            <ul className="space-y-2.5">
              {project.bulletPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#D7E2EA] font-light">
                  <span className="p-0.5 rounded-full bg-emerald-500/20 text-emerald-400 mt-1 shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Code Window */}
          <div className="lg:col-span-5 flex flex-col rounded-2xl bg-[#09090B] border border-white/10 overflow-hidden shadow-2xl">
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-white/[0.04] border-b border-white/10 text-xs font-mono text-[#94A3B8]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-white/70 font-mono text-[11px] truncate max-w-[150px]">
                  {project.codePreview.filename}
                </span>
              </div>
              <span className="text-[10px] text-cyan-400 uppercase tracking-wider">Source</span>
            </div>

            {/* Terminal Body */}
            <div className="p-4 font-mono text-[11px] sm:text-xs leading-relaxed text-[#D7E2EA] overflow-x-auto space-y-1">
              {project.codePreview.snippet.map((line, idx) => (
                <div key={idx} className="flex gap-3">
                  <span className="text-[#646973] select-none w-4 text-right shrink-0">{idx + 1}</span>
                  <span className={line.startsWith('//') || line.startsWith('#') ? 'text-emerald-400/80' : 'text-gray-200'}>
                    {line}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Card Footer: Tech Stack Chips */}
        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full text-xs font-mono bg-white/[0.04] border border-white/10 text-[#BBCCD7]"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  return (
    <section 
      id="projects" 
      className="relative bg-[#0C0C0C]/85 backdrop-blur-md -mt-14 pt-24 pb-40 px-4 sm:px-8 md:px-12 lg:px-20 z-20 overflow-visible select-none rounded-t-[50px] sm:rounded-t-[70px] border-t border-[#27272A]/70"
    >
      {/* Section Header */}
      <div className="max-w-6xl mx-auto mb-16 sm:mb-24 text-center">
        <FadeIn y={30} duration={0.7}>
          <span className="text-xs sm:text-sm font-mono tracking-widest uppercase text-[#94A3B8] block mb-2">
            // AGENTIC AI, DEEP LEARNING & SYSTEMS RIGS
          </span>
          <h2 className="hero-heading text-[11vw] sm:text-[9vw] md:text-[7.5vw] lg:text-[7rem] font-black uppercase tracking-tighter leading-none">
            PROJECTS
          </h2>
          <p className="max-w-xl mx-auto mt-4 text-sm sm:text-base text-[#BBCCD7] font-light leading-relaxed">
            Scroll to inspect the architecture and execution logic of each system. Cards stack and scale dynamically in viewport.
          </p>
        </FadeIn>
      </div>

      {/* 5 Sticky-Stacking Project Cards */}
      <div className="max-w-6xl mx-auto space-y-12">
        {projects.map((project, index) => (
          <ProjectCard 
            key={project.number} 
            project={project} 
            index={index} 
            totalCards={projects.length} 
          />
        ))}
      </div>
    </section>
  );
};
