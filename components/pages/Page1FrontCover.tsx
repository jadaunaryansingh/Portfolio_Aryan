"use client";

import { motion } from "framer-motion";
import Masthead from "@/components/newspaper/Masthead";
import BreakingNewsTicker from "@/components/newspaper/BreakingNewsTicker";
import VintageStamp from "@/components/newspaper/VintageStamp";
import { OrnateRule, SectionDivider } from "@/components/newspaper/Typography";

const frontStories = [
  {
    folio: "LEAD 01",
    label: "PRODUCTION · 954 USERS",
    headline: "Procksi (GLAPMS): ₹80K-Funded Portal Powers University Evaluations",
    teaser: "React + FastAPI microservices · 4 role portals · AI GitHub Analytics Agent live at procksi.in.",
    cta: "VISIT LIVE PORTAL ↗",
    url: "https://www.procksi.in/",
    targetPage: null as number | null,
  },
  {
    folio: "LEAD 02",
    label: "SIH 2026 · 1 OF 480 TEAMS",
    headline: "VaaniSetu: Offline Hindi–Santali Voice Bridge Wins 1st Prize",
    teaser: "On-device ONNX inference (~3s latency) unifying Sherpa-ONNX, IndicTrans2 & Piper VITS in Flutter.",
    cta: "READ VICTORY STORY →",
    url: "",
    targetPage: 4,
  },
  {
    folio: "LEAD 03",
    label: "COMMERCIAL · ₹50K APP SOLD",
    headline: "SolarPro Shipped For Client · Seeking Full-Stack & Flutter Roles",
    teaser: "Built at RightAds Digital in Flutter, Firebase & Supabase. Tailored résumés ready on Page 11.",
    cta: "VIEW RÉSUMÉS & HIRE →",
    url: "",
    targetPage: 10,
  },
];

const impactMetrics = [
  { value: "954", label: "Live Portal Users", sub: "Procksi @ GLA Univ." },
  { value: "₹80K", label: "Funding Secured", sub: "University Grant" },
  { value: "₹50K", label: "App Sold To Client", sub: "SolarPro Flutter" },
  { value: "1/480", label: "SIH 2026 Winner", sub: "Team EKATRA" },
];

function HalftonePortrait() {
  return (
    <div className="relative w-full aspect-[3/4] overflow-hidden border-[3px] border-ink bg-paper-dark shadow-[5px_5px_0_#141210] group">
      {/* Corner brass ticks */}
      <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-gold z-20 pointer-events-none" />
      <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-gold z-20 pointer-events-none" />

      <div className="absolute inset-0 w-full h-full">
        <img
          src="/textures/Photo.jpeg"
          alt="Aryan Singh Jadaun"
          className="w-full h-full object-cover filter grayscale contrast-[1.2] brightness-[0.94] mix-blend-multiply transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>

      {/* Halftone grid overlay */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.22] pointer-events-none mix-blend-multiply"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="halftone" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.95" fill="#141210" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#halftone)" />
      </svg>

      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_24px_rgba(0,0,0,0.42)]" />

      {/* Plate archive label */}
      <div className="absolute top-3 right-3 bg-ink/90 text-gold px-2 py-0.5 border border-gold/60 z-10">
        <span className="label-text text-[9px] font-bold tracking-widest">PLATE NO. 01</span>
      </div>

      {/* Bottom caption bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-ink text-paper px-3 py-2 border-t-2 border-gold z-10 text-center">
        <p className="label-text text-[11px] font-bold tracking-widest text-paper">
          ARYAN SINGH JADAUN
        </p>
        <p className="label-text text-[9px] text-gold tracking-wider mt-0.5">
          FULL-STACK &amp; FLUTTER DEVELOPER · AGRA, INDIA
        </p>
      </div>
    </div>
  );
}

export default function Page1FrontCover({ onNavigate }: { onNavigate?: (page: number) => void }) {
  return (
    <article className="newspaper-page min-h-screen paper-aged grain-overlay pb-20">
      <Masthead onNavigate={onNavigate} currentPage={0} />

      <div className="max-w-7xl mx-auto px-4 py-4">
        <BreakingNewsTicker />

        {/* Main 12-Col Broadsheet Hero */}
        <div className="mt-5 grid grid-cols-12 gap-6">
          {/* LEFT COLUMN: Portrait & Subject Dossier */}
          <motion.aside
            className="col-span-12 lg:col-span-4 space-y-4"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <HalftonePortrait />

            {/* Subject Brief Card */}
            <div className="press-card overflow-hidden">
              <div className="bg-ink text-paper px-3.5 py-2 flex items-center justify-between">
                <span className="label-text text-[10px] font-bold tracking-widest text-gold">
                  ★ BUREAU OF IDENTITY
                </span>
                <span className="label-text text-[9px] text-paper/70">VERIFIED 2026</span>
              </div>
              <div className="p-3.5 space-y-2 text-xs">
                {[
                  { k: "INSTITUTION", v: "GLA University, Mathura" },
                  { k: "DEGREE", v: "B.Tech CSE (AI & ML), 2028" },
                  { k: "TRACKS", v: "Full-Stack & Flutter Dev" },
                  { k: "CERTIFIED", v: "4× Microsoft (incl. DP-700)" },
                  { k: "REPOSITORIES", v: "40+ Public GitHub Repos" },
                ].map((row) => (
                  <div
                    key={row.k}
                    className="flex justify-between items-baseline gap-2 border-b border-ink/15 pb-1.5 last:border-0 last:pb-0"
                  >
                    <span className="label-text text-[10px] text-ink-faded font-bold">{row.k}</span>
                    <span className="font-playfair font-bold text-ink text-right">{row.v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Stamps */}
            <div className="flex items-center justify-center gap-4 pt-1 flex-wrap">
              <button
                onClick={() => onNavigate?.(10)}
                className="cursor-pointer transition-transform hover:scale-105"
              >
                <VintageStamp text="OPEN TO WORK" color="#b8891e" delay={0.35} />
              </button>
              <button
                onClick={() => onNavigate?.(6)}
                className="cursor-pointer transition-transform hover:scale-105"
              >
                <VintageStamp text="4× MICROSOFT" color="#0078d4" delay={0.55} />
              </button>
            </div>
          </motion.aside>

          {/* RIGHT COLUMN: Commanding Headline, Metrics, Editorial & Front Stories */}
          <div className="col-span-12 lg:col-span-8 flex flex-col justify-between">
            <div>
              {/* Kicker bar */}
              <div className="flex items-center gap-2 mb-2.5">
                <div className="h-0.5 flex-1 bg-ink" />
                <span className="label-text text-[11px] tracking-[0.2em] text-crimson font-bold">
                  ✦ SPECIAL FRONT-PAGE EDITION · FULL-STACK, FLUTTER &amp; AI ✦
                </span>
                <div className="h-0.5 flex-1 bg-ink" />
              </div>

              {/* Giant Headline */}
              <motion.h2
                className="headline-xl ink-bleed mb-3"
                style={{ fontSize: "clamp(2.2rem, 5.2vw, 4.1rem)", lineHeight: 1.02 }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
              >
                ARYAN SINGH JADAUN
                <br />
                BUILDS SYSTEMS THAT
                <br />
                SHIP &amp; SCALE
              </motion.h2>

              <OrnateRule thick />

              {/* Subhead */}
              <motion.p
                className="font-playfair italic text-base sm:text-lg text-ink mt-3 mb-4 font-semibold"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.25 }}
              >
                Full-Stack Developer (React · FastAPI · Node.js) &amp; Flutter Developer (Android · iOS · Desktop)
                crafting production web platforms, cross-platform apps, and autonomous AI systems.
              </motion.p>

              {/* Verified Impact Ledger */}
              <motion.div
                className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.3 }}
              >
                {impactMetrics.map((m, idx) => (
                  <div
                    key={m.label}
                    className={`p-3 border-2 border-ink text-center transition-transform hover:-translate-y-0.5 ${
                      idx === 0 || idx === 3
                        ? "bg-ink text-paper shadow-[3px_3px_0_#b8891e]"
                        : "bg-cream text-ink shadow-[3px_3px_0_#141210]"
                    }`}
                  >
                    <p
                      className={`font-abril leading-none ${
                        idx === 0 || idx === 3 ? "text-gold-light" : "text-ink"
                      }`}
                      style={{ fontSize: "clamp(1.4rem, 2.5vw, 1.9rem)" }}
                    >
                      {m.value}
                    </p>
                    <p
                      className={`label-text text-[10px] font-bold mt-1 ${
                        idx === 0 || idx === 3 ? "text-paper" : "text-ink"
                      }`}
                    >
                      {m.label}
                    </p>
                    <p
                      className={`label-text text-[9px] mt-0.5 ${
                        idx === 0 || idx === 3 ? "text-paper/70" : "text-ink-faded"
                      }`}
                    >
                      {m.sub}
                    </p>
                  </div>
                ))}
              </motion.div>

              {/* Lead 2-column broadsheet copy */}
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.35 }}
              >
                <p className="body-text drop-cap">
                  Born in Agra and pursuing B.Tech CSE (AI &amp; ML) at GLA University, I engineer
                  software that graduates straight from code editor to real users. Across 40+ GitHub
                  repositories and internships at GLA University (GLAPMS), RightAds Digital, and
                  LinuxWorld Informatics, my work spans microservices backends, role-based portals,
                  and cross-platform Flutter apps.
                </p>
                <p className="body-text">
                  Recent milestones include Procksi — an ₹80K-funded portal serving 954 university
                  students — SolarPro, a production Flutter app sold to a client for ₹50K, and
                  VaaniSetu, our offline on-device ONNX voice bridge that won 1st Prize out of 480
                  teams at Smart India Hackathon 2026, alongside 4 Microsoft certifications
                  including Fabric Data Engineer Associate (DP-700).
                </p>
              </motion.div>

              {/* Quick Navigation CTAs */}
              <div className="flex flex-wrap gap-2.5 mb-5">
                <button
                  onClick={() => onNavigate?.(3)}
                  className="bg-ink text-paper px-4 py-2.5 border-2 border-ink label-text text-xs font-bold shadow-[3px_3px_0_#b8891e] hover:bg-gold hover:text-ink transition-colors cursor-pointer"
                >
                  ★ EXPLORE FLAGSHIP PROJECTS →
                </button>
                <button
                  onClick={() => onNavigate?.(7)}
                  className="bg-cream text-ink px-4 py-2.5 border-2 border-ink label-text text-xs font-bold shadow-[3px_3px_0_#141210] hover:bg-ink hover:text-paper transition-colors cursor-pointer"
                >
                  ◆ SKILLS &amp; ARCHITECTURE MATRIX
                </button>
                <button
                  onClick={() => onNavigate?.(10)}
                  className="bg-paper text-ink px-4 py-2.5 border-2 border-ink label-text text-xs font-bold hover:bg-ink hover:text-paper transition-colors cursor-pointer"
                >
                  ⬇ FULL-STACK &amp; FLUTTER RÉSUMÉS
                </button>
              </div>
            </div>

            <div>
              <SectionDivider label="FRONT-PAGE DISPATCHES" />

              {/* 3 Tactile Front-Page Story Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
                {frontStories.map((story, i) => {
                  const content = (
                    <motion.div
                      className="press-card p-3.5 h-full flex flex-col justify-between text-left"
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.4 + i * 0.1 }}
                    >
                      <div>
                        <div className="flex items-center justify-between border-b border-ink/20 pb-1.5 mb-2">
                          <span className="label-text text-[9px] font-bold text-gold">
                            {story.label}
                          </span>
                          <span className="label-text text-[9px] text-ink-faded">{story.folio}</span>
                        </div>
                        <h3 className="headline-sm text-ink ink-bleed mb-1.5 leading-snug">
                          {story.headline}
                        </h3>
                        <p className="body-text text-xs text-ink-faded">{story.teaser}</p>
                      </div>
                      <p className="label-text text-[10px] font-bold text-ink mt-3 pt-2 border-t border-ink/15">
                        {story.cta}
                      </p>
                    </motion.div>
                  );

                  return story.targetPage !== null ? (
                    <button
                      key={story.folio}
                      onClick={() => onNavigate?.(story.targetPage!)}
                      className="cursor-pointer w-full bg-transparent border-0 p-0 h-full"
                    >
                      {content}
                    </button>
                  ) : (
                    <a
                      key={story.folio}
                      href={story.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block h-full"
                    >
                      {content}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom broadsheet footer ticker */}
        <div className="mt-7">
          <OrnateRule thick />
          <div className="flex flex-wrap items-center justify-between gap-2 py-2">
            <span className="label-text text-[11px] text-gold font-bold shrink-0">
              ★ LATEST EDITION HIGHLIGHTS:
            </span>
            <p className="label-text text-[11px] text-ink flex-1 truncate">
              SIH 2026 Winner (1 of 480 · VaaniSetu) · Procksi (954 Users · ₹80K Funded) · SolarPro (₹50K App Sold) ·
              Microsoft DP-700 &amp; DP-900 Certified · KrugerX Browser &amp; CareLink Live
            </p>
            <button
              onClick={() => onNavigate?.(1)}
              className="label-text text-[11px] font-bold text-ink underline hover:text-gold cursor-pointer shrink-0"
            >
              TURN TO PAGE 02 →
            </button>
          </div>
          <OrnateRule thick />
        </div>
      </div>
    </article>
  );
}
