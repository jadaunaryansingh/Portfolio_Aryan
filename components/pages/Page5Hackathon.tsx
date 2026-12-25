"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { OrnateRule, SectionDivider, PullQuote, DropCapParagraph } from "@/components/newspaper/Typography";
import VintageStamp from "@/components/newspaper/VintageStamp";
import AdBlock from "@/components/newspaper/AdBlock";

const pipelineStages = [
  { step: "01", name: "Sherpa-ONNX", role: "Offline Speech Recognition (ASR)" },
  { step: "02", name: "IndicTrans2", role: "Hindi ↔ Santali Neural Translation" },
  { step: "03", name: "Piper VITS", role: "Natural Offline Text-To-Speech" },
];

export default function Page5Hackathon({ onNavigate }: { onNavigate?: (page: number) => void }) {
  const [showFullPhoto, setShowFullPhoto] = useState(false);

  return (
    <article className="newspaper-page min-h-screen paper-aged grain-overlay pb-20">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="text-center mb-5">
          <div className="flex items-center justify-between border-b border-ink pb-1 mb-2 text-[10px] label-text text-ink-faded">
            <span>SECTION D · SPECIAL EXTRA DISPATCH</span>
            <span className="text-gold font-bold">★ 1ST OF 480 TEAMS · TEAM EKATRA ★</span>
            <span>GLA UNIVERSITY, MATHURA</span>
          </div>

          <span className="label-text text-xs text-crimson font-bold tracking-widest block uppercase">
            🏆 SMART INDIA HACKATHON 2026 · SOFTWARE CATEGORY CHAMPIONS · VAANISETU 🏆
          </span>

          <OrnateRule thick />

          <motion.h2
            className="headline-xl ink-bleed my-3"
            style={{ fontSize: "clamp(2rem, 5.2vw, 4rem)", lineHeight: 1.04 }}
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            FIRST HACKATHON. FIRST SIH.
            <br />
            1ST OUT OF 480 TEAMS.
          </motion.h2>

          <OrnateRule thick />

          <p className="label-text text-xs text-ink-faded mt-2 tracking-wider">
            SMART EDUCATION TRACK · NOMINATED FOR NEXT ROUND · ENDORSED BY MOE&apos;S INNOVATION CELL &amp; AICTE
          </p>
        </div>

        {/* Victory KPI Ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {[
            { val: "1 / 480", lbl: "Teams Competed", sub: "1st Prize Winner" },
            { val: "₹10,000", lbl: "Cash Award", sub: "Trophy & Citation" },
            { val: "~3 sec", lbl: "Offline Latency", sub: "100% On-Device ONNX" },
            { val: "EKATRA", lbl: "Winning Team", sub: "Sole Flutter Developer" },
          ].map((stat, i) => (
            <motion.div
              key={stat.lbl}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className={`border-2 border-ink p-3 text-center ${
                i === 0 ? "bg-ink text-paper shadow-[4px_4px_0_#b8891e]" : "press-card"
              }`}
            >
              <p className={`font-abril text-2xl leading-none ${i === 0 ? "text-gold-light" : "text-ink"}`}>
                {stat.val}
              </p>
              <p className={`label-text text-[10px] font-bold mt-1 ${i === 0 ? "text-paper" : "text-gold"}`}>
                {stat.lbl}
              </p>
              <p className={`label-text text-[9px] ${i === 0 ? "text-paper/75" : "text-ink-faded"}`}>
                {stat.sub}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-12 gap-6">
          {/* Left 5 Cols: Photo Frame & Conclave Ledger */}
          <div className="col-span-12 lg:col-span-5 space-y-5">
            <motion.div
              className="border-[3px] border-ink p-2.5 bg-cream shadow-[6px_6px_0_#141210] relative group cursor-pointer"
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              onClick={() => setShowFullPhoto(true)}
              title="Click to inspect full high-resolution photograph"
            >
              <div className="relative aspect-[3/4] overflow-hidden border-2 border-ink bg-[#1a1714]">
                <img
                  src="/textures/sih-winner-2026.jpg"
                  alt="Aryan Singh Jadaun holding 1st Prize Winner Cheque of ₹10,000 at SIH 2026"
                  className="w-full h-full object-cover filter contrast-[1.08] brightness-[0.98] transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_24px_rgba(0,0,0,0.42)]" />
                <div className="absolute inset-0 bg-ink/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                  <span className="bg-cream text-ink px-3 py-1.5 text-xs label-text font-bold border-2 border-ink shadow-[3px_3px_0_#141210]">
                    🔍 EXPAND PHOTOGRAPH
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 bg-ink text-paper px-3 py-1.5 border border-gold shadow-lg">
                  <span className="label-text text-xs text-gold font-bold block">
                    1ST PRIZE · ₹10,000/-
                  </span>
                </div>
              </div>

              <div className="mt-2.5 px-2 py-1.5 text-center border-t border-ink/30">
                <p className="font-playfair italic font-semibold text-xs text-ink leading-snug">
                  &ldquo;Holding the ₹10,000/- 1st Prize Winner Cheque and SIH Championship Memento on the grand stage at GLA University.&rdquo;
                </p>
                <p className="label-text text-[10px] text-ink-faded mt-1 tracking-widest">
                  CONCLAVE ARCHIVE · SEPT 11–13, 2026
                </p>
              </div>
            </motion.div>

            {/* Official Ledger */}
            <div className="press-card overflow-hidden">
              <div className="bg-ink text-paper px-4 py-2.5 text-center border-b-2 border-gold">
                <p className="label-text text-[10px] font-bold text-gold tracking-widest">
                  ★ OFFICIAL CONCLAVE CREDENTIALS ★
                </p>
              </div>
              <div className="p-4 space-y-2 text-xs">
                {[
                  { label: "EVENT", val: "Internal Smart India Hackathon 2026" },
                  { label: "PROJECT", val: "VaaniSetu — Offline Hindi–Santali Voice Bridge" },
                  { label: "TEAM & ROLE", val: "Team EKATRA · Sole Flutter Developer" },
                  { label: "RANKING", val: "🏆 1st Prize (1 of 480 Teams · Nominated)" },
                  { label: "TRACK", val: "Software Category · Smart Education" },
                  { label: "CASH AWARD", val: "₹ 10,000/- + Championship Memento" },
                  { label: "DATES", val: "11th – 13th September, 2026" },
                  { label: "PATRONS", val: "MoE's Innovation Cell (Govt. of India) & AICTE" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex justify-between items-start gap-2 border-b border-ink/15 pb-1.5 last:border-0 last:pb-0"
                  >
                    <span className="label-text text-ink-faded shrink-0 text-[10px] font-bold">
                      {row.label}
                    </span>
                    <span className="font-semibold text-ink text-right text-xs">{row.val}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <VintageStamp text="1 OF 480 TEAMS" color="#b8891e" delay={0.15} />
              <VintageStamp text="SIH 2026 CHAMPION" color="#141210" delay={0.35} />
              <VintageStamp text="NOMINATED NEXT RD" color="#9b2226" delay={0.55} />
            </div>
          </div>

          {/* Right 7 Cols: Editorial Chronicle & VaaniSetu Technical Breakdown */}
          <div className="col-span-12 lg:col-span-7 space-y-5">
            <div className="press-card p-5">
              <p className="label-text text-[10px] text-gold font-bold mb-1 tracking-widest">
                CHRONICLE OF VICTORY · VAANISETU · SMART EDUCATION TRACK
              </p>
              <h3 className="headline-lg ink-bleed text-ink leading-tight mb-3">
                VaaniSetu: How An Offline On-Device Hindi–Santali Voice Bridge Beat 479 Competing Teams
              </h3>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] label-text text-ink-faded font-bold border-b border-ink/25 pb-2.5 mb-4">
                <span>TEAM: EKATRA</span>
                <span>ROLE: Sole Flutter Developer</span>
                <span>STACK: Flutter · Dart · ONNX Runtime</span>
              </div>

              <DropCapParagraph text="Entering a hackathon for the very first time against 480 teams is the ultimate test of engineering execution. Built for the Smart Education track at the Internal Smart India Hackathon 2026, VaaniSetu tackles a real classroom barrier: bridging Hindi and Santali languages for Class 1–5 students in low-connectivity rural regions — completely offline, with zero internet required." />

              <PullQuote
                quote="My first-ever hackathon. My first SIH. 1 of 480 teams. And We won. 🏆"
                attribution="Aryan Singh Jadaun — Sole Flutter Developer, Team EKATRA"
              />

              <p className="body-text text-sm leading-relaxed mb-4">
                Over 36 intense hours from September 11th to 13th, 2026, I engineered the entire
                cross-platform Flutter client and integrated three neural models running locally via
                ONNX Runtime — delivering end-to-end speech recognition, Hindi–Santali translation,
                and speech synthesis in roughly 3 seconds directly on mobile hardware, alongside
                dedicated Teacher and Student views, Class 1–5 lessons, and an offline dictionary.
              </p>

              {/* Visual 3-Stage Offline Pipeline */}
              <div className="bg-ink text-paper p-4 border-2 border-ink mt-4">
                <div className="flex items-center justify-between border-b border-gold/40 pb-2 mb-3">
                  <span className="label-text text-[10px] font-bold tracking-widest text-gold">
                    ★ VAANISETU ON-DEVICE ONNX PIPELINE (~3s TOTAL LATENCY)
                  </span>
                  <span className="label-text text-[9px] text-paper/80">100% OFFLINE</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {pipelineStages.map((stage, i) => (
                    <motion.div
                      key={stage.step}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="border border-gold/50 bg-paper/5 p-3 relative"
                    >
                      <span className="font-abril text-gold text-sm">{stage.step}</span>
                      <h4 className="font-playfair font-bold text-sm text-paper mt-0.5">
                        {stage.name}
                      </h4>
                      <p className="label-text text-[10px] text-paper/75 mt-1">{stage.role}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* 4 Pillars of Victory */}
            <div className="press-card p-5">
              <p className="label-text text-xs font-bold text-center border-b border-ink pb-2 mb-4 tracking-widest">
                ── THE FOUR PILLARS OF VICTORY ──
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  {
                    title: "On-Device ONNX Inference",
                    desc: "Chained Sherpa-ONNX, IndicTrans2, and Piper VITS locally via ONNX Runtime — zero cloud latency or connectivity requirements.",
                  },
                  {
                    title: "Sole Flutter Architecture",
                    desc: "Built responsive Teacher & Student views, Class 1–5 curriculum modules, and an offline Hindi–Santali dictionary in Flutter & Dart.",
                  },
                  {
                    title: "Jury-Validated Impact",
                    desc: "Outperformed 479 competing teams across multiple MoE Innovation Cell & AICTE jury cross-examinations to earn next-round nomination.",
                  },
                  {
                    title: "₹10,000 Grand Championship",
                    desc: "Awarded 1st Prize in the Software Category, ₹10,000/- cash award, trophy, and official commendation at GLA University.",
                  },
                ].map((item, idx) => (
                  <motion.div
                    key={item.title}
                    className="border border-ink p-3 bg-paper"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08 }}
                  >
                    <h4 className="headline-sm text-ink text-xs mb-1">
                      <span className="text-gold mr-1">❖</span>
                      {item.title}
                    </h4>
                    <p className="body-text text-xs text-ink-faded">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Navigation Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => onNavigate?.(3)}
                className="press-card p-3.5 text-left hover:bg-ink hover:text-paper transition-colors group cursor-pointer"
              >
                <span className="label-text text-[10px] text-gold font-bold block">
                  ← PREVIOUS DISPATCH
                </span>
                <p className="font-playfair font-bold text-sm text-ink group-hover:text-paper mt-0.5">
                  Explore Flagship &amp; Archive Projects
                </p>
                <p className="body-text text-xs text-ink-faded group-hover:text-paper/80">
                  Inspect Procksi, SolarPro, VaaniSetu &amp; 20+ builds.
                </p>
              </button>

              <button
                onClick={() => onNavigate?.(5)}
                className="press-card p-3.5 text-left hover:bg-ink hover:text-paper transition-colors group cursor-pointer"
              >
                <span className="label-text text-[10px] text-gold font-bold block">
                  NEXT DISPATCH →
                </span>
                <p className="font-playfair font-bold text-sm text-ink group-hover:text-paper mt-0.5">
                  Read Peer-Reviewed Research Paper
                </p>
                <p className="body-text text-xs text-ink-faded group-hover:text-paper/80">
                  RidePulse: ML Surge Forecasting on AWS (IJRRR).
                </p>
              </button>
            </div>

            <AdBlock
              title="Hire A Proven SIH Champion & Flutter Builder"
              body="Aryan Singh Jadaun delivers production Flutter apps (SolarPro, VaaniSetu) and Full-Stack platforms (Procksi) under real-world pressure."
              cta="CONNECT WITH ARYAN →"
              onClick={() => onNavigate?.(10)}
            />
          </div>
        </div>
      </div>

      {/* High-Res Photo Modal */}
      <AnimatePresence>
        {showFullPhoto && (
          <motion.div
            className="fixed inset-0 z-[200] bg-black/85 flex items-center justify-center p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowFullPhoto(false)}
          >
            <motion.div
              className="relative max-w-2xl w-full bg-cream border-4 border-ink p-3 shadow-[10px_10px_0_#000]"
              initial={{ scale: 0.92, y: 18 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 18 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b-2 border-ink pb-2 mb-2">
                <span className="label-text text-xs font-bold text-gold">
                  ★ SIH 2026 CONCLAVE ARCHIVE PHOTOGRAPH ★
                </span>
                <button
                  onClick={() => setShowFullPhoto(false)}
                  className="bg-ink text-paper px-2.5 py-1 text-xs label-text font-bold hover:bg-gold hover:text-ink cursor-pointer"
                >
                  CLOSE ✕
                </button>
              </div>
              <div className="max-h-[75vh] overflow-hidden border-2 border-ink flex items-center justify-center bg-black">
                <img
                  src="/sih-winner-2026.jpg"
                  alt="Aryan Singh Jadaun - SIH 2026 Winner"
                  className="max-h-[72vh] w-auto object-contain"
                />
              </div>
              <div className="mt-2 text-center text-xs">
                <p className="font-playfair font-bold text-ink">
                  Internal Smart India Hackathon 2026 · 1st Prize (1 of 480 Teams) · Team EKATRA
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
