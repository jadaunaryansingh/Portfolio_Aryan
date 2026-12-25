"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { OrnateRule, SectionDivider } from "@/components/newspaper/Typography";
import VintageStamp from "@/components/newspaper/VintageStamp";
import AdBlock from "@/components/newspaper/AdBlock";

const contactItems = [
  {
    id: "email",
    type: "ELECTRONIC MAIL",
    label: "Email",
    value: "aryansinghjadaun@gmail.com",
    description: "Fastest line of correspondence. Direct replies within 24 hours.",
    icon: "✉",
    href: "mailto:aryansinghjadaun@gmail.com",
    copyValue: "aryansinghjadaun@gmail.com",
  },
  {
    id: "github",
    type: "CODE REPOSITORY",
    label: "GitHub",
    value: "github.com/jadaunaryansingh",
    description: "Explore 40+ repositories: Procksi, SolarPro, VaaniSetu, KrugerX & CareLink.",
    icon: "◈",
    href: "https://github.com/jadaunaryansingh",
    copyValue: "https://github.com/jadaunaryansingh",
  },
  {
    id: "linkedin",
    type: "PROFESSIONAL NETWORK",
    label: "LinkedIn",
    value: "linkedin.com/in/aryan-singh-jadaun",
    description: "Connect for Full-Stack & Flutter engineering opportunities and collaborations.",
    icon: "◉",
    href: "https://www.linkedin.com/in/aryan-singh-jadaun",
    copyValue: "https://www.linkedin.com/in/aryan-singh-jadaun",
  },
  {
    id: "whatsapp",
    type: "INSTANT MESSENGER",
    label: "WhatsApp",
    value: "+91 98370 39028",
    description: "Direct messages Monday–Saturday, 10 AM – 9 PM IST.",
    icon: "☎",
    href: "https://wa.me/919837039028",
    copyValue: "+919837039028",
  },
];

const classifiedAds = [
  {
    title: "FULL-STACK DEVELOPER — READY TO SHIP",
    body: "React, FastAPI, Node.js, PostgreSQL, Docker & AWS. Shipped Procksi to 954 live university users with ₹80K funding secured.",
    cta: "INQUIRE NOW",
  },
  {
    title: "FLUTTER & MOBILE ENGINEER",
    body: "Flutter 3.x, Dart, Provider/Riverpod, Firebase, Supabase & On-Device ONNX ML. Built SolarPro (₹50K client sale) & VaaniSetu (SIH Winner).",
    cta: "CONTACT ARYAN",
  },
  {
    title: "AGENTIC AI & DATA SYSTEMS",
    body: "LangGraph, RAG, ONNX Runtime & 4× Microsoft Certified (including Fabric Data Engineer Associate DP-700). Built for production.",
    cta: "START A PROJECT",
  },
];

function AnimatedSignature() {
  return (
    <motion.div className="mt-2">
      <motion.svg viewBox="0 0 300 60" className="w-56 h-12">
        <motion.text
          x="8"
          y="44"
          style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: "26px", fill: "#141210" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.25 }}
        >
          Aryan Singh Jadaun
        </motion.text>
        <motion.line
          x1="8"
          y1="52"
          x2="292"
          y2="52"
          stroke="#141210"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.6 }}
        />
      </motion.svg>
      <p className="label-text text-[10px] text-ink-faded mt-1">
        Full-Stack &amp; Flutter Developer · GLA University, Mathura
      </p>
    </motion.div>
  );
}

export default function Page9Contact({ onNavigate }: { onNavigate?: (page: number) => void }) {
  const [copied, setCopied] = useState("");

  const copyToClipboard = (value: string, id: string) => {
    navigator.clipboard.writeText(value).catch(() => {});
    setCopied(id);
    setTimeout(() => setCopied(""), 2000);
  };

  return (
    <article className="newspaper-page min-h-screen paper-aged grain-overlay pb-20">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="text-center mb-5">
          <div className="flex items-center justify-between border-b border-ink pb-1 mb-2 text-[10px] label-text text-ink-faded">
            <span>SECTION J · CLASSIFIEDS &amp; RÉSUMÉS</span>
            <span className="text-gold font-bold">★ OPEN FOR FULL-STACK &amp; FLUTTER ROLES ★</span>
            <span>FINAL EDITION</span>
          </div>
          <OrnateRule thick />
          <motion.h2
            className="headline-xl ink-bleed my-3"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Classifieds &amp;
            <br />
            Correspondence
          </motion.h2>
          <OrnateRule thick />
          <p className="label-text text-xs text-ink-faded mt-2">
            DIRECT HIRING · TWO ROLE-SPECIFIC RÉSUMÉS · COLLABORATIONS — AGRA &amp; MATHURA BUREAU
          </p>
        </div>

        <div className="grid grid-cols-12 gap-6 mt-6">
          {/* LEFT 8 COLS */}
          <div className="col-span-12 lg:col-span-8 space-y-6">
            {/* Dark Hero Hiring & Dual-Track Résumé Banner */}
            <motion.div
              className="bg-ink text-paper p-6 border-[3px] border-ink shadow-[6px_6px_0_#b8891e] relative"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="absolute inset-3 border border-gold/40 pointer-events-none" />

              <div className="relative z-10">
                <p className="label-text text-[10px] text-gold font-bold tracking-[0.22em] mb-2">
                  ★ FEATURED PLACEMENT ANNOUNCEMENT ★
                </p>
                <h3
                  className="mb-3"
                  style={{
                    fontFamily: "'Abril Fatface', cursive",
                    fontSize: "clamp(1.35rem, 3vw, 1.95rem)",
                    color: "#f6ecd9",
                    lineHeight: 1.12,
                  }}
                >
                  Full-Stack &amp; Flutter Developer Open For Opportunities
                </h3>
                <p className="body-text text-sm mb-3" style={{ color: "#e8d5b0" }}>
                  Aryan Singh Jadaun — B.Tech CSE (AI &amp; ML) undergraduate at GLA University,
                  4× Microsoft Certified (incl. Fabric Data Engineer Associate DP-700), SIH 2026
                  Winner (1 of 480 teams), and builder of Procksi (954 users, ₹80K funded) &amp;
                  SolarPro (₹50K client sale). Open to internships, full-time roles, remote, and
                  relocation.
                </p>
                <p
                  className="body-text text-xs mb-5 italic border-l-2 border-gold pl-3"
                  style={{ color: "#f6ecd9" }}
                >
                  Two tailored résumés — pick the exact engineering track aligned with your opening
                  for immediate review:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-5">
                  {/* Full-Stack Track */}
                  <div className="border-2 border-gold/70 bg-paper/5 p-3.5">
                    <p className="label-text text-xs text-gold font-bold tracking-widest mb-1">
                      01 · FULL-STACK DEVELOPER
                    </p>
                    <p className="body-text text-[11px] mb-3" style={{ color: "#e8d5b0" }}>
                      React · FastAPI · Node.js · PostgreSQL · Docker · AWS · Agentic AI
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href="/resumes/Aryan_Singh_Jadaun_Full_Stack_Resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        id="download-fullstack-pdf"
                        className="inline-block bg-gold text-ink border-2 border-gold px-3 py-1.5 label-text text-[11px] font-bold hover:bg-paper hover:border-paper transition-colors"
                      >
                        ⬇ PDF RÉSUMÉ
                      </a>
                      <a
                        href="https://freezing-pepper-94f.notion.site/ARYAN-SINGH-JADAUN-43e6bf65d5588022a46fc7357493e16f?pvs=74"
                        target="_blank"
                        rel="noopener noreferrer"
                        id="fullstack-resume"
                        className="inline-block border-2 border-gold text-gold px-3 py-1.5 label-text text-[11px] font-bold hover:bg-gold hover:text-ink transition-colors"
                      >
                        ↗ NOTION
                      </a>
                    </div>
                  </div>

                  {/* Flutter Track */}
                  <div className="border-2 border-gold/70 bg-paper/5 p-3.5">
                    <p className="label-text text-xs text-gold font-bold tracking-widest mb-1">
                      02 · FLUTTER DEVELOPER
                    </p>
                    <p className="body-text text-[11px] mb-3" style={{ color: "#e8d5b0" }}>
                      Flutter 3.x · Dart · Riverpod · Firebase · Supabase · On-Device ONNX
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href="/resumes/Aryan_Singh_Jadaun_Flutter_Developer_Resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        id="download-flutter-pdf"
                        className="inline-block bg-gold text-ink border-2 border-gold px-3 py-1.5 label-text text-[11px] font-bold hover:bg-paper hover:border-paper transition-colors"
                      >
                        ⬇ PDF RÉSUMÉ
                      </a>
                      <a
                        href="https://freezing-pepper-94f.notion.site/ARYAN-SINGH-JADAUN-43e6bf65d558802dbd65ed69e4056bfb"
                        target="_blank"
                        rel="noopener noreferrer"
                        id="flutter-resume"
                        className="inline-block border-2 border-gold text-gold px-3 py-1.5 label-text text-[11px] font-bold hover:bg-gold hover:text-ink transition-colors"
                      >
                        ↗ NOTION
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <a
                    href="mailto:aryansinghjadaun@gmail.com"
                    id="email-cta"
                    className="inline-block border-2 border-paper text-paper px-4 py-2 label-text text-xs font-bold hover:bg-paper hover:text-ink transition-colors"
                  >
                    ✉ SEND EMAIL
                  </a>
                  <a
                    href="https://wa.me/919837039028"
                    target="_blank"
                    rel="noopener noreferrer"
                    id="whatsapp-cta"
                    className="inline-block border-2 border-green-400 text-green-400 px-4 py-2 label-text text-xs font-bold hover:bg-green-400 hover:text-ink transition-colors"
                  >
                    ✆ WHATSAPP DIRECT
                  </a>
                  <button
                    onClick={() => onNavigate?.(3)}
                    className="inline-block border-2 border-paper/50 text-paper/90 px-4 py-2 label-text text-xs font-bold hover:border-gold hover:text-gold transition-colors cursor-pointer"
                  >
                    ★ VIEW PROJECTS
                  </button>
                </div>
              </div>
            </motion.div>

            {/* 4 Interactive Contact Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {contactItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  className="press-card p-4 flex flex-col justify-between"
                  id={`contact-${item.id}`}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="block group">
                    <div className="flex items-start gap-3">
                      <span className="w-10 h-10 bg-ink text-gold flex items-center justify-center text-lg shrink-0 border border-ink">
                        {item.icon}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="label-text text-[10px] font-bold text-gold tracking-widest mb-0.5">
                          {item.type}
                        </p>
                        <p className="font-playfair font-bold text-ink text-sm break-all group-hover:text-gold transition-colors">
                          {item.value}
                        </p>
                        <p className="body-text text-xs text-ink-faded mt-1">{item.description}</p>
                      </div>
                    </div>
                  </a>
                  <button
                    onClick={() => copyToClipboard(item.copyValue, item.id)}
                    className="mt-3 label-text text-[10px] font-bold text-ink-faded border-t border-ink/20 pt-2 w-full text-left hover:text-gold transition-colors cursor-pointer"
                  >
                    {copied === item.id ? "✓ COPIED TO CLIPBOARD!" : "⊕ COPY TO CLIPBOARD"}
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Retro Classifieds */}
            <SectionDivider label="CLASSIFIED ADVERTISEMENTS" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {classifiedAds.map((ad, i) => (
                <AdBlock
                  key={i}
                  title={ad.title}
                  body={ad.body}
                  cta={ad.cta}
                  onClick={() => window.open("mailto:aryansinghjadaun@gmail.com")}
                  className="h-full"
                />
              ))}
            </div>
          </div>

          {/* RIGHT 4 COLS */}
          <aside className="col-span-12 lg:col-span-4 space-y-5">
            {/* QR Code */}
            <div className="press-card p-4 text-center">
              <p className="label-text text-[10px] font-bold tracking-widest border-b border-ink pb-2 mb-3">
                ── SCAN TO CONNECT ──
              </p>
              <div className="w-28 mx-auto mb-2 border-2 border-ink p-1.5 bg-white">
                <img
                  src="/textures/qrcode.png"
                  alt="Scan to Connect QR Code"
                  className="w-full h-auto object-contain filter contrast-[1.1] grayscale"
                />
              </div>
              <p className="label-text text-[10px] text-ink-faded">portfolioaryanjadaun.engineer</p>
            </div>

            {/* Bureau Location */}
            <div className="press-card overflow-hidden">
              <div className="bg-ink text-paper px-4 py-2 text-center border-b-2 border-gold">
                <p className="label-text text-[10px] font-bold tracking-widest text-gold">
                  ── BUREAU LOCATION ──
                </p>
              </div>
              <div className="p-4">
                <p className="font-playfair font-bold text-ink text-sm">Agra &amp; Mathura, UP</p>
                <p className="body-text text-xs text-ink-faded">India · Open to Remote &amp; Relocation</p>
                <div className="mt-3 pt-2.5 border-t border-ink/15 space-y-1.5">
                  <p className="body-text text-xs text-ink-light">📍 GLA University, Mathura (B.Tech 2028)</p>
                  <p className="body-text text-xs text-ink-light">💼 GLAPMS · RightAds Digital · LinuxWorld</p>
                  <p className="body-text text-xs text-ink-light">🏆 SIH 2026 Winner · 4× Microsoft Certified</p>
                </div>
              </div>
            </div>

            {/* Signature */}
            <div className="press-card p-4">
              <p className="label-text text-[10px] font-bold tracking-widest border-b border-ink pb-2 mb-2">
                ── AUTHENTICATED BY ──
              </p>
              <AnimatedSignature />
            </div>

            {/* Social Directory */}
            <div className="press-card p-4">
              <p className="label-text text-[10px] font-bold tracking-widest border-b border-ink pb-2 mb-2">
                ── SOCIAL BUREAU ──
              </p>
              {[
                { label: "GitHub", handle: "@jadaunaryansingh", href: "https://github.com/jadaunaryansingh", id: "social-github" },
                { label: "LinkedIn", handle: "aryan-singh-jadaun", href: "https://www.linkedin.com/in/aryan-singh-jadaun", id: "social-linkedin" },
                { label: "Email", handle: "aryansinghjadaun@gmail.com", href: "mailto:aryansinghjadaun@gmail.com", id: "social-email" },
                { label: "WhatsApp", handle: "+91 98370 39028", href: "https://wa.me/919837039028", id: "social-whatsapp" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  id={social.id}
                  className="flex items-center justify-between py-2 border-b border-ink/15 last:border-0 hover:text-gold transition-colors"
                >
                  <span className="label-text text-xs font-bold">{social.label}</span>
                  <span className="body-text text-xs text-ink-faded truncate max-w-[60%] text-right">
                    {social.handle}
                  </span>
                </a>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <VintageStamp text="AVAILABLE NOW" color="#b8891e" delay={0.15} />
              <VintageStamp text="HIRE ME" color="#141210" delay={0.35} />
            </div>
          </aside>
        </div>

        {/* Colophon Footer */}
        <div className="mt-8 text-center border-t-4 border-ink pt-4">
          <OrnateRule />
          <p className="font-abril text-ink ink-bleed mt-2" style={{ fontSize: "clamp(1.05rem, 2.2vw, 1.5rem)" }}>
            The Developer Daily · Collector&apos;s Edition · Est. MMXXIV
          </p>
          <p className="label-text text-xs text-ink-faded mt-1">
            &ldquo;All The Code That&apos;s Fit To Print&rdquo; · Aryan Singh Jadaun · Agra, India · portfolioaryanjadaun.engineer
          </p>
          <OrnateRule />
        </div>
      </div>
    </article>
  );
}
