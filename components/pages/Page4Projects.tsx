"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { OrnateRule, SectionDivider } from "@/components/newspaper/Typography";
import AdBlock from "@/components/newspaper/AdBlock";

const projects = [
  {
    id: "project-management-system",
    featured: true,
    label: "RÉSUMÉ FLAGSHIP · 954 LIVE USERS · ₹80K FUNDED",
    headline: "Procksi (GLAPMS): Agentic AI Project Management Platform",
    subhead: "4 role-based portals, AI GitHub Analytics Agent & 3-stage Twilio escalation · Live at procksi.in",
    body: "Built and deployed an academic project management platform (React, FastAPI microservices, PostgreSQL, Redis, Celery, WebSockets, Docker) used live by 954 students at GLA University, securing ₹80K in university funding.",
    stack: ["React", "FastAPI", "PostgreSQL", "Redis", "Celery", "WebSockets", "Docker", "Agentic AI"],
    live: "https://www.procksi.in/",
    size: "large",
    column: "col-span-12",
    emoji: "📋",
  },
  {
    id: "solarpro",
    featured: true,
    label: "RÉSUMÉ FLAGSHIP · COMMERCIAL APP · SOLD FOR ₹50K",
    headline: "SolarPro: Solar Installation & Service Management Platform",
    subhead: "Production Flutter Android app digitizing 4 solar operations across 4 user roles",
    body: "Built at RightAds Digital Pvt. Ltd. using Flutter, Dart, Firebase, and Supabase — delivered and sold to the client for ₹50K. Features lead tracking, customer onboarding, payment verification, workforce management, KEDL paperwork, and document uploads.",
    stack: ["Flutter", "Dart", "Firebase", "Supabase", "Android", "RBAC"],
    live: "https://github.com/jadaunaryansingh",
    size: "medium",
    column: "col-span-12 md:col-span-6",
    emoji: "☀️",
  },
  {
    id: "vaanisetu",
    featured: true,
    label: "RÉSUMÉ FLAGSHIP · SIH 2026 WINNER (1 OF 480 TEAMS)",
    headline: "VaaniSetu: Offline Hindi–Santali Voice Bridge",
    subhead: "100% offline on-device ONNX speech recognition, translation & TTS (~3s latency)",
    body: "Sole Flutter Developer on Team EKATRA — won 1st Prize (1 of 480 teams, ₹10,000 award) at SIH 2026 Internal Round. Chains Sherpa-ONNX, IndicTrans2, and Piper VITS locally via ONNX Runtime with Class 1–5 lessons and Teacher/Student views.",
    stack: ["Flutter", "Dart", "Sherpa-ONNX", "IndicTrans2", "Piper VITS", "ONNX Runtime"],
    live: "https://github.com/jadaunaryansingh",
    size: "medium",
    column: "col-span-12 md:col-span-6",
    emoji: "🏆",
  },
  {
    id: "krugerx-browser",
    featured: false,
    label: "FEATURED BROWSER ECOSYSTEM / AI ENGINE · LIVE",
    headline: "KrugerX: AI-Powered Multi-Platform Browser & Engine",
    subhead: "Cross-platform Flutter browser client with multi-provider AI backend engine",
    body: "KrugerX is a modern AI-powered browser ecosystem live at krugerx.tech. Features a multi-platform Flutter client (Android, iOS, Windows, macOS, Linux, Web), an async FastAPI backend (Supabase PostgreSQL, Redis, Celery), and a multi-provider AI engine unifying OpenAI, Gemini, Claude, Groq, and local Ollama LLMs.",
    stack: ["Flutter", "Dart", "FastAPI", "Python 3.13", "Supabase", "Redis", "Celery", "OpenAI", "Gemini", "Claude", "Groq", "Ollama"],
    live: "https://www.krugerx.tech/",
    size: "large",
    column: "col-span-12",
    emoji: "🌐",
  },
  {
    id: "legally-app",
    label: "WEB TECH / LEGAL SERVICES",
    headline: "Legally Web Platform — Interactive AI Legal Workspace",
    subhead: "Web-based legal assistant, document builder, and attorney matching portal",
    body: "Legally Web Platform simplifies complex legal jargon, automates document workflows, and connects users with local legal services. Features a responsive web interface with real-time Firebase cloud synchronization.",
    stack: ["React", "Web Platform", "Firebase", "Legal Tech", "APIs", "UI/UX"],
    live: "https://legally2026.netlify.app/",
    size: "medium",
    column: "col-span-12 md:col-span-6",
    emoji: "⚖️",
  },
  {
    id: "ai-agent-arch",
    label: "AGENTIC AI",
    headline: "Building Autonomous AI Agent Ecosystems",
    subhead: "Multi-agent planning, RAG pipelines, and orchestrator",
    body: "An advanced agentic system implementing autonomous workflows, memory stores, tool-calling pipelines, and task orchestration powered by Groq's high-speed inference engine.",
    stack: ["Groq", "Appwrite", "AI Agents", "LLMs", "RAG", "LangChain"],
    live: "https://web-silk-six-36.vercel.app/",
    size: "medium",
    column: "col-span-12 md:col-span-6",
    emoji: "🤖",
  },
  {
    id: "voice-auth",
    label: "AI SECURITY",
    headline: "Voice Becomes The New Password",
    subhead: "AI-powered authentication system using voice biometrics",
    body: "A secure verification system verifying users based on voiceprints and speech patterns. Features advanced audio preprocessing, speaker verification, and deep learning identity matching.",
    stack: ["Python", "Machine Learning", "Speech Recognition", "Deep Learning", "FastAPI"],
    live: "https://mini-project-7k5l.onrender.com",
    size: "medium",
    column: "col-span-12 md:col-span-6",
    emoji: "🎙️",
  },
  {
    id: "travel-itinerary",
    label: "CONSUMER TECHNOLOGY",
    headline: "Exploring India Through Intelligent Travel Planning",
    subhead: "AI-powered personalized travel itineraries and route optimizer",
    body: "Generates custom multi-city Indian itineraries and destination recommendations based on budget and duration, utilizing LLM generation and travel APIs inside a user-friendly Next.js dashboard.",
    stack: ["Next.js", "React", "AI APIs", "Travel APIs", "Tailwind"],
    live: "https://travelitiniarybyaryan.netlify.app/",
    size: "medium",
    column: "col-span-12 md:col-span-6",
    emoji: "🗺️",
  },
  {
    id: "cab-i-net",
    label: "CONSUMER TECHNOLOGY",
    headline: "Startup Reinvents Cab Fare Comparison Using AI",
    subhead: "AI-powered smart cab aggregation platform comparing real-time fares",
    body: "CAB-I-NET is a real-time cab aggregator comparing Uber, Ola, and Rapido. The platform features intelligent route analysis, smart ride suggestions, Firebase Auth, Stripe/Razorpay integration, and a premium glassmorphism interface.",
    stack: ["FlutterFlow", "React", "Firebase", "Google Maps", "Razorpay", "AI"],
    live: "https://cab-i-net.netlify.app/",
    size: "large",
    column: "col-span-12",
    emoji: "🚖",
  },
  {
    id: "enterprise-predictor",
    label: "ENTERPRISE AI",
    headline: "AI Predicts Enterprise Growth Before It Happens",
    subhead: "Predictive growth and revenue analytics platform",
    body: "An intelligent forecasting system designed to predict business revenue, perform risk assessment, and analyze operational growth using historical metrics and machine learning.",
    stack: ["Python", "Pandas", "Machine Learning", "Data Analytics", "FastAPI"],
    live: "https://ai-demand-inventory.onrender.com",
    size: "medium",
    column: "col-span-12 md:col-span-6",
    emoji: "📈",
  },
  {
    id: "jailbreak",
    label: "AI SECURITY / IEEE",
    headline: "Exploring AI Prompt Security & Jailbreak Detection",
    subhead: "Cybersecurity prompt injection and LLM vulnerability showcase",
    body: "Built for an IEEE event to demonstrate real prompt injection techniques, LLM safety loopholes, and AI jailbreak prevention strategies. Highlights robust system prompt engineering.",
    stack: ["React", "AI APIs", "Python", "Prompt Engineering", "Web Security"],
    live: "https://jailbreaking.netlify.app/",
    size: "medium",
    column: "col-span-12 md:col-span-6",
    emoji: "🔓",
  },
  {
    id: "primetrade",
    label: "FINANCIAL INTELLIGENCE",
    headline: "AI-Driven Financial Intelligence & Trading Insights",
    subhead: "Market trend monitoring and predictive analytics dashboard",
    body: "Provides real-time financial data visualization, market trend analysis, and predictive trading insights powered by custom-trained machine learning models.",
    stack: ["Python", "AI Models", "Data Analytics", "React", "Chart.js"],
    live: "https://primetradeaibyaryan.netlify.app/",
    size: "medium",
    column: "col-span-12 md:col-span-6",
    emoji: "💸",
  },
  {
    id: "clothing-ai",
    label: "CONSUMER AI",
    headline: "AI Personal Stylist Powered By Gemini",
    subhead: "Personalized outfit recommendation engine using Gemini AI",
    body: "Suggests clothing style combinations, trending fashion wear, and occasion-specific outfit recommendations based on user characteristics and Gemini's multimodal reasoning.",
    stack: ["Gemini AI", "React", "Python", "Recommendation Systems", "APIs"],
    live: "https://clothing-recommendation-by-aryan-powered.onrender.com",
    size: "medium",
    column: "col-span-12 md:col-span-6",
    emoji: "👕",
  },
  {
    id: "cancer-research",
    label: "MEDICAL RESEARCH",
    headline: "Enhancing Cancer Treatment Through Chemosensitisation",
    subhead: "Data analysis of drug interactions and compound effectiveness",
    body: "A scientific computing project studying chemical compounds and biological mechanisms to improve cancer cell chemosensitisation, backed by detailed data analysis and research.",
    stack: ["Research", "Data Analysis", "Scientific Computing", "Python"],
    live: "https://ml-project-final-aryan-ayush-palak.onrender.com",
    size: "medium",
    column: "col-span-12 md:col-span-6",
    emoji: "🔬",
  },
  {
    id: "brain-stroke",
    label: "HEALTHCARE AI",
    headline: "AI-Assisted Early Stroke Detection For Smarter Healthcare",
    subhead: "Predictive ML models analyzing medical risk datasets",
    body: "Identifies early warning indicators of brain strokes using patient clinical datasets. Employs machine learning algorithms to generate risk assessments and healthcare insights.",
    stack: ["Python", "Machine Learning", "Healthcare AI", "Data Analytics"],
    live: "https://bsd-system.onrender.com",
    size: "medium",
    column: "col-span-12 md:col-span-6",
    emoji: "🧠",
  },
  {
    id: "newspaper-portfolio",
    label: "CREATIVE TECH",
    headline: "Turning A Developer Portfolio Into A Living Newspaper",
    subhead: "Cinematic realistic 1930s-1940s interactive newspaper site",
    body: "Features 3D page-flip physics, paper texture shaders, vintage letterpress typography, and responsive editorial column grids. Powered by GSAP, Framer Motion, and Next.js.",
    stack: ["Next.js", "Tailwind CSS", "Framer Motion", "GSAP", "React PageFlip"],
    live: "https://github.com/jadaunaryansingh/Portfolio_Aryan",
    size: "medium",
    column: "col-span-12 md:col-span-6",
    emoji: "📰",
  },
  {
    id: "rag-groq",
    label: "RETRIEVAL-AUGMENTED SYSTEMS",
    headline: "High-Speed Retrieval-Augmented AI Systems",
    subhead: "Lightning-fast RAG pipelines with semantic vector search",
    body: "Implements high-speed semantic document search and context-aware responses by parsing unstructured files and indexing vector embeddings, using Groq's ultra-low latency API.",
    stack: ["Groq", "LangChain", "Vector Databases", "LLMs", "Python"],
    live: "https://ragmodelpoweredbygrok-1.onrender.com",
    size: "medium",
    column: "col-span-12 md:col-span-6",
    emoji: "⚡",
  },
  {
    id: "quizmaker",
    label: "EDTECH",
    headline: "Generating Intelligent Assessments With AI",
    subhead: "Dynamic quiz maker with assessment evaluation",
    body: "Generates custom assessment sheets, evaluating questions on-the-fly and outputting analytics.",
    stack: ["React", "AI APIs", "Python", "FastAPI", "Netlify"],
    live: "https://quizmakerbyaryan.netlify.app/",
    size: "medium",
    column: "col-span-12 md:col-span-6",
    emoji: "📝",
  },
  {
    id: "sentiment-ai",
    label: "NATURAL LANGUAGE PROCESSING",
    headline: "Understanding Human Emotion Through AI",
    subhead: "Real-time sentiment and opinion classification model",
    body: "An NLP system analyzing textual comments, social feeds, and reviews. Classifies emotions and classifies sentiment categories utilizing machine learning classifiers.",
    stack: ["Python", "NLP", "Machine Learning", "FastAPI"],
    live: "https://sentimentanalysisbyaryan.netlify.app/",
    size: "medium",
    column: "col-span-12 md:col-span-6",
    emoji: "💬",
  },
  {
    id: "legally-apk",
    label: "MOBILE TECH / FLUTTER APP",
    headline: "Legally Mobile App — Flutter Android APK Release",
    subhead: "Cross-platform Flutter & Dart mobile application for legal assistance",
    body: "The native Android mobile package (APK) of Legally, built with Flutter & Dart. Provides on-the-go legal assistance, mobile document generation, and real-time Firebase mobile backend integration.",
    stack: ["Flutter", "Dart", "Android APK", "Mobile App", "Firebase"],
    live: "https://github.com/jadaunaryansingh/Legally_Flutter_App/releases/tag/v1.0.0",
    size: "medium",
    column: "col-span-12 md:col-span-6",
    emoji: "📱",
  },
  {
    id: "jaipur-hospital-chatbot",
    label: "WEB SCRAPING / AI CHATBOT",
    headline: "Jaipur Hospital Booking Chatbot",
    subhead: "BeautifulSoup-powered web scraper and hospital booking chatbot",
    body: "A chatbot platform scraping live hospital and booking data from Jaipur clinical registries using BeautifulSoup. Deploys conversational agents that guide patients through scheduling and resource checks.",
    stack: ["Python", "BeautifulSoup", "Web Scraping", "FastAPI", "Chatbots"],
    live: "https://chatbot-hospitals.onrender.com/",
    size: "medium",
    column: "col-span-12 md:col-span-6",
    emoji: "🩺",
  },
  {
    id: "neuralflow-ai",
    label: "GENERATIVE AI / GROQ LPU",
    headline: "NeuralFlow AI — Hyper-Speed Groq LPU Studio",
    subhead: "AI workbench with streaming chat, live code studio, and prompt architect",
    body: "A high-performance AI workbench built on Groq's LPU for ultra-fast completions. Features sub-millisecond SSE streaming with live t/s and TTFT diagnostics, a sandboxed live code generation studio, an agentic prompt architect, reasoning-chain views for DeepSeek-R1, and a dual-mode pipeline that falls back to direct Groq streaming when the FastAPI backend is offline.",
    stack: ["React 19", "Vite", "Groq LPU", "FastAPI", "SSE Streaming", "DeepSeek-R1", "Highlight.js", "Python"],
    live: "https://github.com/jadaunaryansingh/NeuralFlow-AI",
    size: "medium",
    column: "col-span-12 md:col-span-6",
    emoji: "🧬",
  },
  {
    id: "carelink",
    label: "FEATURED HEALTHCARE PLATFORM / FULL-STACK · LIVE",
    headline: "CareLink: One Connected Healthcare Platform For India",
    subhead: "Government, hospital, doctor, patient and health-creator portals on one backend, one database and one sign-in",
    body: "CareLink connects India's disconnected health system across 5 portals on web and mobile. Patients raise emergencies and nearby approved hospitals must accept within a deadline, or the case escalates to a government coordinator. Hospitals manage wards, beds and admissions with live district-level ICU and ventilator capacity. Patients book real free slots and receive prescriptions. Backed by a FastAPI and Supabase Postgres backend with 72 automated tests, a React 19 web app and a Flutter mobile client, deployed on AWS (CloudFront, S3, EC2) with Docker.",
    stack: ["FastAPI", "Python 3.12", "React 19", "TypeScript", "Vite", "Flutter", "Supabase", "PostgreSQL", "AWS", "Docker"],
    live: "https://github.com/jadaunaryansingh/CareLink",
    size: "large",
    column: "col-span-12",
    emoji: "💠",
  },
  {
    id: "fashion-mnist",
    label: "COMPUTER VISION / DEEP LEARNING",
    headline: "Classifying Fashion Products With Deep Learning",
    subhead: "Full-stack Fashion MNIST classifier with a live inference API and web interface",
    body: "A full-stack image classification app that identifies 10 clothing categories (T-shirt, Trouser, Pullover, Dress, Coat, Sandal, Shirt, Sneaker, Bag, Ankle Boot) from 28x28 grayscale images. Includes a model training notebook, a PyTorch model exported to ONNX for lightweight serverless inference, a Python REST API with /predict and /health endpoints, a React and Vite frontend, and Docker and Vercel deployment.",
    stack: ["PyTorch", "ONNX Runtime", "scikit-learn", "Flask", "FastAPI", "React", "Vite", "Docker", "Vercel"],
    live: "https://fashion-mnist-product-classificatio.vercel.app",
    size: "medium",
    column: "col-span-12 md:col-span-6",
    emoji: "👗",
  },
];

const byId = (id: string) => projects.find((p) => p.id === id)!;

function ProjectThumbnail({ id, size, emoji }: { id: string; size: string; emoji: string }) {
  const palettes: Record<string, [string, string]> = {
    "solarpro":                  ["#10281c", "#4ade80"],
    "vaanisetu":                 ["#261a0e", "#e8c04a"],
    "krugerx-browser":           ["#0f172a", "#00B4AB"],
    "project-management-system": ["#1e1b4b", "#818cf8"],
    "cab-i-net":                 ["#1a1a2a", "#c9a227"],
    "travel-itinerary":          ["#2a1a1a", "#e8d5b0"],
    "voice-auth":                ["#1a2a2a", "#e8c04a"],
    "jailbreak":                 ["#3a1a1a", "#e8d5b0"],
    "enterprise-predictor":       ["#2a2a3a", "#f5e9d4"],
    "primetrade":                ["#1a3a2a", "#c9a227"],
    "clothing-ai":               ["#2a1a2a", "#e8d5b0"],
    "cancer-research":           ["#1a2a3a", "#e8d5b0"],
    "brain-stroke":              ["#2a2a1a", "#e8c04a"],
    "newspaper-portfolio":       ["#1a1a1a", "#f5e9d4"],
    "ai-agent-arch":             ["#2a1a3a", "#e8c04a"],
    "rag-groq":                  ["#1a2a1a", "#c9a227"],
    "quizmaker":                 ["#2a1a2a", "#e8d5b0"],
    "zorvyn-backend":            ["#1a1a2a", "#c9a227"],
    "legally-app":               ["#2a2a1a", "#e8c04a"],
    "legally-apk":               ["#1a2a3a", "#e8c04a"],
    "sentiment-ai":              ["#1a2a2a", "#f5e9d4"],
    "jaipur-hospital-chatbot":    ["#1a2a2a", "#e8d5b0"],
    "neuralflow-ai":             ["#0f1a2e", "#7dd3fc"],
    "carelink":                  ["#0b2a2e", "#2dd4bf"],
    "fashion-mnist":             ["#2a1a2a", "#f0abfc"],
  };
  const [bg, accent] = palettes[id] || ["#1a1a1a", "#c9a227"];

  return (
    <div
      className={`relative overflow-hidden border-b border-ink ${size === "large" ? "h-44" : "h-32"}`}
      style={{ background: bg }}
    >
      <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={`h-${id}`} x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="2" fill={accent} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#h-${id})`} />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center flex-col gap-2">
        <motion.span
          style={{ fontSize: "2.5rem" }}
          whileHover={{ scale: 1.18, rotate: [0, -6, 6, 0] }}
          transition={{ duration: 0.35 }}
        >
          {emoji}
        </motion.span>
        <span style={{ fontFamily: "'Abril Fatface', cursive", color: accent, fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>
          {id.replace(/-/g, " ")}
        </span>
      </div>
    </div>
  );
}

function ProjectCard({ project, index = 0 }: { project: (typeof projects)[number]; index?: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      layout
      className={`article-card border-2 border-ink overflow-hidden cursor-pointer hover:bg-cream hover:bg-opacity-35 transition-all duration-300 ${project.column}`}
      onClick={() => window.open(project.live, "_blank", "noopener,noreferrer")}
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.96 }}
      transition={{ duration: 0.42, delay: Math.min(index * 0.05, 0.3), ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, boxShadow: "0 8px 20px rgba(0,0,0,0.12)" }}
    >
      <ProjectThumbnail id={project.id} size={project.size} emoji={project.emoji} />

      <div className="p-3">
        <p className="label-text text-xs text-gold font-bold mb-1">{project.label}</p>
        <h3 className="headline-md text-ink ink-bleed mb-1">{project.headline}</h3>
        <p className="font-playfair italic text-ink-faded text-sm mb-2">{project.subhead}</p>

        <div className="h-px bg-ink opacity-20 mb-2" />
        <p className="body-text text-xs text-ink-faded">{project.body}</p>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 overflow-hidden"
            >
              <p className="body-text text-xs text-ink-faded italic">
                Every line of code in this project reflects my commitment to building
                robust digital systems that solve real-world problems.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stack + CTAs */}
        <div className="flex flex-wrap gap-1 mt-3 mb-2">
          {project.stack.map((tech) => (
            <span key={tech} className="border border-ink px-1.5 py-0.5 label-text text-xs">
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            id={`project-more-${project.id}`}
            onClick={(e) => {
              e.stopPropagation();
              setExpanded(!expanded);
            }}
            className="label-text text-xs font-bold text-gold border-b border-gold hover:text-ink hover:border-ink transition-colors cursor-pointer relative z-10"
          >
            {expanded ? "CLOSE ↑" : "READ MORE →"}
          </button>
          <span
            className="label-text text-xs font-bold border border-ink px-2 py-0.5 hover:bg-ink hover:text-paper transition-colors"
          >
            {project.live.includes("github.com") ? "VIEW ON GITHUB ➔" : "LIVE ↗"}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Page4Projects({ onNavigate }: { onNavigate?: (page: number) => void }) {
  const [activeTab, setActiveTab] = useState<"ALL" | "IMPORTANT" | "OTHER">("ALL");

  const importantIds = ["project-management-system", "solarpro", "vaanisetu"];
  const otherIds = projects.filter((p) => !importantIds.includes(p.id)).map((p) => p.id);

  const tabs: { id: "ALL" | "IMPORTANT" | "OTHER"; label: string }[] = [
    { id: "ALL", label: "ALL PROJECTS" },
    { id: "IMPORTANT", label: "★ IMPORTANT (RÉSUMÉ)" },
    { id: "OTHER", label: "OTHER PROJECTS" },
  ];

  return (
    <article className="newspaper-page min-h-screen paper-aged grain-overlay">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="text-center mb-4">
          <span className="label-text text-xs text-gold font-bold tracking-widest">
            TECHNOLOGY & INNOVATION DESK · 40+ SHIPPED & IN-PROGRESS PROJECTS
          </span>
          <OrnateRule thick />
          <motion.h2
            className="headline-xl ink-bleed my-3"
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            40+ Projects That
            <br />
            Rewrite The Rules
          </motion.h2>
          <OrnateRule thick />
          <p className="label-text text-xs text-ink-faded mt-2">
            ALL PROJECTS BUILT & DEPLOYED · ARYAN SINGH JADAUN · GLA UNIVERSITY
          </p>
        </div>

        {/* Animated View Switcher (Original Newspaper Style) */}
        <div className="flex justify-center mt-5 mb-4">
          <div className="inline-flex flex-wrap justify-center gap-1 border-2 border-ink bg-paper p-1">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-4 py-1.5 label-text text-xs font-bold transition-colors cursor-pointer ${
                    isActive ? "text-paper" : "text-ink hover:text-gold"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-tab-indicator"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 bg-ink"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Two-Section Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-12 gap-4 mt-4"
          >
            {(activeTab === "ALL" || activeTab === "IMPORTANT") && (
              <>
                <div className="col-span-12">
                  <SectionDivider label="IMPORTANT PROJECTS · FEATURED ON RÉSUMÉS" />
                </div>
                {importantIds.map((id, idx) => (
                  <ProjectCard key={id} project={byId(id)} index={idx} />
                ))}
              </>
            )}

            {activeTab === "ALL" && (
              <div className="col-span-12">
                <AdBlock
                  title="954 Live Users · ₹80K Funded · ₹50K App Sold"
                  body="Procksi (GLAPMS), SolarPro, and SIH 2026 winner VaaniSetu lead a portfolio of 40+ deployed systems across React, FastAPI, Flutter & AI."
                  cta="CONTACT NOW →"
                  onClick={() => onNavigate?.(10)}
                  className="max-w-md mx-auto my-2"
                />
              </div>
            )}

            {(activeTab === "ALL" || activeTab === "OTHER") && (
              <>
                <div className="col-span-12">
                  <SectionDivider label="OTHER PROJECTS" />
                </div>
                {otherIds.map((id, idx) => (
                  <ProjectCard key={id} project={byId(id)} index={idx} />
                ))}
              </>
            )}
          </motion.div>
        </AnimatePresence>

        {/* GitHub link note */}
        <div className="mt-6 border-2 border-ink p-4">
          <p className="label-text text-xs font-bold text-center mb-2">── ADDITIONAL PROJECTS & SOURCE CODE ──</p>
          <p className="body-text text-xs text-ink-faded text-center">
            All repository archives, command-line scripts, database schemas, and AI workflow templates
            are documented on GitHub.
          </p>
          <div className="flex justify-center mt-2">
            <a
              href="https://github.com/jadaunaryansingh"
              target="_blank"
              rel="noopener noreferrer"
              id="github-archive-link"
              className="label-text text-xs font-bold border border-ink px-3 py-1.5 hover:bg-ink hover:text-paper transition-colors"
            >
              VIEW ALL ON GITHUB →
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
