"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { OrnateRule, PullQuote, SectionDivider, DropCapParagraph } from "@/components/newspaper/Typography";
import VintageStamp from "@/components/newspaper/VintageStamp";
import AdBlock from "@/components/newspaper/AdBlock";

type TimelineFilter = "ALL" | "INTERNSHIP" | "AWARD" | "EDUCATION";

interface TimelineEntry {
  year: string;
  tag: Exclude<TimelineFilter, "ALL">;
  title: string;
  detail: string;
  accent: string;
}

const timeline: TimelineEntry[] = [
  {
    year: "Dec 2026",
    tag: "AWARD",
    title: "Microsoft Fabric Data Engineer Associate (DP-700) & DP-900",
    detail: "Earned Microsoft Certified: Azure Data Fundamentals (Dec 9) and Fabric Data Engineer Associate (Dec 21), reaching 4 Microsoft certifications.",
    accent: "#0078d4",
  },
  {
    year: "Oct–Dec 2026",
    tag: "INTERNSHIP",
    title: "Android App Developer Intern — RightAds Digital Pvt. Ltd.",
    detail: "Built SolarPro in Flutter, Firebase & Supabase — a production Android platform digitizing 4 solar operations across 4 roles, sold to the client for ₹50,000.",
    accent: "#2e7d32",
  },
  {
    year: "Sep 2026",
    tag: "AWARD",
    title: "🏆 1st Prize Winner (1 of 480 Teams) — SIH 2026 Internal Round",
    detail: "Sole Flutter Developer on Team EKATRA. Built VaaniSetu, an offline Hindi–Santali ONNX voice bridge (~3s latency), winning ₹10,000 and advancing to the next round.",
    accent: "#b8891e",
  },
  {
    year: "May–Jul 2026",
    tag: "INTERNSHIP",
    title: "Full Stack Developer Intern — GLA University (GLAPMS)",
    detail: "Built and deployed Procksi (React + FastAPI microservices), used live by 954 students for academic project evaluations; secured ₹80,000 in university funding.",
    accent: "#1f4e79",
  },
  {
    year: "2025",
    tag: "AWARD",
    title: "Published Peer-Reviewed Research (IJRRR) & Microsoft AZ-900 / AI-900",
    detail: "Published 'RidePulse: Real-Time Fare Aggregation & ML Surge Forecasting on AWS' in IJRRR Special Issue-2 and earned Microsoft Azure & Azure AI Fundamentals.",
    accent: "#9b2226",
  },
  {
    year: "May–Aug 2025",
    tag: "INTERNSHIP",
    title: "Agentic AI & Cloud Intern — LinuxWorld Informatics, Jaipur",
    detail: "Deployed 53 automation modules integrating Twilio, WhatsApp, Email, LinkedIn & SSH alongside LangChain/Gemini orchestration, Jenkins CI/CD, and Docker on AWS.",
    accent: "#d97706",
  },
  {
    year: "2024–2028",
    tag: "EDUCATION",
    title: "B.Tech CSE (Specialisation in AI & ML) — GLA University, Mathura",
    detail: "Pursuing undergraduate engineering degree while serving as Secretary & Head of Corporate Relations at IEEE Computer Society Council and building 40+ GitHub repos.",
    accent: "#5c492c",
  },
  {
    year: "2021–2023",
    tag: "EDUCATION",
    title: "Class XII — RCS Memorial Sr. Secondary School, Agra",
    detail: "Completed senior secondary schooling in Agra with deep focus on computer science and mathematics.",
    accent: "#5c492c",
  },
  {
    year: "2011–2021",
    tag: "EDUCATION",
    title: "Class X — St. Peter's College, Agra",
    detail: "Foundational schooling in Agra — where dismantling gadgets and writing early programs sparked a lifelong builder mindset.",
    accent: "#5c492c",
  },
];

const techStack = [
  "React.js", "FastAPI", "Node.js", "Flutter 3.x", "Dart",
  "TypeScript", "Python", "PostgreSQL", "Supabase", "Firebase",
  "Redis", "Docker", "AWS", "LangGraph", "ONNX Runtime",
];

const stats = [
  { value: "954", label: "Live Portal Users" },
  { value: "₹80K", label: "University Funding" },
  { value: "₹50K", label: "Client App Sold" },
  { value: "40+", label: "GitHub Repos" },
];

function HandwrittenSignature() {
  return (
    <motion.svg viewBox="0 0 340 70" className="w-56 h-14 mt-1">
      <motion.text
        x="10"
        y="46"
        style={{
          fontFamily: "'Playfair Display', serif",
          fontStyle: "italic",
          fontSize: "28px",
          fill: "#141210",
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.25 }}
      >
        Aryan Singh Jadaun
      </motion.text>
      <motion.line
        x1="10"
        y1="54"
        x2="330"
        y2="54"
        stroke="#141210"
        strokeWidth="1.2"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
      />
    </motion.svg>
  );
}

export default function Page2About({ onNavigate }: { onNavigate?: (page: number) => void }) {
  const [filter, setFilter] = useState<TimelineFilter>("ALL");

  const visibleTimeline =
    filter === "ALL" ? timeline : timeline.filter((item) => item.tag === filter);

  return (
    <article className="newspaper-page min-h-screen paper-aged grain-overlay pb-20">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Editorial Header */}
        <div className="text-center mb-5">
          <div className="flex items-center justify-between border-b border-ink pb-1 mb-2 text-[10px] label-text text-ink-faded">
            <span>SECTION A · PROFILE &amp; BIOGRAPHY</span>
            <span className="text-gold font-bold">★ EXCLUSIVE FEATURE INTERVIEW ★</span>
            <span>AGRA &amp; MATHURA BUREAU</span>
          </div>
          <OrnateRule thick />
          <motion.h2
            className="headline-xl ink-bleed my-3"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Inside The Mind Of
            <br />
            A Builder Who Ships
          </motion.h2>
          <OrnateRule thick />
          <p className="label-text text-xs text-ink-faded mt-2">
            FULL-STACK DEVELOPER · FLUTTER DEVELOPER · 4× MICROSOFT CERTIFIED · SIH 2026 CHAMPION
          </p>
        </div>

        <div className="grid grid-cols-12 gap-6 mt-6">
          {/* LEFT 8 COLS: Editorial Narrative + Interactive Career Timeline */}
          <div className="col-span-12 lg:col-span-8">
            {/* Editorial Story Box */}
            <div className="press-card p-5 mb-6">
              <div className="flex items-center justify-between border-b border-ink/20 pb-2 mb-4">
                <span className="label-text text-[10px] font-bold text-gold tracking-widest">
                  ★ FEATURE DISPATCH · BY THE EDITORIAL STAFF
                </span>
                <span className="label-text text-[10px] text-ink-faded">UPDATED DEC 2026</span>
              </div>

              <DropCapParagraph text="I don't just plan — I ship. Raised in Agra and pursuing B.Tech CSE (AI & ML) at GLA University in Mathura, I build production software that bridges clean engineering with real-world adoption. Across 40+ GitHub repositories, my work spans full-stack web platforms, cross-platform Flutter apps, and autonomous AI systems." />

              <p className="body-text mb-4">
                Every internship has sharpened a distinct pillar of my craft. At GLA University&apos;s
                GLAPMS program, I built and deployed Procksi (React + FastAPI microservices) — now
                used live by 954 students and backed by ₹80K in university funding. At RightAds
                Digital Pvt. Ltd., I built SolarPro in Flutter, Firebase, and Supabase — a production
                Android app sold to the client for ₹50K. Earlier at LinuxWorld Informatics, I
                deployed 53 automation modules, CI/CD pipelines, and Dockerized Agentic AI systems.
              </p>

              <PullQuote
                quote="Bridging research and real-world systems is not a distant goal. It's a daily practice — every portal, app, and model I build is engineered to survive real users."
                attribution="Aryan Singh Jadaun — Full-Stack & Flutter Developer"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <p className="body-text">
                  On the full-stack track, I architect role-based platforms, FastAPI &amp; Node.js
                  microservices, PostgreSQL/Supabase/Redis data layers, and Dockerized AWS
                  deployments.
                </p>
                <p className="body-text">
                  On the Flutter track, I ship cross-platform apps using Provider/Riverpod,
                  offline-first architectures, and on-device ONNX ML inference — proven by
                  VaaniSetu winning Smart India Hackathon 2026 out of 480 teams.
                </p>
              </div>
            </div>

            {/* Interactive Archival Career Timeline */}
            <SectionDivider label="CAREER & MILESTONE TIMELINE (LATEST FIRST)" />

            <div className="flex flex-wrap items-center justify-center gap-2 mb-5">
              {(["ALL", "INTERNSHIP", "AWARD", "EDUCATION"] as TimelineFilter[]).map((tab) => {
                const active = filter === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setFilter(tab)}
                    className={`relative px-3 py-1.5 border border-ink label-text text-[10px] font-bold transition-colors cursor-pointer ${
                      active ? "text-paper" : "text-ink bg-cream hover:bg-paper-dark"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="about-timeline-filter"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 bg-ink"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative pl-5 border-l-2 border-ink space-y-4 mb-6">
              <AnimatePresence mode="popLayout">
                {visibleTimeline.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    layout
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.3, delay: idx * 0.04 }}
                    className="relative bg-cream border-2 border-ink p-4 shadow-[3px_3px_0_#141210]"
                  >
                    {/* Timeline Node Dot */}
                    <span
                      className="absolute -left-[29px] top-4 w-3.5 h-3.5 rounded-full border-2 border-ink"
                      style={{ backgroundColor: item.accent }}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span
                        className="px-2 py-0.5 label-text text-[10px] font-bold text-paper"
                        style={{ backgroundColor: item.accent }}
                      >
                        {item.year}
                      </span>
                      <span className="label-text text-[9px] font-bold px-2 py-0.5 border border-ink/40 text-ink-faded bg-paper">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="font-playfair font-bold text-ink text-sm sm:text-base leading-snug mb-1">
                      {item.title}
                    </h3>
                    <p className="body-text text-xs text-ink-faded">{item.detail}</p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Signature Plaque */}
            <div className="border-2 border-ink bg-cream p-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="label-text text-[10px] text-ink-faded">AUTHENTICATED AUTOBIOGRAPHY</p>
                <HandwrittenSignature />
                <p className="label-text text-[10px] text-gold font-bold">
                  ARYAN SINGH JADAUN · FULL-STACK &amp; FLUTTER DEVELOPER
                </p>
              </div>
              <button
                onClick={() => onNavigate?.(2)}
                className="bg-ink text-paper px-4 py-2.5 label-text text-xs font-bold hover:bg-gold hover:text-ink transition-colors cursor-pointer"
              >
                READ FULL EXPERIENCE →
              </button>
            </div>
          </div>

          {/* RIGHT 4 COLS: Subject Dossier Sidebar */}
          <aside className="col-span-12 lg:col-span-4 space-y-5">
            {/* Dark Header Identity Card */}
            <div className="press-card overflow-hidden">
              <div className="bg-ink text-paper px-4 py-2.5 text-center border-b-2 border-gold">
                <p className="label-text text-[10px] font-bold tracking-widest text-gold">
                  ── SUBJECT DOSSIER ──
                </p>
              </div>
              <div className="p-4 space-y-2">
                {[
                  { label: "Full Name", value: "Aryan Singh Jadaun" },
                  { label: "University", value: "GLA University, Mathura" },
                  { label: "Degree", value: "B.Tech CSE (AI & ML)" },
                  { label: "Graduation", value: "2028 (Expected)" },
                  { label: "Schooling", value: "St. Peter's (X) · RCS Memorial (XII)" },
                  { label: "Internships", value: "GLA Univ. · RightAds · LinuxWorld" },
                  { label: "Credentials", value: "4× Microsoft (DP-700, DP-900, AI-900, AZ-900)" },
                  { label: "Location", value: "Agra / Mathura, UP" },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex justify-between items-start gap-2 border-b border-ink/15 pb-1.5 last:border-0 last:pb-0"
                  >
                    <span className="label-text text-[10px] text-ink-faded shrink-0">{label}</span>
                    <span className="body-text text-xs font-bold text-right text-ink">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 2x2 At A Glance Metrics */}
            <div className="press-card p-4">
              <p className="label-text text-[10px] font-bold tracking-widest border-b border-ink pb-2 mb-3 text-center">
                ── VERIFIED OUTCOMES ──
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {stats.map(({ value, label }) => (
                  <div key={label} className="text-center border-2 border-ink p-2.5 bg-paper">
                    <p className="font-abril text-ink text-2xl leading-none">{value}</p>
                    <p className="label-text text-[9px] text-ink-faded mt-1 font-bold">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Arsenal Chips */}
            <div className="press-card p-4">
              <p className="label-text text-[10px] font-bold tracking-widest border-b border-ink pb-2 mb-3 text-center">
                ── CORE ARSENAL ──
              </p>
              <div className="flex flex-wrap gap-1.5">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-ink bg-paper px-2 py-0.5 label-text text-[10px] font-bold hover:bg-ink hover:text-paper transition-colors cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Focus Areas */}
            <div className="press-card p-4">
              <p className="label-text text-[10px] font-bold tracking-widest border-b border-ink pb-2 mb-2 text-center">
                ── ENGINEERING FOCUS ──
              </p>
              {[
                "Full-Stack Web (React · FastAPI · Node.js)",
                "Flutter Cross-Platform & Offline-First Apps",
                "On-Device ML Inference (ONNX Runtime)",
                "Agentic AI, LangGraph & RAG Pipelines",
                "Cloud, Docker & Microsoft Fabric Data",
                "Role-Based Multi-Portal Platforms",
              ].map((item) => (
                <p
                  key={item}
                  className="body-text text-xs text-ink-light py-1.5 border-b border-ink/10 last:border-0"
                >
                  <span className="text-gold mr-1.5">◆</span>
                  {item}
                </p>
              ))}
            </div>

            {/* Stamps */}
            <div className="flex flex-col gap-3 items-center py-1">
              <VintageStamp text="SIH 2026 WINNER" color="#b8891e" delay={0.2} />
              <VintageStamp text="4× MICROSOFT CERT" color="#0078d4" delay={0.4} />
              <VintageStamp text="GLA UNIVERSITY 2028" color="#5c492c" delay={0.6} />
            </div>

            <AdBlock
              title="Full-Stack & Flutter Engineer"
              body="954 live portal users, ₹80K funded, ₹50K commercial Flutter app sold, SIH 2026 Winner (1 of 480 teams). Open for immediate roles."
              cta="CONTACT NOW →"
              onClick={() => onNavigate?.(10)}
            />
          </aside>
        </div>
      </div>
    </article>
  );
}
