"use client";

import { motion } from "framer-motion";
import Masthead from "@/components/newspaper/Masthead";
import BreakingNewsTicker from "@/components/newspaper/BreakingNewsTicker";
import VintageStamp from "@/components/newspaper/VintageStamp";
import { OrnateRule, SectionDivider } from "@/components/newspaper/Typography";

const miniStories = [
  {
    label: "PRODUCTION · 954 USERS",
    headline: "PROCKSI (GLAPMS): ₹80K-Funded Portal Powers University Evaluations",
    teaser: "React · FastAPI microservices · 4 role portals & AI GitHub Analytics Agent live at procksi.in.",
    url: "https://www.procksi.in/",
    targetPage: null as number | null,
  },
  {
    label: "SIH 2026 · 1 OF 480 TEAMS",
    headline: "VAANISETU: Offline Hindi–Santali Voice Bridge Wins 1st Prize",
    teaser: "On-device ONNX inference (~3s latency) · Flutter, Sherpa-ONNX, IndicTrans2 & Piper VITS.",
    url: "",
    targetPage: 4,
  },
  {
    label: "COMMERCIAL · ₹50K APP SOLD",
    headline: "SOLARPRO Shipped · Open To Full-Stack & Flutter Roles",
    teaser: "Production Flutter app sold for ₹50K at RightAds Digital. Available for Full-Stack & Flutter roles.",
    url: "",
    targetPage: 10,
  },
];

function HalftonePortrait() {
  return (
    <div className="relative w-full aspect-[3/4] overflow-hidden border-2 border-ink bg-paper-dark">
      {/* Real Photo with high-contrast grayscale and vintage paper blending */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="/textures/Photo.jpeg"
          alt="Aryan Singh Jadaun"
          className="w-full h-full object-cover filter grayscale contrast-[1.25] brightness-[0.9] mix-blend-multiply"
        />
      </div>

      {/* Halftone grid pattern overlay */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.28] pointer-events-none mix-blend-multiply" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="halftone" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.0" fill="#111" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#halftone)" />
      </svg>

      {/* Subtle vignette/shadow edge */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_15px_rgba(0,0,0,0.4)]" />

      {/* Caption bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-ink text-paper text-center py-1.5 z-10">
        <p className="label-text text-xs tracking-widest">ARYAN SINGH JADAUN · FULL-STACK & FLUTTER · AGRA</p>
      </div>

      {/* Photo credit */}
      <div className="absolute top-2 left-2 rotate-90 origin-top-left z-10">
        <p className="label-text" style={{ fontSize: "0.55rem", color: "#5c4b2d" }}>
          ARCHIVE · THE DEVELOPER DAILY
        </p>
      </div>
    </div>
  );
}

export default function Page1FrontCover({ onNavigate }: { onNavigate?: (page: number) => void }) {
  return (
    <article className="newspaper-page min-h-screen paper-aged grain-overlay">
      <Masthead onNavigate={onNavigate} />

      <div className="max-w-7xl mx-auto px-4 py-4">
        <BreakingNewsTicker />

        <div className="mt-4 grid grid-cols-12 gap-4">
          {/* LEFT: Portrait + sidebar */}
          <motion.div
            className="col-span-12 md:col-span-4"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <HalftonePortrait />

            {/* Location / identity box */}
            <div className="mt-4 vintage-ad p-3">
              <p className="label-text text-xs text-ink-faded text-center mb-1">BUREAU OF IDENTITY</p>
              <div className="space-y-1.5 text-center">
                <p className="font-playfair font-bold text-ink text-sm">GLA University · Mathura</p>
                <p className="body-text text-xs text-ink-faded">B.Tech — AI & Machine Learning, 2028</p>
                <div className="h-px bg-ink opacity-20 my-1" />
                <p className="body-text text-xs text-ink-faded italic">
                  "Engineer. Builder. Dreamer. Rider."
                </p>
                <p className="body-text text-xs text-ink-faded">Raised in Agra · Tech-obsessed since childhood</p>
              </div>
            </div>

            <div className="flex gap-3 mt-4 flex-wrap">
              <button
                onClick={() => onNavigate?.(10)}
                className="cursor-pointer transition-transform hover:scale-105"
              >
                <VintageStamp text="OPEN TO WORK" color="#c9a227" delay={1.2} />
              </button>
              <VintageStamp text="VERIFIED" color="#111" delay={1.5} />
            </div>
          </motion.div>

          {/* RIGHT: Hero section */}
          <div className="col-span-12 md:col-span-8">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-px flex-1 bg-ink" />
              <span className="label-text text-xs tracking-widest text-gold font-bold">
                ✦ TECHNOLOGY & AI SPECIAL EDITION ✦
              </span>
              <div className="h-px flex-1 bg-ink" />
            </div>

            <motion.h2
              className="headline-xl ink-bleed mb-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              ARYAN SINGH JADAUN
              <br />
              BUILDS AI SYSTEMS
              <br />
              THAT THINK
            </motion.h2>

            <OrnateRule thick />

            <motion.p
              className="headline-md font-playfair font-normal italic mt-3 mb-4"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              Full-Stack Developer (React · FastAPI · Node.js) · Flutter Developer · 4× Microsoft Certified
            </motion.p>

            <motion.p
              className="body-text mb-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="drop-cap">
                Born in the historic city of Agra, I am a B.Tech CSE (AI &amp; ML) undergraduate at
                GLA University building production web platforms, cross-platform Flutter apps, and
                autonomous AI systems. Across 40+ GitHub repositories and internships at GLA
                University (GLAPMS), RightAds Digital, and LinuxWorld Informatics, I focus on
                shipping systems used by real people every day.
              </span>
            </motion.p>

            <motion.p
              className="body-text mb-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              From shipping Procksi — an ₹80K-funded portal used live by 954 students — and
              delivering SolarPro — a ₹50K commercial Flutter app — to winning Smart India
              Hackathon 2026 (1 of 480 teams) with VaaniSetu&apos;s offline on-device ONNX voice
              bridge and earning 4 Microsoft certifications (including Fabric Data Engineer
              Associate DP-700), I build software that ships and scales.
            </motion.p>

            <OrnateRule />

            {/* Mini stories */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              {miniStories.map((story, i) => {
                const targetPage = story.targetPage;
                return targetPage !== null ? (
                  <button
                    key={i}
                    onClick={() => onNavigate?.(targetPage)}
                    className="text-left cursor-pointer w-full bg-transparent border-0 p-0"
                  >
                    <motion.div
                      className="article-card border-r border-ink last:border-0 pr-4 last:pr-0 h-full"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.5, delay: 1.0 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="label-text text-xs text-gold font-bold mb-1">{story.label}</p>
                      <h3 className="headline-sm text-ink ink-bleed mb-2">{story.headline}</h3>
                      <p className="body-text text-xs text-ink-faded">{story.teaser}</p>
                    </motion.div>
                  </button>
                ) : (
                  <a
                    href={story.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={i}
                    className="block h-full"
                  >
                    <motion.div
                      className="article-card border-r border-ink last:border-0 pr-4 last:pr-0 h-full"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.5, delay: 1.0 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="label-text text-xs text-gold font-bold mb-1">{story.label}</p>
                      <h3 className="headline-sm text-ink ink-bleed mb-2">{story.headline}</h3>
                      <p className="body-text text-xs text-ink-faded">{story.teaser}</p>
                    </motion.div>
                  </a>
                );
              })}
            </div>

            <SectionDivider />

            {/* Stats row */}
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-2"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.35 }}
            >
              {[
                { num: "954", label: "Live Portal Users" },
                { num: "₹80K", label: "Funding Won" },
                { num: "₹50K", label: "App Sold" },
                { num: "1/480", label: "SIH 2026 Winner" },
              ].map(({ num, label }, idx) => (
                <motion.div
                  key={label}
                  whileHover={{ scale: 1.06, y: -2 }}
                  transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  className="text-center border-r border-ink last:border-0"
                >
                  <p className="font-abril text-ink ink-bleed" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)" }}>
                    {num}
                  </p>
                  <p className="label-text text-xs text-ink-faded">{label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-6">
          <OrnateRule thick />
          <div className="flex items-center gap-2 py-2">
            <span className="label-text text-xs text-gold font-bold shrink-0">TODAY IN AI:</span>
            <p className="label-text text-xs text-ink truncate">
              🏆 SIH 2026 Winner (1 of 480 teams · VaaniSetu) · Procksi Serving 954 Students (₹80K Funded) ·
              SolarPro Flutter App Sold for ₹50K · Microsoft Fabric Data Engineer Associate (DP-700) &amp; DP-900 Certified ·
              KrugerX Browser &amp; CareLink Live · 40+ GitHub Repositories
            </p>
          </div>
          <OrnateRule thick />
        </div>
      </div>
    </article>
  );
}
