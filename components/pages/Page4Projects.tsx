"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { OrnateRule, SectionDivider } from "@/components/newspaper/Typography";
import AdBlock from "@/components/newspaper/AdBlock";

interface FlagshipProject {
  id: string;
  folio: string;
  resumeTrack: string;
  impactBadge: string;
  headline: string;
  subhead: string;
  summary: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  stack: string[];
  live?: string;
  ctaLabel: string;
  internalPage?: number;
  internalLabel?: string;
  accent: string;
  bg: string;
  emoji: string;
}

type ArchiveCategory = "ALL" | "AI & AGENTS" | "FULL-STACK & WEB" | "MOBILE & SYSTEMS" | "ML & HEALTHCARE";

interface ArchiveProject {
  id: string;
  category: Exclude<ArchiveCategory, "ALL">;
  label: string;
  headline: string;
  subhead: string;
  body: string;
  stack: string[];
  live: string;
  emoji: string;
  palette: [string, string];
}

// ============================================================
// SECTION I: IMPORTANT PROJECTS (FEATURED ON BOTH RÉSUMÉS)
// ============================================================
const flagshipProjects: FlagshipProject[] = [
  {
    id: "procksi-glapms",
    folio: "FLAGSHIP 01",
    resumeTrack: "FULL-STACK & FLUTTER RÉSUMÉS",
    impactBadge: "954 LIVE USERS · ₹80K UNIVERSITY FUNDING",
    headline: "Procksi (GLAPMS): Agentic AI Academic Project Management Platform",
    subhead: "Production multi-portal evaluation system running live across GLA University",
    summary:
      "End-to-end academic project management platform connecting students, mentors, evaluation panels, and university administrators on a unified React and FastAPI microservices architecture.",
    highlights: [
      "Secured ₹80,000 in university funding and deployed live for 2nd & 3rd year project evaluation across 954 active students.",
      "Shipped 4 role-based portals (Admin, Panel, Student, Mentor) inside a single unified repository with strict RBAC and automated workflows.",
      "Integrated an AI-powered GitHub Analytics Agent capable of auditing an entire student repository in depth within 2–3 minutes.",
      "Engineered a 3-stage AI escalation agent combining Twilio voice calls, email notifications, Redis caching, Celery workers, and live WebSockets.",
    ],
    metrics: [
      { value: "954", label: "Active Students" },
      { value: "₹80K", label: "Funding Won" },
      { value: "4", label: "Role Portals" },
      { value: "2–3m", label: "AI Repo Audit" },
    ],
    stack: ["React", "FastAPI", "PostgreSQL", "Redis", "Celery", "WebSockets", "Docker", "Agentic AI"],
    live: "https://www.procksi.in/",
    ctaLabel: "VISIT LIVE PORTAL ↗",
    accent: "#818cf8",
    bg: "#161438",
    emoji: "📋",
  },
  {
    id: "solarpro",
    folio: "FLAGSHIP 02",
    resumeTrack: "FULL-STACK & FLUTTER RÉSUMÉS",
    impactBadge: "COMMERCIAL CLIENT DELIVERY · SOLD FOR ₹50K",
    headline: "SolarPro: End-to-End Solar Installation & Service Management Platform",
    subhead: "Production Flutter Android platform digitizing solar operations from lead to handover",
    summary:
      "Built during my Android App Developer Internship at RightAds Digital Pvt. Ltd., SolarPro is a commercial Flutter application delivered and sold to the client for ₹50,000.",
    highlights: [
      "Digitized 4 core solar operations end-to-end: lead tracking, customer onboarding, payment verification, and field workforce management.",
      "Designed tailored workflows for 4 distinct user roles (Sales Teams / Vendor, Laborers, Admin, and Owners / Super Admin) plus customer service requests.",
      "Built KEDL paperwork tracking, structured document uploads, job assignment queues, and location-based field verification.",
      "Architected with Flutter, Dart, Firebase (Auth & Firestore), and Supabase for responsive real-time operational sync.",
    ],
    metrics: [
      { value: "₹50K", label: "Sold To Client" },
      { value: "4", label: "Core Operations" },
      { value: "4", label: "Role Interfaces" },
      { value: "100%", label: "Digitized Flow" },
    ],
    stack: ["Flutter", "Dart", "Firebase", "Supabase", "Android", "RBAC", "Location Services"],
    live: "https://github.com/jadaunaryansingh",
    ctaLabel: "VIEW GITHUB PROFILE ➔",
    accent: "#4ade80",
    bg: "#10281c",
    emoji: "☀️",
  },
  {
    id: "vaanisetu",
    folio: "FLAGSHIP 03",
    resumeTrack: "FLUTTER RÉSUMÉ · SIH 2026 WINNER",
    impactBadge: "1ST OF 480 TEAMS · ₹10,000 PRIZE · NOMINATED",
    headline: "VaaniSetu: Offline Hindi–Santali Voice Bridge (SIH 2026 Winner)",
    subhead: "Zero-internet on-device speech-to-speech educational bridge built with ONNX Runtime",
    summary:
      "Sole Flutter Developer on Team EKATRA — won 1st Prize out of 480 teams at the Smart India Hackathon 2026 Internal Round (Smart Education track) and nominated for the next round.",
    highlights: [
      "Engineered a complete offline speech recognition, neural translation, and text-to-speech pipeline executing locally via ONNX Runtime in ~3 seconds.",
      "Integrated Sherpa-ONNX (ASR), IndicTrans2 (Hindi–Santali translation), and Piper VITS (natural TTS) directly on mobile hardware with zero cloud dependency.",
      "Shipped a Class 1–5 interactive curriculum, dedicated Teacher and Student views, and a searchable Hindi–Santali dictionary.",
      "Designed an offline-first Flutter architecture built specifically for low-connectivity tribal and rural classrooms across India.",
    ],
    metrics: [
      { value: "1/480", label: "Teams Won" },
      { value: "~3s", label: "Offline Latency" },
      { value: "100%", label: "On-Device ONNX" },
      { value: "₹10K", label: "Cash Award" },
    ],
    stack: ["Flutter", "Dart", "Sherpa-ONNX", "IndicTrans2", "Piper VITS", "ONNX Runtime", "Offline-First ML"],
    live: "https://github.com/jadaunaryansingh",
    ctaLabel: "VIEW ON GITHUB ➔",
    internalPage: 4,
    internalLabel: "READ SIH VICTORY STORY →",
    accent: "#e8c04a",
    bg: "#261a0e",
    emoji: "🏆",
  },
];

// ============================================================
// SECTION II: ALL OTHER PROJECTS (THE ARCHIVE)
// ============================================================
const otherProjects: ArchiveProject[] = [
  {
    id: "krugerx-browser",
    category: "MOBILE & SYSTEMS",
    label: "MULTI-PLATFORM BROWSER · LIVE",
    headline: "KrugerX: AI-Powered Multi-Platform Browser & Engine",
    subhead: "Cross-platform Flutter client (6 OS targets) with unified multi-LLM FastAPI engine",
    body: "Live at krugerx.tech — combines a Flutter client (Android, iOS, Windows, macOS, Linux, Web) with an async FastAPI backend (Supabase PostgreSQL, Redis, Celery) unifying OpenAI, Gemini, Claude, Groq, and local Ollama.",
    stack: ["Flutter", "Dart", "FastAPI", "Supabase", "Redis", "Celery", "Ollama", "Multi-LLM"],
    live: "https://www.krugerx.tech/",
    emoji: "🌐",
    palette: ["#0f172a", "#00B4AB"],
  },
  {
    id: "carelink",
    category: "FULL-STACK & WEB",
    label: "HEALTHCARE PLATFORM · AWS LIVE",
    headline: "CareLink: Connected 5-Portal Healthcare Platform For India",
    subhead: "Government, hospital, doctor, patient & health-creator portals on one backend",
    body: "Emergency routing with escalation timers, live district ICU/ventilator tracking, slot booking & prescriptions. FastAPI + Supabase Postgres (72 automated tests), React 19, Flutter mobile client, deployed on AWS (CloudFront, S3, EC2) with Docker.",
    stack: ["FastAPI", "React 19", "TypeScript", "Flutter", "Supabase", "AWS", "Docker"],
    live: "https://github.com/jadaunaryansingh/CareLink",
    emoji: "💠",
    palette: ["#0b2a2e", "#2dd4bf"],
  },
  {
    id: "cab-i-net",
    category: "FULL-STACK & WEB",
    label: "MOBILITY STARTUP · LIVE",
    headline: "CAB-I-NET: Real-Time Cab Fare Aggregator",
    subhead: "Compare Uber, Ola & Rapido fares side-by-side with smart ride suggestions",
    body: "Real-time cab fare comparison platform with intelligent route analysis, Firebase Auth, Google Maps, and Razorpay integration — the product foundation behind the published RidePulse research paper.",
    stack: ["React", "Firebase", "Google Maps", "Razorpay", "AI"],
    live: "https://cab-i-net.netlify.app/",
    emoji: "🚖",
    palette: ["#1a1a2a", "#c9a227"],
  },
  {
    id: "neuralflow-ai",
    category: "AI & AGENTS",
    label: "GROQ LPU WORKBENCH",
    headline: "NeuralFlow AI — Hyper-Speed Groq LPU Studio",
    subhead: "Streaming AI workbench with live code studio, prompt architect & DeepSeek-R1 reasoning",
    body: "Built on Groq LPU for ultra-fast SSE streaming with live tokens/sec & TTFT diagnostics, sandboxed code studio, agentic prompt architect, and automatic fallback streaming.",
    stack: ["React 19", "Vite", "Groq LPU", "FastAPI", "SSE", "DeepSeek-R1"],
    live: "https://github.com/jadaunaryansingh/NeuralFlow-AI",
    emoji: "🧬",
    palette: ["#0f1a2e", "#7dd3fc"],
  },
  {
    id: "ai-agent-arch",
    category: "AI & AGENTS",
    label: "AGENTIC AI",
    headline: "Autonomous Multi-Agent Orchestration Ecosystem",
    subhead: "Multi-agent planning, RAG pipelines, memory stores & tool-calling workflows",
    body: "Autonomous workflow orchestrator with persistent memory, tool-calling chains, and high-speed inference powered by Groq and LangChain.",
    stack: ["Groq", "Appwrite", "AI Agents", "LangChain", "RAG"],
    live: "https://web-silk-six-36.vercel.app/",
    emoji: "🤖",
    palette: ["#2a1a3a", "#e8c04a"],
  },
  {
    id: "rag-groq",
    category: "AI & AGENTS",
    label: "RETRIEVAL-AUGMENTED SYSTEMS",
    headline: "High-Speed RAG Engine Powered By Groq",
    subhead: "Sub-second semantic document retrieval with vector embeddings",
    body: "Parses unstructured documents, indexes semantic embeddings into vector databases, and serves grounded, ultra-low-latency answers via Groq.",
    stack: ["Groq", "LangChain", "Vector DBs", "LLMs", "Python"],
    live: "https://ragmodelpoweredbygrok-1.onrender.com",
    emoji: "⚡",
    palette: ["#1a2a1a", "#c9a227"],
  },
  {
    id: "legally-app",
    category: "FULL-STACK & WEB",
    label: "LEGAL TECH · WEB",
    headline: "Legally Web Platform — AI Legal Workspace",
    subhead: "Legal assistant, automated document builder & attorney matching portal",
    body: "Simplifies complex legal terminology, automates document drafting, and connects users with legal services backed by real-time Firebase sync.",
    stack: ["React", "Firebase", "Legal Tech", "REST APIs"],
    live: "https://legally2026.netlify.app/",
    emoji: "⚖️",
    palette: ["#2a2a1a", "#e8c04a"],
  },
  {
    id: "legally-apk",
    category: "MOBILE & SYSTEMS",
    label: "FLUTTER ANDROID APK",
    headline: "Legally Mobile App — Flutter Android Release",
    subhead: "Native Android Flutter application for on-the-go legal assistance",
    body: "Cross-platform Flutter & Dart release of Legally delivering mobile document workflows and Firebase cloud synchronization.",
    stack: ["Flutter", "Dart", "Android APK", "Firebase"],
    live: "https://github.com/jadaunaryansingh/Legally_Flutter_App/releases/tag/v1.0.0",
    emoji: "📱",
    palette: ["#1a2a3a", "#e8c04a"],
  },
  {
    id: "voice-auth",
    category: "AI & AGENTS",
    label: "AI BIOMETRIC SECURITY",
    headline: "Voice Becomes The New Password",
    subhead: "Deep-learning voiceprint authentication and speaker verification API",
    body: "Verifies user identity using vocal biometrics, audio preprocessing pipelines, and neural speaker embeddings exposed via FastAPI.",
    stack: ["Python", "Deep Learning", "Speech Recognition", "FastAPI"],
    live: "https://mini-project-7k5l.onrender.com",
    emoji: "🎙️",
    palette: ["#1a2a2a", "#e8c04a"],
  },
  {
    id: "jailbreak",
    category: "AI & AGENTS",
    label: "AI SECURITY · IEEE",
    headline: "LLM Prompt Security & Jailbreak Lab",
    subhead: "Interactive prompt-injection simulator & AI safety defense showcase",
    body: "Built for an IEEE technical event to demonstrate live prompt injection attacks, LLM guardrail failure modes, and resilient system prompt defenses.",
    stack: ["React", "Python", "Prompt Engineering", "AI Security"],
    live: "https://jailbreaking.netlify.app/",
    emoji: "🔓",
    palette: ["#3a1a1a", "#e8d5b0"],
  },
  {
    id: "fashion-mnist",
    category: "ML & HEALTHCARE",
    label: "COMPUTER VISION · ONNX",
    headline: "Fashion Product Classifier (PyTorch → ONNX)",
    subhead: "Full-stack deep learning classifier with lightweight serverless ONNX inference",
    body: "Classifies 10 clothing categories with a PyTorch model exported to ONNX Runtime, Python REST API, React + Vite UI, Docker & Vercel deployment.",
    stack: ["PyTorch", "ONNX Runtime", "FastAPI", "React", "Docker"],
    live: "https://fashion-mnist-product-classificatio.vercel.app",
    emoji: "👗",
    palette: ["#2a1a2a", "#f0abfc"],
  },
  {
    id: "travel-itinerary",
    category: "FULL-STACK & WEB",
    label: "CONSUMER AI",
    headline: "Intelligent India Travel Itinerary Planner",
    subhead: "AI-generated multi-city routes tailored to budget and trip length",
    body: "Builds day-by-day Indian travel schedules and destination picks inside a clean Next.js dashboard powered by LLM orchestration.",
    stack: ["Next.js", "React", "AI APIs", "Tailwind CSS"],
    live: "https://travelitiniarybyaryan.netlify.app/",
    emoji: "🗺️",
    palette: ["#2a1a1a", "#e8d5b0"],
  },
  {
    id: "newspaper-portfolio",
    category: "FULL-STACK & WEB",
    label: "CREATIVE ENGINEERING",
    headline: "The Developer Daily — Living Newspaper Portfolio",
    subhead: "1930s broadsheet interactive portfolio with 3D page-flip & AI correspondent",
    body: "Crafted with Next.js, Tailwind CSS, Framer Motion, vintage halftone shaders, live GitHub analytics, and a Gemini-powered AI correspondent.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Gemini"],
    live: "https://github.com/jadaunaryansingh/Portfolio_Aryan",
    emoji: "📰",
    palette: ["#1a1a1a", "#f5e9d4"],
  },
  {
    id: "enterprise-predictor",
    category: "ML & HEALTHCARE",
    label: "ENTERPRISE ANALYTICS",
    headline: "Enterprise Demand & Growth Predictor",
    subhead: "ML-driven revenue forecasting, inventory planning & risk assessment",
    body: "Forecasts business demand and operational growth trajectories using Pandas pipelines, scikit-learn models, and FastAPI endpoints.",
    stack: ["Python", "Pandas", "Scikit-Learn", "FastAPI"],
    live: "https://ai-demand-inventory.onrender.com",
    emoji: "📈",
    palette: ["#2a2a3a", "#f5e9d4"],
  },
  {
    id: "primetrade",
    category: "ML & HEALTHCARE",
    label: "FINANCIAL INTELLIGENCE",
    headline: "PrimeTrade AI — Financial Analytics Dashboard",
    subhead: "Real-time market trend monitoring and ML-assisted trading insights",
    body: "Interactive financial dashboard visualizing historical trends and ML signal analytics built with Python, React, and Chart.js.",
    stack: ["Python", "ML Models", "React", "Chart.js"],
    live: "https://primetradeaibyaryan.netlify.app/",
    emoji: "💸",
    palette: ["#1a3a2a", "#c9a227"],
  },
  {
    id: "brain-stroke",
    category: "ML & HEALTHCARE",
    label: "HEALTHCARE AI",
    headline: "AI-Assisted Early Brain Stroke Detection",
    subhead: "Clinical risk prediction models for proactive neurological screening",
    body: "Evaluates clinical risk factors through trained ML classifiers to surface early stroke warning indicators for healthcare triage.",
    stack: ["Python", "Machine Learning", "Healthcare AI", "Data Analytics"],
    live: "https://bsd-system.onrender.com",
    emoji: "🧠",
    palette: ["#2a2a1a", "#e8c04a"],
  },
  {
    id: "cancer-research",
    category: "ML & HEALTHCARE",
    label: "SCIENTIFIC COMPUTING",
    headline: "Cancer Chemosensitisation Compound Analysis",
    subhead: "ML-assisted study of compound interactions & cellular sensitivity",
    body: "Scientific computing and data analysis platform modeling chemical compound effectiveness for improving cancer cell chemosensitisation.",
    stack: ["Python", "Scientific Computing", "Data Analysis", "ML"],
    live: "https://ml-project-final-aryan-ayush-palak.onrender.com",
    emoji: "🔬",
    palette: ["#1a2a3a", "#e8d5b0"],
  },
  {
    id: "jaipur-hospital-chatbot",
    category: "ML & HEALTHCARE",
    label: "SCRAPING & CHATBOT",
    headline: "Jaipur Hospital Booking Chatbot",
    subhead: "BeautifulSoup live clinical registry scraper with booking assistant",
    body: "Scrapes live hospital listings and availability registries in Jaipur via BeautifulSoup to help patients find care and schedule visits conversationally.",
    stack: ["Python", "BeautifulSoup", "FastAPI", "Web Scraping"],
    live: "https://chatbot-hospitals.onrender.com/",
    emoji: "🩺",
    palette: ["#1a2a2a", "#e8d5b0"],
  },
  {
    id: "clothing-ai",
    category: "AI & AGENTS",
    label: "MULTIMODAL AI",
    headline: "Gemini AI Personal Stylist",
    subhead: "Occasion-aware outfit recommendation engine powered by Gemini",
    body: "Generates curated clothing pairings and seasonal outfit suggestions using Gemini multimodal reasoning and a responsive React frontend.",
    stack: ["Gemini AI", "React", "Python", "REST APIs"],
    live: "https://clothing-recommendation-by-aryan-powered.onrender.com",
    emoji: "👕",
    palette: ["#2a1a2a", "#e8d5b0"],
  },
  {
    id: "quizmaker",
    category: "FULL-STACK & WEB",
    label: "EDTECH AI",
    headline: "QuizMaker AI — Dynamic Assessment Studio",
    subhead: "Instant AI quiz generation with automated grading & analytics",
    body: "Creates tailored quizzes on any topic, grades submissions dynamically, and reports topic-level comprehension breakdowns.",
    stack: ["React", "FastAPI", "Python", "AI APIs"],
    live: "https://quizmakerbyaryan.netlify.app/",
    emoji: "📝",
    palette: ["#2a1a2a", "#e8d5b0"],
  },
  {
    id: "sentiment-ai",
    category: "AI & AGENTS",
    label: "NLP CLASSIFICATION",
    headline: "Real-Time Sentiment & Emotion Analyzer",
    subhead: "NLP opinion classification engine for reviews and social feeds",
    body: "Processes free-form comments and text streams through trained NLP classifiers to extract polarity and emotional tone in real time.",
    stack: ["Python", "NLP", "Machine Learning", "FastAPI"],
    live: "https://sentimentanalysisbyaryan.netlify.app/",
    emoji: "💬",
    palette: ["#1a2a2a", "#f5e9d4"],
  },
];

const archiveCategories: ArchiveCategory[] = [
  "ALL",
  "AI & AGENTS",
  "FULL-STACK & WEB",
  "MOBILE & SYSTEMS",
  "ML & HEALTHCARE",
];

type ViewMode = "BOTH" | "IMPORTANT" | "OTHER";

function FlagshipCard({
  project,
  index,
  onNavigate,
}: {
  project: FlagshipProject;
  index: number;
  onNavigate?: (page: number) => void;
}) {
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 32, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5, boxShadow: "8px 8px 0px #111111" }}
      className="border-[3px] border-ink bg-cream relative overflow-hidden transition-shadow duration-300"
      style={{ boxShadow: "4px 4px 0px #111111" }}
    >
      {/* Corner print registration ticks */}
      <div className="absolute top-1.5 left-1.5 w-2.5 h-2.5 border-t-2 border-l-2 border-gold pointer-events-none z-20" />
      <div className="absolute top-1.5 right-1.5 w-2.5 h-2.5 border-t-2 border-r-2 border-gold pointer-events-none z-20" />
      <div className="absolute bottom-1.5 left-1.5 w-2.5 h-2.5 border-b-2 border-l-2 border-gold pointer-events-none z-20" />
      <div className="absolute bottom-1.5 right-1.5 w-2.5 h-2.5 border-b-2 border-r-2 border-gold pointer-events-none z-20" />

      <div className="grid grid-cols-12">
        {/* Left Visual Masthead Panel */}
        <div
          className="col-span-12 lg:col-span-4 relative p-5 flex flex-col justify-between min-h-[220px] border-b-2 lg:border-b-0 lg:border-r-2 border-ink overflow-hidden group"
          style={{ background: project.bg }}
        >
          {/* Animated halftone background */}
          <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id={`flag-${project.id}`} x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                <circle cx="5" cy="5" r="1.8" fill={project.accent} />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#flag-${project.id})`} />
          </svg>

          {/* Animated gold sweep sheen */}
          <motion.div
            className="absolute inset-0 pointer-events-none opacity-15"
            style={{
              background: `linear-gradient(120deg, transparent 30%, ${project.accent} 50%, transparent 70%)`,
            }}
            animate={{ x: ["-120%", "140%"] }}
            transition={{ duration: 5.5, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
          />

          <div className="relative z-10 flex items-center justify-between gap-2">
            <span
              className="label-text text-[10px] font-bold px-2 py-0.5 border tracking-widest"
              style={{ color: project.accent, borderColor: project.accent }}
            >
              ★ {project.folio}
            </span>
            <span className="label-text text-[10px] text-paper/80 tracking-wider">
              {project.resumeTrack}
            </span>
          </div>

          <div className="relative z-10 my-5 text-center">
            <motion.div
              className="inline-block text-5xl mb-2"
              whileHover={{ scale: 1.15, rotate: [0, -6, 6, 0] }}
              transition={{ duration: 0.4 }}
            >
              {project.emoji}
            </motion.div>
            <p
              className="font-abril tracking-widest uppercase text-xs"
              style={{ color: project.accent }}
            >
              {project.impactBadge}
            </p>
          </div>

          {/* 4-cell KPI ledger inside dark panel */}
          <div className="relative z-10 grid grid-cols-2 gap-2">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="border border-paper/25 bg-black/25 px-2 py-1.5 text-center backdrop-blur-[1px]"
              >
                <p className="font-abril text-base leading-none" style={{ color: project.accent }}>
                  {m.value}
                </p>
                <p className="label-text text-[9px] text-paper/80 mt-0.5">{m.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Editorial Dispatch Panel */}
        <div className="col-span-12 lg:col-span-8 p-5 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/25 pb-2 mb-3">
              <span className="label-text text-[11px] font-bold text-gold tracking-widest">
                ★ RÉSUMÉ FEATURED PROJECT · VERIFIED IMPACT
              </span>
              <span className="label-text text-[10px] bg-ink text-paper px-2 py-0.5 font-bold">
                IMPORTANT
              </span>
            </div>

            <h3 className="headline-lg text-ink ink-bleed mb-1.5">{project.headline}</h3>
            <p className="font-playfair italic text-ink-faded text-sm mb-3">{project.subhead}</p>
            <p className="body-text text-xs text-ink-light mb-3">{project.summary}</p>

            {/* Expandable Engineering Deep Dive */}
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  key="highlights"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-b border-ink/20 py-3 my-2 bg-paper/70 px-3">
                    <p className="label-text text-[10px] font-bold text-ink tracking-widest mb-2">
                      ── KEY ARCHITECTURAL HIGHLIGHTS ──
                    </p>
                    <ul className="space-y-1.5">
                      {project.highlights.map((item, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.06 }}
                          className="flex gap-2 items-start body-text text-xs text-ink-light"
                        >
                          <span className="text-gold shrink-0">◆</span>
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Tech stack + Action bar */}
          <div className="mt-3 pt-3 border-t border-ink/20">
            <div className="flex flex-wrap gap-1.5 mb-3">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-ink bg-paper px-2 py-0.5 label-text text-[10px] font-bold text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => setExpanded((prev) => !prev)}
                className="label-text text-xs font-bold border-2 border-ink px-3 py-1.5 bg-paper hover:bg-ink hover:text-paper transition-colors cursor-pointer"
              >
                {expanded ? "HIDE BREAKDOWN ↑" : "ENGINEERING BREAKDOWN ↓"}
              </button>

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label-text text-xs font-bold bg-ink text-paper px-3 py-1.5 border-2 border-ink hover:bg-gold hover:text-ink transition-colors"
                >
                  {project.ctaLabel}
                </a>
              )}

              {project.internalPage !== undefined && project.internalLabel && (
                <button
                  onClick={() => onNavigate?.(project.internalPage!)}
                  className="label-text text-xs font-bold border-2 border-gold text-ink px-3 py-1.5 bg-gold/20 hover:bg-gold transition-colors cursor-pointer"
                >
                  {project.internalLabel}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ArchiveCard({ project, index }: { project: ArchiveProject; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const [bg, accent] = project.palette;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.28), ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, boxShadow: "5px 5px 0px #111111" }}
      className="border-2 border-ink bg-paper flex flex-col justify-between overflow-hidden group cursor-pointer transition-shadow duration-200"
      onClick={() => window.open(project.live, "_blank", "noopener,noreferrer")}
    >
      <div>
        {/* Compact Halftone Banner */}
        <div
          className="relative h-28 overflow-hidden border-b-2 border-ink flex items-center justify-center"
          style={{ background: bg }}
        >
          <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id={`arc-${project.id}`} x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
                <circle cx="4" cy="4" r="1.6" fill={accent} />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#arc-${project.id})`} />
          </svg>
          <span className="absolute top-2 left-2 label-text text-[9px] font-bold px-1.5 py-0.5 bg-black/50 text-paper border border-paper/30">
            {project.category}
          </span>
          <div className="relative z-10 text-center transition-transform duration-300 group-hover:scale-110">
            <span className="text-3xl block">{project.emoji}</span>
            <span
              className="font-abril uppercase tracking-widest text-[10px] mt-1 block"
              style={{ color: accent }}
            >
              {project.id.replace(/-/g, " ")}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-3.5">
          <p className="label-text text-[10px] text-gold font-bold mb-1">{project.label}</p>
          <h3 className="headline-md text-ink ink-bleed text-base leading-snug mb-1">{project.headline}</h3>
          <p className="font-playfair italic text-ink-faded text-xs mb-2">{project.subhead}</p>
          <div className="h-px bg-ink/20 mb-2" />
          <p className="body-text text-xs text-ink-faded">{project.body}</p>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden mt-2 pt-2 border-t border-dashed border-ink/30"
              >
                <p className="label-text text-[10px] text-ink-faded">
                  DEPLOYED ARCHIVE · FULL SOURCE & LIVE DEMO ACCESSIBLE VIA LINK BELOW.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Footer */}
      <div className="px-3.5 pb-3.5 pt-2 border-t border-ink/15 bg-cream/60">
        <div className="flex flex-wrap gap-1 mb-2.5">
          {project.stack.map((tech) => (
            <span key={tech} className="border border-ink/70 bg-paper px-1.5 py-0.5 label-text text-[10px]">
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setExpanded((prev) => !prev);
            }}
            className="label-text text-[11px] font-bold text-gold hover:text-ink transition-colors cursor-pointer"
          >
            {expanded ? "LESS ↑" : "DETAILS →"}
          </button>
          <span className="label-text text-[11px] font-bold border border-ink px-2 py-0.5 group-hover:bg-ink group-hover:text-paper transition-colors">
            {project.live.includes("github.com") ? "GITHUB ➔" : "LIVE ↗"}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Page4Projects({ onNavigate }: { onNavigate?: (page: number) => void }) {
  const [viewMode, setViewMode] = useState<ViewMode>("BOTH");
  const [activeCategory, setActiveCategory] = useState<ArchiveCategory>("ALL");

  const filteredArchive =
    activeCategory === "ALL"
      ? otherProjects
      : otherProjects.filter((p) => p.category === activeCategory);

  const viewTabs: { id: ViewMode; label: string; count: number }[] = [
    { id: "BOTH", label: "FULL BROADSHEET", count: flagshipProjects.length + otherProjects.length },
    { id: "IMPORTANT", label: "★ IMPORTANT (RÉSUMÉ)", count: flagshipProjects.length },
    { id: "OTHER", label: "◆ OTHER PROJECTS", count: otherProjects.length },
  ];

  return (
    <article className="newspaper-page min-h-screen paper-aged grain-overlay pb-12">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Page Header */}
        <div className="text-center mb-4">
          <span className="label-text text-xs text-gold font-bold tracking-widest">
            TECHNOLOGY & INNOVATION DESK · TWO-TIER PROJECT DISPATCH
          </span>
          <OrnateRule thick />
          <motion.h2
            className="headline-xl ink-bleed my-3"
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Projects That Ship
            <br />
            &amp; Deliver Impact
          </motion.h2>
          <OrnateRule thick />
          <p className="label-text text-xs text-ink-faded mt-2">
            SECTION I: 3 FLAGSHIP RÉSUMÉ PROJECTS · SECTION II: {otherProjects.length} OTHER SHIPPED PROJECTS · 40+ REPOS ON GITHUB
          </p>
        </div>

        {/* Interactive Animated View Switcher */}
        <div className="mt-5 mb-6 flex justify-center">
          <div className="inline-flex flex-wrap justify-center gap-1.5 border-2 border-ink bg-cream p-1.5 shadow-[4px_4px_0_#111]">
            {viewTabs.map((tab) => {
              const isActive = viewMode === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setViewMode(tab.id)}
                  className={`relative px-4 py-2 label-text text-xs font-bold transition-colors cursor-pointer ${
                    isActive ? "text-paper" : "text-ink hover:text-gold"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-view-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 bg-ink"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span>{tab.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 border ${
                        isActive ? "border-gold text-gold" : "border-ink/40 text-ink-faded"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* SECTION I: IMPORTANT / RÉSUMÉ FEATURED PROJECTS */}
        <AnimatePresence mode="wait">
          {(viewMode === "BOTH" || viewMode === "IMPORTANT") && (
            <motion.section
              key="section-important"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="mb-10"
            >
              <div className="border-t-4 border-b-2 border-ink py-2.5 px-3 bg-ink text-paper mb-5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-gold text-base">★</span>
                  <span className="label-text text-xs font-bold tracking-widest text-paper">
                    SECTION I · IMPORTANT PROJECTS (FEATURED ON FULL-STACK &amp; FLUTTER RÉSUMÉS)
                  </span>
                </div>
                <span className="label-text text-[10px] text-gold font-bold">
                  PROCKSI · SOLARPRO · VAANISETU
                </span>
              </div>

              <div className="space-y-6">
                {flagshipProjects.map((project, index) => (
                  <FlagshipCard
                    key={project.id}
                    project={project}
                    index={index}
                    onNavigate={onNavigate}
                  />
                ))}
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Mid-page Editorial Ad Banner when showing both sections */}
        {viewMode === "BOTH" && (
          <div className="my-8">
            <AdBlock
              title="3 Flagships Shipped To Real Users & Clients"
              body="954 live students on Procksi (₹80K funded) · SolarPro Flutter app sold for ₹50K · VaaniSetu offline ONNX bridge won SIH 2026 (1 of 480 teams)."
              cta="HIRE ARYAN →"
              onClick={() => onNavigate?.(10)}
              className="max-w-xl mx-auto"
            />
          </div>
        )}

        {/* SECTION II: ALL OTHER PROJECTS */}
        <AnimatePresence mode="wait">
          {(viewMode === "BOTH" || viewMode === "OTHER") && (
            <motion.section
              key="section-other"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <SectionDivider label="SECTION II · OTHER PROJECTS & EXPERIMENTAL ARCHIVES" />

              {/* Animated Category Filter Bar */}
              <div className="flex flex-wrap items-center justify-center gap-2 mt-4 mb-6">
                {archiveCategories.map((cat) => {
                  const isActive = activeCategory === cat;
                  const count =
                    cat === "ALL"
                      ? otherProjects.length
                      : otherProjects.filter((p) => p.category === cat).length;

                  return (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`relative px-3 py-1.5 border border-ink label-text text-[11px] font-bold transition-colors cursor-pointer ${
                        isActive ? "text-paper" : "text-ink bg-cream hover:bg-paper-dark"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="archive-category-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="absolute inset-0 bg-ink"
                        />
                      )}
                      <span className="relative z-10">
                        {cat} ({count})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Reflowing Grid */}
              <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <AnimatePresence mode="popLayout">
                  {filteredArchive.map((project, index) => (
                    <ArchiveCard key={project.id} project={project} index={index} />
                  ))}
                </AnimatePresence>
              </motion.div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* GitHub Archive Footer */}
        <div className="mt-8 border-2 border-ink bg-cream p-5 text-center">
          <p className="label-text text-xs font-bold tracking-widest mb-2">
            ── COMPLETE REPOSITORY LEDGER (40+ PUBLIC REPOS) ──
          </p>
          <p className="body-text text-xs text-ink-faded max-w-2xl mx-auto">
            Beyond these highlighted builds, all 40+ repositories — including microservices templates,
            automation scripts, Flutter experiments, and ML notebooks — are open for inspection on GitHub.
          </p>
          <div className="flex justify-center gap-3 mt-3 flex-wrap">
            <a
              href="https://github.com/jadaunaryansingh"
              target="_blank"
              rel="noopener noreferrer"
              id="github-archive-link"
              className="label-text text-xs font-bold bg-ink text-paper px-4 py-2 border-2 border-ink hover:bg-gold hover:text-ink transition-colors"
            >
              EXPLORE ALL 40+ REPOS ON GITHUB ↗
            </a>
            <button
              onClick={() => onNavigate?.(7)}
              className="label-text text-xs font-bold border-2 border-ink px-4 py-2 bg-paper hover:bg-ink hover:text-paper transition-colors cursor-pointer"
            >
              INSPECT SKILLS MATRIX →
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
