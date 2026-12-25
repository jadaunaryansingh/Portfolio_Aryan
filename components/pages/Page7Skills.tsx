"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { OrnateRule, SectionDivider } from "@/components/newspaper/Typography";
import VintageStamp from "@/components/newspaper/VintageStamp";

type TrackKey = "ALL" | "FULLSTACK" | "FLUTTER" | "AI_CLOUD";

interface Pillar {
  id: string;
  folio: string;
  title: string;
  subtitle: string;
  tracks: Exclude<TrackKey, "ALL">[];
  accent: string;
  strength: number; // out of 5 segmented blocks
  primarySkills: string[];
  patterns: { label: string; detail: string }[];
  provenIn: string;
}

const pillars: Pillar[] = [
  {
    id: "frontend-web",
    folio: "01",
    title: "Frontend & Full-Stack Web",
    subtitle: "Interactive UI systems, role-based portals & modern React architecture",
    tracks: ["FULLSTACK"],
    accent: "#1f4e79",
    strength: 5,
    primarySkills: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5 & CSS3", "Responsive UI"],
    patterns: [
      { label: "Multi-Portal UIs", detail: "4 role portals (Admin, Panel, Student, Mentor) in one repo" },
      { label: "Motion & UX", detail: "Framer Motion choreography, SSE streaming UIs, accessible layouts" },
    ],
    provenIn: "Procksi (954 live students) · CareLink Web · The Developer Daily",
  },
  {
    id: "flutter-mobile",
    folio: "02",
    title: "Flutter & Cross-Platform Apps",
    subtitle: "Single Dart codebase shipping to Android, iOS, Web & Desktop",
    tracks: ["FLUTTER"],
    accent: "#2e7d32",
    strength: 5,
    primarySkills: ["Flutter 3.x", "Dart", "Provider", "Riverpod", "Navigator 2.0", "Platform Channels", "Dart Isolates", "Android / iOS / Desktop"],
    patterns: [
      { label: "Offline-First", detail: "Local state persistence, background isolates & low-connectivity sync" },
      { label: "Commercial Delivery", detail: "Multi-role field workflows, KEDL paperwork & document uploads" },
    ],
    provenIn: "SolarPro (₹50K client sale) · VaaniSetu (SIH Winner) · KrugerX Browser",
  },
  {
    id: "backend-systems",
    folio: "03",
    title: "Backend Systems & Microservices",
    subtitle: "High-throughput APIs, async job pipelines & secure multi-tenant auth",
    tracks: ["FULLSTACK", "FLUTTER"],
    accent: "#7c3aed",
    strength: 5,
    primarySkills: ["FastAPI", "Node.js", "Express.js", "REST APIs", "JWT Auth", "RBAC", "WebSockets", "Microservices", "Celery"],
    patterns: [
      { label: "Async Orchestration", detail: "Redis queues, Celery workers & real-time WebSocket notifications" },
      { label: "Production Testing", detail: "Automated test suites (72 tests in CareLink), OpenAPI specs" },
    ],
    provenIn: "Procksi FastAPI Microservices · CareLink Backend · KrugerX Engine",
  },
  {
    id: "ai-agentic-onnx",
    folio: "04",
    title: "Agentic AI, LLMs & On-Device ML",
    subtitle: "Autonomous multi-agent workflows, RAG & zero-internet ONNX inference",
    tracks: ["AI_CLOUD", "FLUTTER", "FULLSTACK"],
    accent: "#b8891e",
    strength: 5,
    primarySkills: ["LangChain", "LangGraph", "RAG", "ONNX Runtime", "Sherpa-ONNX", "IndicTrans2", "Piper VITS", "OpenAI / Gemini / Claude / Groq", "PyTorch", "Scikit-Learn"],
    patterns: [
      { label: "On-Device Inference", detail: "~3s offline ASR → Translation → TTS pipeline on Android hardware" },
      { label: "Autonomous Agents", detail: "GitHub Analytics Agent (2–3m audit) & 3-stage Twilio escalation" },
    ],
    provenIn: "VaaniSetu (1 of 480 teams) · Procksi AI Agents · LinuxWorld (53 modules)",
  },
  {
    id: "databases-data",
    folio: "05",
    title: "Databases & Microsoft Data Engineering",
    subtitle: "Relational modeling, real-time BaaS & certified Azure/Fabric pipelines",
    tracks: ["FULLSTACK", "FLUTTER", "AI_CLOUD"],
    accent: "#0078d4",
    strength: 5,
    primarySkills: ["PostgreSQL", "Supabase", "Firebase (Auth · Firestore · RTDB)", "Redis", "MySQL", "Microsoft Fabric (DP-700)", "Azure Data (DP-900)"],
    patterns: [
      { label: "Hybrid Sync", detail: "Combining Firebase Auth/Firestore with Supabase Postgres & Redis cache" },
      { label: "Certified Data Stack", detail: "Microsoft Fabric Data Engineer Associate & Azure Data Fundamentals" },
    ],
    provenIn: "Microsoft DP-700 & DP-900 Certified · Procksi · SolarPro · CareLink",
  },
  {
    id: "cloud-devops-lang",
    folio: "06",
    title: "Cloud, DevOps & Core Languages",
    subtitle: "Containerized AWS deployments, CI/CD automation & polyglot fluency",
    tracks: ["AI_CLOUD", "FULLSTACK"],
    accent: "#9b2226",
    strength: 5,
    primarySkills: ["AWS (EC2 · S3 · Lambda · CloudFront)", "Docker", "CI/CD", "GitHub Actions", "Jenkins", "Linux / RHEL", "Git", "Python", "Dart", "Java", "SQL"],
    patterns: [
      { label: "Automated Shipping", detail: "Docker Compose, GitHub Actions & Jenkins pipelines on AWS/RHEL" },
      { label: "Core Languages", detail: "Python & Dart daily drivers + TypeScript, JavaScript, Java & SQL" },
    ],
    provenIn: "AWS CloudFront/EC2/S3 Deployments · Microsoft AZ-900 · LinuxWorld CI/CD",
  },
];

const trackBriefs: Record<
  TrackKey,
  { badge: string; headline: string; summary: string; cta: string; targetPage: number }
> = {
  ALL: {
    badge: "COMPLETE SPECTRUM · 6 ENGINEERING PILLARS",
    headline: "Full-Stack Web + Cross-Platform Flutter + Production AI & Data",
    summary:
      "Every capability below is backed by shipped software — 954 live university users, a ₹50K commercial client app, an SIH 2026 championship win, and 4 Microsoft certifications.",
    cta: "INSPECT FLAGSHIP PROJECTS →",
    targetPage: 3,
  },
  FULLSTACK: {
    badge: "FULL-STACK DEVELOPER TRACK · REACT · FASTAPI · NODE.JS",
    headline: "Production Web Platforms, Role-Based Microservices & Cloud Deployments",
    summary:
      "Specialized in React/Next.js frontends, FastAPI & Node.js backends, PostgreSQL/Supabase/Redis data layers, JWT/RBAC security, and Dockerized AWS infrastructure.",
    cta: "OPEN FULL-STACK RÉSUMÉ →",
    targetPage: 10,
  },
  FLUTTER: {
    badge: "FLUTTER DEVELOPER TRACK · ANDROID · iOS · WEB · DESKTOP",
    headline: "Cross-Platform Dart Apps, Offline-First Architecture & On-Device ONNX ML",
    summary:
      "Shipping production Flutter 3.x apps with Provider/Riverpod, Platform Channels, Dart Isolates, Firebase/Supabase sync, and local ONNX neural inference.",
    cta: "OPEN FLUTTER RÉSUMÉ →",
    targetPage: 10,
  },
  AI_CLOUD: {
    badge: "AI, DATA & CLOUD TRACK · 4× MICROSOFT CERTIFIED",
    headline: "Agentic AI Systems, On-Device ML Inference, AWS & Microsoft Fabric",
    summary:
      "Combining LangChain/LangGraph agents, RAG, ONNX Runtime, Docker/AWS deployments, and Microsoft Fabric Data Engineer Associate (DP-700) credentials.",
    cta: "VIEW CERTIFICATIONS VAULT →",
    targetPage: 6,
  },
};

const allTechIndex: { name: string; group: string }[] = [
  { name: "React.js", group: "Frontend" },
  { name: "Next.js", group: "Frontend" },
  { name: "TypeScript", group: "Language" },
  { name: "JavaScript", group: "Language" },
  { name: "Tailwind CSS", group: "Frontend" },
  { name: "Flutter 3.x", group: "Mobile" },
  { name: "Dart", group: "Language" },
  { name: "Provider", group: "Mobile" },
  { name: "Riverpod", group: "Mobile" },
  { name: "Navigator 2.0", group: "Mobile" },
  { name: "Platform Channels", group: "Mobile" },
  { name: "Dart Isolates", group: "Mobile" },
  { name: "Offline-First", group: "Architecture" },
  { name: "FastAPI", group: "Backend" },
  { name: "Node.js", group: "Backend" },
  { name: "Express.js", group: "Backend" },
  { name: "REST APIs", group: "Backend" },
  { name: "JWT Auth", group: "Backend" },
  { name: "RBAC", group: "Architecture" },
  { name: "WebSockets", group: "Backend" },
  { name: "Microservices", group: "Architecture" },
  { name: "Celery", group: "Backend" },
  { name: "Python", group: "Language" },
  { name: "Java", group: "Language" },
  { name: "SQL", group: "Language" },
  { name: "PostgreSQL", group: "Database" },
  { name: "MySQL", group: "Database" },
  { name: "Supabase", group: "Database" },
  { name: "Firebase Auth", group: "Database" },
  { name: "Firestore", group: "Database" },
  { name: "Realtime DB", group: "Database" },
  { name: "Redis", group: "Database" },
  { name: "Microsoft Fabric", group: "Data" },
  { name: "Azure (AZ/AI/DP-900)", group: "Cloud" },
  { name: "AWS EC2", group: "Cloud" },
  { name: "AWS S3", group: "Cloud" },
  { name: "AWS Lambda", group: "Cloud" },
  { name: "AWS CloudFront", group: "Cloud" },
  { name: "Docker", group: "DevOps" },
  { name: "CI/CD", group: "DevOps" },
  { name: "GitHub Actions", group: "DevOps" },
  { name: "Jenkins", group: "DevOps" },
  { name: "Linux / RHEL", group: "DevOps" },
  { name: "Git & GitHub", group: "DevOps" },
  { name: "LangChain", group: "AI" },
  { name: "LangGraph", group: "AI" },
  { name: "RAG", group: "AI" },
  { name: "ONNX Runtime", group: "AI" },
  { name: "Sherpa-ONNX", group: "AI" },
  { name: "IndicTrans2", group: "AI" },
  { name: "Piper VITS", group: "AI" },
  { name: "OpenAI API", group: "AI" },
  { name: "Gemini API", group: "AI" },
  { name: "Claude API", group: "AI" },
  { name: "Groq LPU", group: "AI" },
  { name: "PyTorch", group: "AI" },
  { name: "Scikit-Learn", group: "AI" },
];

function AnimatedCounter({ value, label, sub }: { value: string; label: string; sub: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  const target = parseInt(value.replace(/\D/g, ""), 10) || 0;
  const suffix = value.replace(/\d/g, "");

  useEffect(() => {
    if (!isInView || target === 0) return;
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 24));
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      setCount(current);
      if (current >= target) clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <div ref={ref} className="press-card p-3.5 text-center">
      <p className="font-abril text-2xl sm:text-3xl text-ink leading-none">
        {target > 0 ? `${count}${suffix}` : value}
      </p>
      <p className="label-text text-[10px] font-bold text-gold mt-1.5">{label}</p>
      <p className="label-text text-[9px] text-ink-faded">{sub}</p>
    </div>
  );
}

export default function Page7Skills({ onNavigate }: { onNavigate?: (page: number) => void }) {
  const [activeTrack, setActiveTrack] = useState<TrackKey>("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const visiblePillars =
    activeTrack === "ALL"
      ? pillars
      : pillars.filter((p) => p.tracks.includes(activeTrack));

  const filteredTech = searchQuery.trim()
    ? allTechIndex.filter(
        (t) =>
          t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.group.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : allTechIndex;

  const currentBrief = trackBriefs[activeTrack];

  const tracks: { id: TrackKey; label: string }[] = [
    { id: "ALL", label: "ALL PILLARS (6)" },
    { id: "FULLSTACK", label: "FULL-STACK TRACK" },
    { id: "FLUTTER", label: "FLUTTER & MOBILE" },
    { id: "AI_CLOUD", label: "AI, DATA & CLOUD" },
  ];

  return (
    <article className="newspaper-page min-h-screen paper-aged grain-overlay pb-20">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="text-center mb-5">
          <div className="flex items-center justify-between border-b border-ink pb-1 mb-2 text-[10px] label-text text-ink-faded">
            <span>SECTION G · ENGINEERING SPECIFICATION</span>
            <span className="text-gold font-bold">★ DUAL-TRACK CAPABILITY MATRIX ★</span>
            <span>PRODUCTION VERIFIED</span>
          </div>
          <OrnateRule thick />
          <motion.h2
            className="headline-xl ink-bleed my-3"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Engineering Spec &amp;
            <br />
            Technical Arsenal
          </motion.h2>
          <OrnateRule thick />
          <p className="label-text text-xs text-ink-faded mt-2">
            6 ARCHITECTURAL PILLARS · 55+ PRODUCTION TECHNOLOGIES · FULL-STACK, FLUTTER &amp; AI/DATA
          </p>
        </div>

        {/* KPI Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <AnimatedCounter value="6" label="Core Pillars" sub="End-To-End Stack" />
          <AnimatedCounter value="55+" label="Production Tools" sub="Battle-Tested Daily" />
          <AnimatedCounter value="4" label="Microsoft Certs" sub="DP-700 · DP/AI/AZ-900" />
          <AnimatedCounter value="40+" label="GitHub Repos" sub="Shipped Systems" />
        </div>

        {/* Track Switcher */}
        <div className="flex justify-center mb-5">
          <div className="inline-flex flex-wrap justify-center gap-1.5 border-2 border-ink bg-cream p-1.5 shadow-[4px_4px_0_#141210]">
            {tracks.map((track) => {
              const active = activeTrack === track.id;
              return (
                <button
                  key={track.id}
                  onClick={() => setActiveTrack(track.id)}
                  className={`relative px-3.5 py-2 label-text text-[11px] font-bold transition-colors cursor-pointer ${
                    active ? "text-paper" : "text-ink hover:text-gold"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-track-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 bg-ink"
                    />
                  )}
                  <span className="relative z-10">{track.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Track Readiness Brief */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTrack}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="bg-ink text-paper border-2 border-ink p-4 sm:p-5 mb-7 shadow-[5px_5px_0_#b8891e] flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="flex-1">
              <p className="label-text text-[10px] font-bold tracking-widest text-gold mb-1">
                ★ {currentBrief.badge}
              </p>
              <h3 className="font-playfair font-bold text-base sm:text-lg text-paper mb-1">
                {currentBrief.headline}
              </h3>
              <p className="body-text text-xs text-paper/80">{currentBrief.summary}</p>
            </div>
            <button
              onClick={() => onNavigate?.(currentBrief.targetPage)}
              className="shrink-0 border-2 border-gold bg-gold text-ink px-4 py-2.5 label-text text-xs font-bold hover:bg-paper hover:border-paper transition-colors cursor-pointer"
            >
              {currentBrief.cta}
            </button>
          </motion.div>
        </AnimatePresence>

        {/* 6 Curated Architectural Pillar Cards */}
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">
          <AnimatePresence mode="popLayout">
            {visiblePillars.map((pillar, idx) => (
              <motion.div
                key={pillar.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.38, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="press-card overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Dark Folio Header */}
                  <div className="bg-ink text-paper px-4 py-3 flex items-center justify-between gap-3 border-b-2 border-ink">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="font-abril text-lg px-2 py-0.5 text-paper shrink-0 border border-paper/30"
                        style={{ backgroundColor: pillar.accent }}
                      >
                        {pillar.folio}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-playfair font-bold text-sm sm:text-base text-paper truncate">
                          {pillar.title}
                        </h3>
                        <p className="label-text text-[9px] text-paper/70 truncate">
                          {pillar.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Segmented Letterpress Bar */}
                    <div className="flex items-center gap-1 shrink-0" title="Production Proficiency">
                      {[1, 2, 3, 4, 5].map((block) => (
                        <motion.span
                          key={block}
                          initial={{ scaleY: 0 }}
                          whileInView={{ scaleY: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.1 + block * 0.06 }}
                          className="w-2 h-4 block border border-paper/40"
                          style={{
                            backgroundColor:
                              block <= pillar.strength ? "#e0b649" : "transparent",
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 sm:p-5">
                    {/* Primary Stack Chips */}
                    <p className="label-text text-[9px] font-bold text-ink-faded tracking-widest mb-2">
                      CORE TECHNOLOGIES
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {pillar.primarySkills.map((skill) => (
                        <motion.span
                          key={skill}
                          whileHover={{ y: -1 }}
                          className="border-[1.5px] border-ink bg-paper px-2.5 py-1 label-text text-[11px] font-bold text-ink hover:bg-ink hover:text-paper transition-colors cursor-default"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>

                    {/* Architectural Patterns */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-ink/20">
                      {pillar.patterns.map((pat) => (
                        <div key={pat.label} className="bg-paper/80 border border-ink/25 p-2.5">
                          <p
                            className="label-text text-[10px] font-bold mb-0.5"
                            style={{ color: pillar.accent }}
                          >
                            ◆ {pat.label}
                          </p>
                          <p className="body-text text-[11px] text-ink-faded leading-snug">
                            {pat.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Proven In Production Footer */}
                <div className="px-4 py-2.5 bg-paper-dark/60 border-t-2 border-ink/20 flex items-center justify-between gap-2">
                  <span className="label-text text-[9px] font-bold text-gold shrink-0">
                    PROVEN IN:
                  </span>
                  <span className="label-text text-[10px] font-semibold text-ink text-right truncate">
                    {pillar.provenIn}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Interactive Searchable Complete Tech Ledger */}
        <SectionDivider label="INTERACTIVE COMPLETE TECHNOLOGY INDEX" />

        <div className="press-card p-5 mt-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-ink/20">
            <div>
              <p className="label-text text-xs font-bold text-ink tracking-widest">
                SEARCHABLE SKILL LEDGER ({filteredTech.length} OF {allTechIndex.length})
              </p>
              <p className="body-text text-xs text-ink-faded">
                Type any language, framework, cloud tool, or category (e.g. FastAPI, Riverpod, ONNX, AWS).
              </p>
            </div>
            <div className="flex items-center border-2 border-ink bg-paper min-w-[240px]">
              <span className="px-2.5 text-ink-faded text-xs">🔍</span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter skills..."
                className="flex-1 bg-transparent py-2 pr-2 body-text text-xs text-ink outline-none placeholder:text-ink-faded"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="px-2.5 py-2 label-text text-[10px] font-bold text-ink hover:text-crimson cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          <motion.div layout className="flex flex-wrap gap-2 justify-center sm:justify-start">
            <AnimatePresence mode="popLayout">
              {filteredTech.map((tech) => (
                <motion.span
                  key={tech.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.2 }}
                  whileHover={{ y: -2, backgroundColor: "#141210", color: "#f6ecd9" }}
                  className="inline-flex items-center gap-1.5 border border-ink bg-paper px-2.5 py-1 label-text text-[11px] font-bold text-ink cursor-default transition-colors"
                >
                  <span>{tech.name}</span>
                  <span className="text-[9px] opacity-60 font-normal">· {tech.group}</span>
                </motion.span>
              ))}
            </AnimatePresence>
            {filteredTech.length === 0 && (
              <p className="body-text text-xs text-ink-faded italic py-4 w-full text-center">
                No technologies match &ldquo;{searchQuery}&rdquo;. Try searching React, Flutter, FastAPI, ONNX, or AWS.
              </p>
            )}
          </motion.div>
        </div>

        {/* Stamps Row */}
        <div className="flex justify-center gap-5 mt-7 flex-wrap">
          <VintageStamp text="PRODUCTION READY" color="#b8891e" delay={0.15} />
          <VintageStamp text="FULL-STACK & FLUTTER" color="#141210" delay={0.35} />
          <VintageStamp text="4× MICROSOFT CERT" color="#0078d4" delay={0.55} />
        </div>
      </div>
    </article>
  );
}
