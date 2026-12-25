"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { OrnateRule, SectionDivider } from "@/components/newspaper/Typography";
import VintageStamp from "@/components/newspaper/VintageStamp";

type CertFilter = "ALL" | "MICROSOFT" | "INTERNSHIPS" | "ACADEMIC";

interface CertItem {
  id: string;
  category: Exclude<CertFilter, "ALL">;
  issuer: string;
  title: string;
  date: string;
  type: string;
  color: string;
  url: string;
  previewType: "pdf" | "image" | "external";
  verifyNote?: string;
  badge?: string;
}

const certifications: CertItem[] = [
  // --- MICROSOFT CERTIFICATIONS (4) ---
  {
    id: "fabric-data-engineer-associate",
    category: "MICROSOFT",
    issuer: "Microsoft",
    title: "Fabric Data Engineer Associate (DP-700)",
    date: "Dec 21, 2026",
    type: "Microsoft Associate",
    color: "#0078d4",
    url: "/certifications/Microsoft_Fabric_Data_Engineer_Associate_DP700.pdf",
    previewType: "pdf",
    verifyNote: "Credential ID: 1E9F928A98249AD3",
  },
  {
    id: "azure-data-fundamentals",
    category: "MICROSOFT",
    issuer: "Microsoft",
    title: "Azure Data Fundamentals (DP-900)",
    date: "Dec 9, 2026",
    type: "Microsoft Fundamentals",
    color: "#0078d4",
    url: "/certifications/Microsoft_Azure_Data_Fundamentals_DP900.jpg",
    previewType: "image",
    verifyNote: "verify.certiport.com: wEQFJ-48Dm",
  },
  {
    id: "azure-ai-fundamentals",
    category: "MICROSOFT",
    issuer: "Microsoft",
    title: "Azure AI Fundamentals (AI-900)",
    date: "2025",
    type: "Microsoft Fundamentals",
    color: "#0078d4",
    url: "https://www.credly.com/badges/b381c11e-5e65-4d73-ba7e-e086c2e2df4e/public_url",
    previewType: "external",
    verifyNote: "Verified on Credly",
    badge: "/certifications/microsoft-certified-azure-ai-fundamentals.png",
  },
  {
    id: "azure-fundamentals",
    category: "MICROSOFT",
    issuer: "Microsoft",
    title: "Azure Fundamentals (AZ-900)",
    date: "2025",
    type: "Microsoft Fundamentals",
    color: "#0078d4",
    url: "https://www.credly.com/badges/aa35e7f4-ae7e-4439-ab44-a6f29da85c24/public_url",
    previewType: "external",
    verifyNote: "Verified on Credly",
    badge: "/certifications/microsoft-certified-azure-fundamentals.png",
  },

  // --- INTERNSHIP CERTIFICATES (2) ---
  {
    id: "gla-internship",
    category: "INTERNSHIPS",
    issuer: "GLA University, Mathura",
    title: "Summer Internship — GLAPMS: AI-Based Project Management System",
    date: "May – Jul 2026",
    type: "Internship Completion",
    color: "#1f4e79",
    url: "/certifications/GLA_Summer_Internship_2026.pdf",
    previewType: "pdf",
    verifyNote: "Live Application for GLA University",
  },
  {
    id: "linuxworld-internship",
    category: "INTERNSHIPS",
    issuer: "LinuxWorld Informatics Pvt. Ltd.",
    title: "Autonomous Agentic AI Platform Summer Internship",
    date: "May – Aug 2025",
    type: "Internship Completion",
    color: "#d97706",
    url: "/certifications/Internship_Completion.pdf",
    previewType: "pdf",
    verifyNote: "Jaipur · Under Vimal Daga",
  },

  // --- ACADEMIC & TRAINING CREDENTIALS (3) ---
  {
    id: "nptel-mis",
    category: "ACADEMIC",
    issuer: "NPTEL · IIT / IISc",
    title: "Management Information System (12-Week Course, 80%)",
    date: "Jul – Oct 2026",
    type: "NPTEL Certification",
    color: "#9b2226",
    url: "/certifications/NPTEL_Management_Information_System.pdf",
    previewType: "pdf",
    verifyNote: "Elite Score: 80%",
  },
  {
    id: "linuxworld-appreciation",
    category: "ACADEMIC",
    issuer: "LinuxWorld Informatics Pvt. Ltd.",
    title: "AWS Cloud & Artificial Intelligence Workshop Coordinator",
    date: "2025",
    type: "Letter of Appreciation",
    color: "#b8891e",
    url: "/certifications/Aryan_Singh_Appreciation.pdf",
    previewType: "pdf",
    verifyNote: "Leadership & Coordination",
  },
  {
    id: "linuxworld-training",
    category: "ACADEMIC",
    issuer: "LinuxWorld Informatics Pvt. Ltd.",
    title: "Advanced Machine Learning & Deep Learning Training",
    date: "2025",
    type: "Training Certificate",
    color: "#5c492c",
    url: "/certifications/Training_Certificate.pdf",
    previewType: "pdf",
    verifyNote: "Hands-On ML/DL Program",
  },
];

const achievements = [
  { label: "Microsoft Certifications", count: "4" },
  { label: "Internship Completions", count: "2" },
  { label: "NPTEL & Honors", count: "3" },
  { label: "GitHub Repositories", count: "40+" },
];

const liveDeployments = [
  { name: "Procksi (GLAPMS)", host: "954 Students · procksi.in" },
  { name: "SolarPro", host: "₹50K Commercial Flutter App" },
  { name: "VaaniSetu", host: "SIH 2026 Winner · ONNX" },
  { name: "KrugerX Browser", host: "Multi-OS · krugerx.tech" },
  { name: "CareLink", host: "AWS CloudFront · 5 Portals" },
  { name: "CAB-I-NET", host: "Netlify Live Aggregator" },
  { name: "NeuralFlow AI", host: "Groq LPU · SSE Studio" },
  { name: "Fashion MNIST", host: "PyTorch → ONNX · Vercel" },
  { name: "Groq RAG Engine", host: "Render Live · Vector DB" },
];

function TimelineDot({ year, event }: { year: string; event: string }) {
  return (
    <motion.div
      className="flex gap-3 items-start"
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
    >
      <div className="flex flex-col items-center">
        <div className="w-3 h-3 rounded-full bg-ink border-2 border-gold shrink-0 mt-1" />
        <div className="w-px flex-1 bg-ink/20 mt-1" />
      </div>
      <div className="pb-3.5">
        <span className="label-text text-[11px] font-bold text-gold block">{year}</span>
        <p className="body-text text-xs text-ink-faded">{event}</p>
      </div>
    </motion.div>
  );
}

export default function Page6Certifications({ onNavigate }: { onNavigate?: (page: number) => void }) {
  const [activeFilter, setActiveFilter] = useState<CertFilter>("ALL");
  const [previewItem, setPreviewItem] = useState<CertItem | null>(null);

  const visibleCerts =
    activeFilter === "ALL"
      ? certifications
      : certifications.filter((c) => c.category === activeFilter);

  const filterTabs: { id: CertFilter; label: string; count: number }[] = [
    { id: "ALL", label: "ALL CREDENTIALS", count: certifications.length },
    { id: "MICROSOFT", label: "MICROSOFT", count: certifications.filter((c) => c.category === "MICROSOFT").length },
    { id: "INTERNSHIPS", label: "INTERNSHIPS", count: certifications.filter((c) => c.category === "INTERNSHIPS").length },
    { id: "ACADEMIC", label: "NPTEL & TRAINING", count: certifications.filter((c) => c.category === "ACADEMIC").length },
  ];

  return (
    <article className="newspaper-page min-h-screen paper-aged grain-overlay pb-20">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="text-center mb-5">
          <div className="flex items-center justify-between border-b border-ink pb-1 mb-2 text-[10px] label-text text-ink-faded">
            <span>SECTION F · CREDENTIALS VAULT</span>
            <span className="text-gold font-bold">★ 4× MICROSOFT · NPTEL · GLA · LINUXWORLD ★</span>
            <span>VERIFIED ARCHIVE</span>
          </div>
          <OrnateRule thick />
          <motion.h2
            className="headline-xl ink-bleed my-3"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Vault Of Proven
            <br />
            Credentials
          </motion.h2>
          <OrnateRule thick />
          <p className="label-text text-xs text-ink-faded mt-2">
            OFFICIAL CREDENTIALS OF ARYAN SINGH JADAUN · MICROSOFT · GLA UNIVERSITY · NPTEL · LINUXWORLD
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex flex-wrap justify-center gap-1.5 border-2 border-ink bg-cream p-1.5 shadow-[4px_4px_0_#141210]">
            {filterTabs.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative px-3.5 py-1.5 label-text text-[11px] font-bold transition-colors cursor-pointer ${
                    active ? "text-paper" : "text-ink hover:text-gold"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="certs-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 bg-ink"
                    />
                  )}
                  <span className="relative z-10">
                    {tab.label} ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* Left 8 Cols: Credential Cards + Live Deployments */}
          <div className="col-span-12 lg:col-span-8">
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">
              <AnimatePresence mode="popLayout">
                {visibleCerts.map((cert, i) => (
                  <motion.div
                    key={cert.id}
                    layout
                    initial={{ opacity: 0, y: 18, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.35, delay: i * 0.04 }}
                    className="cert-card flex flex-col justify-between min-h-[195px]"
                  >
                    {/* Top color accent bar */}
                    <div
                      className="absolute top-0 left-0 right-0 h-1.5"
                      style={{ backgroundColor: cert.color }}
                    />

                    {cert.badge && (
                      <div className="w-11 h-11 absolute right-3 top-4 z-10 pointer-events-none select-none">
                        <img src={cert.badge} alt="Microsoft Badge" className="w-full h-full object-contain" />
                      </div>
                    )}

                    <div className="pt-1.5">
                      <div
                        className={`flex items-center justify-between border-b border-ink/20 pb-2 mb-2.5 ${
                          cert.badge ? "pr-12" : ""
                        }`}
                      >
                        <span
                          className="label-text text-[10px] font-bold tracking-widest"
                          style={{ color: cert.color }}
                        >
                          {cert.type}
                        </span>
                        <span className="label-text text-[10px] font-bold text-ink-faded">
                          {cert.date}
                        </span>
                      </div>

                      <p className="label-text text-[10px] text-ink-faded mb-1">{cert.issuer}</p>
                      <h3 className="font-playfair font-bold text-sm sm:text-base text-ink leading-snug mb-2">
                        {cert.title}
                      </h3>
                      {cert.verifyNote && (
                        <p className="label-text text-[9px] text-ink-faded bg-paper px-2 py-0.5 border border-ink/20 inline-block">
                          ✓ {cert.verifyNote}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 mt-4 pt-2.5 border-t border-ink/20 relative z-20">
                      {cert.previewType !== "external" ? (
                        <button
                          onClick={() => setPreviewItem(cert)}
                          className="label-text text-[10px] font-bold bg-ink text-paper px-2.5 py-1 hover:bg-gold hover:text-ink transition-colors cursor-pointer"
                        >
                          PREVIEW 👁
                        </button>
                      ) : (
                        <span className="label-text text-[10px] font-bold text-gold">
                          CREDLY BADGE
                        </span>
                      )}

                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="label-text text-[10px] font-bold px-2.5 py-1 border border-ink hover:bg-ink hover:text-paper transition-colors"
                      >
                        {cert.previewType === "external" ? "VERIFY ON CREDLY ↗" : "OPEN FILE ↗"}
                      </a>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Production Deployment Record */}
            <SectionDivider label="LIVE PRODUCTION & CLIENT DEPLOYMENT RECORD" />
            <div className="press-card p-4 mt-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {liveDeployments.map((proj) => (
                  <div
                    key={proj.name}
                    className="border border-ink bg-paper p-2.5 hover:bg-ink hover:text-paper transition-colors group"
                  >
                    <p className="label-text text-xs font-bold text-ink group-hover:text-gold">
                      {proj.name}
                    </p>
                    <p className="label-text text-[10px] text-ink-faded group-hover:text-paper/80 mt-0.5">
                      {proj.host}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 4 Cols: Index & Timeline */}
          <aside className="col-span-12 lg:col-span-4 space-y-5">
            <div className="press-card overflow-hidden">
              <div className="bg-ink text-paper px-4 py-2.5 text-center border-b-2 border-gold">
                <p className="label-text text-[10px] font-bold tracking-widest text-gold">
                  ── CREDENTIAL INDEX ──
                </p>
              </div>
              <div className="p-4 space-y-2.5">
                {achievements.map(({ label, count }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between border-b border-ink/15 pb-2 last:border-0 last:pb-0"
                  >
                    <span className="body-text text-xs text-ink">{label}</span>
                    <span className="font-abril text-xl text-gold">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="press-card p-4">
              <p className="label-text text-[10px] font-bold tracking-widest border-b border-ink pb-2 mb-3 text-center">
                ── CREDENTIAL TIMELINE ──
              </p>
              <TimelineDot
                year="Dec 2026"
                event="Microsoft Certified: Fabric Data Engineer Associate (DP-700) & Azure Data Fundamentals (DP-900)"
              />
              <TimelineDot
                year="Jul–Oct 2026"
                event="NPTEL (IIT / IISc) — Management Information System (12-Week Course, 80%)"
              />
              <TimelineDot
                year="May–Jul 2026"
                event="GLA University Summer Internship — Built GLAPMS (Procksi) for 954 Students"
              />
              <TimelineDot
                year="2025"
                event="Microsoft Credentials — Azure AI Fundamentals (AI-900) & Azure Fundamentals (AZ-900)"
              />
              <TimelineDot
                year="May–Aug 2025"
                event="LinuxWorld Informatics — Agentic AI Internship, ML/DL Training & Appreciation"
              />
              <TimelineDot
                year="2028"
                event="B.Tech CSE (AI & ML) Graduation — GLA University, Mathura"
              />
            </div>

            <div className="flex flex-col items-center gap-3">
              <VintageStamp text="4× MICROSOFT CERT" color="#0078d4" delay={0.15} />
              <VintageStamp text="DP-700 ASSOCIATE" color="#b8891e" delay={0.35} />
              <VintageStamp text="GLA AIML 2028" color="#5c492c" delay={0.55} />
            </div>

            <button
              onClick={() => onNavigate?.(7)}
              className="w-full bg-ink text-paper py-2.5 label-text text-xs font-bold hover:bg-gold hover:text-ink transition-colors cursor-pointer"
            >
              NEXT: SKILLS &amp; ARCHITECTURE MATRIX →
            </button>
          </aside>
        </div>
      </div>

      {/* Interactive Certificate Preview Modal (PDF + Image) */}
      <AnimatePresence>
        {previewItem && (
          <motion.div
            className="fixed inset-0 z-[200] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewItem(null)}
          >
            <motion.div
              className="bg-cream border-4 border-ink max-w-5xl w-full h-[86vh] flex flex-col p-4 relative shadow-[10px_10px_0_#000]"
              initial={{ scale: 0.92, y: 18 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 18 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink pb-3 mb-3">
                <div>
                  <h3 className="font-abril text-lg text-ink">{previewItem.title}</h3>
                  <p className="label-text text-xs text-ink-faded">
                    {previewItem.issuer} · {previewItem.date}
                    {previewItem.verifyNote ? ` · ${previewItem.verifyNote}` : ""}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={previewItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label-text text-xs font-bold text-paper bg-ink px-3 py-1.5 hover:bg-gold hover:text-ink transition-colors"
                  >
                    OPEN FULL ↗
                  </a>
                  <button
                    onClick={() => setPreviewItem(null)}
                    className="label-text text-xs font-bold text-ink border-2 border-ink px-3 py-1.5 hover:bg-ink hover:text-paper transition-colors cursor-pointer"
                  >
                    CLOSE ✕
                  </button>
                </div>
              </div>

              <div className="flex-1 w-full bg-[#1a1a1a] border-2 border-ink overflow-hidden flex items-center justify-center">
                {previewItem.previewType === "image" ? (
                  <img
                    src={previewItem.url}
                    alt={previewItem.title}
                    className="max-h-full max-w-full object-contain p-2"
                  />
                ) : (
                  <iframe
                    src={previewItem.url}
                    className="w-full h-full border-0 bg-white"
                    title={previewItem.title}
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
