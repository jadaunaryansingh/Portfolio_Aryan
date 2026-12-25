"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { OrnateRule, SectionDivider } from "@/components/newspaper/Typography";
import VintageStamp from "@/components/newspaper/VintageStamp";
import AdBlock from "@/components/newspaper/AdBlock";

const internships = [
  {
    folio: "RECORD 01",
    role: "Full Stack Developer Intern",
    company: "GLA University, Mathura · GLAPMS",
    duration: "May 2026 – July 2026 (3 Months)",
    impactCallout: "954 LIVE STUDENTS · ₹80,000 FUNDING SECURED · 4 ROLE PORTALS",
    summary:
      "Built and deployed GLAPMS (Procksi), an AI-based academic Project Management System running in production across GLA University.",
    bullets: [
      "Built and deployed GLAPMS (React, FastAPI microservices), an AI-based Project Management Portal used live by 954 students for 2nd and 3rd year project evaluation.",
      "Secured ₹80,000 in university funding and shipped 4 role-based portals (Admin, Panel, Student, Mentor) within a single unified repository.",
      "Integrated an AI-powered GitHub Analytics Agent capable of analyzing entire student repositories in depth within 2–3 minutes.",
      "Engineered an automated 3-stage AI escalation agent leveraging Twilio voice calls and email notifications for academic milestone tracking.",
    ],
    stack: ["React", "FastAPI", "PostgreSQL", "Redis", "Celery", "WebSockets", "Twilio", "Agentic AI"],
    color: "#1f4e79",
    hasOfferLetter: true,
    docLabel: "OFFICIAL INTERNSHIP COMPLETION CERTIFICATE",
    offerLetterUrl: "/certifications/GLA_Summer_Internship_2026.pdf",
  },
  {
    folio: "RECORD 02",
    role: "Android App Developer Intern",
    company: "RightAds Digital Pvt. Ltd.",
    duration: "October 2026 – December 2026 (3 Months, Remote)",
    impactCallout: "SOLARPRO FLUTTER APP · SOLD TO CLIENT FOR ₹50,000",
    summary:
      "Engineered SolarPro, a production Flutter Android application for end-to-end solar installation and service management.",
    bullets: [
      "Built SolarPro using Flutter, Dart, Firebase, and Supabase — a production Android application delivered and sold to the client for ₹50,000.",
      "Digitized 4 core solar operations: lead tracking, customer onboarding, payment verification, and workforce management.",
      "Designed tailored workflows for 4 user roles (sales teams, laborers, owners, and customers) with live job tracking and service requests.",
      "Implemented KEDL paperwork workflows, structured document uploads, and location-based tracking for field operations.",
    ],
    stack: ["Flutter", "Dart", "Firebase", "Supabase", "Android", "RBAC", "Location Services"],
    color: "#2e7d32",
    hasOfferLetter: false,
    docLabel: "",
    offerLetterUrl: "",
  },
  {
    folio: "RECORD 03",
    role: "Agentic AI & Cloud Intern",
    company: "LinuxWorld Informatics Pvt. Ltd.",
    duration: "May 2025 – August 2025 (3 Months)",
    impactCallout: "53 AUTOMATION MODULES · CI/CD & DOCKER ON AWS EC2",
    summary:
      "Built autonomous AI systems and deployed secure cloud architecture under the mentorship of Vimal Daga in Jaipur.",
    bullets: [
      "Deployed 53 automation modules integrating Twilio, WhatsApp, Email, LinkedIn, and SSH inside an Agentic AI Dashboard.",
      "Designed and deployed LangChain + Gemini AI agent orchestration workflows for autonomous decision making.",
      "Automated end-to-end CI/CD deployment pipelines using Jenkins, Docker, and AWS EC2 compute nodes.",
      "Configured containerization pipelines optimizing resource footprint and dependency isolation across environments.",
    ],
    stack: ["Python", "LangChain", "Gemini", "Docker", "Jenkins", "AWS EC2", "Twilio", "Linux"],
    color: "#d97706",
    hasOfferLetter: true,
    docLabel: "INTERNSHIP TRAINING & SELECTION CERTIFICATE",
    offerLetterUrl: "/Aryan_Singh.pdf",
  },
  {
    folio: "RECORD 04",
    role: "AI Web Development Intern",
    company: "InAmigos Foundation Pvt. Ltd.",
    duration: "May 2026 – August 2026 (3 Months)",
    impactCallout: "AI-POWERED WEB MODULES · CLOUD STAGING PIPELINES",
    summary:
      "Developed intelligent web applications integrating automation pipelines and full-stack modules.",
    bullets: [
      "Engineered AI-powered web solutions featuring responsive APIs and intelligent task automation capabilities.",
      "Optimized frontend module delivery for responsive client viewing and smooth runtime performance.",
      "Collaborated on unit testing, validation pipelines, and secure cloud staging deployments.",
    ],
    stack: ["React", "REST APIs", "Python", "Automation", "Cloud Staging"],
    color: "#6b8e23",
    hasOfferLetter: true,
    docLabel: "OFFICIAL INTERNSHIP OFFER LETTER",
    offerLetterUrl: "/InAmigos_Offer_Letter.pdf",
  },
];

const leadership = [
  {
    role: "Secretary & Head of Corporate Relations",
    org: "IEEE Computer Society Council, GLA University",
    duration: "Present Role",
    desc: "Directing council operations and bridging academic engineering talent with industry partnerships.",
    bullets: [
      "Orchestrating council operations, official communications, and technical event documentation.",
      "Building long-term corporate relationships for workshops, symposiums, and sponsorships.",
      "Coordinating industry collaborations with engineering stakeholders.",
    ],
  },
  {
    role: "E-Cell Member",
    org: "GLA University Entrepreneurship Cell",
    duration: "5 Months Active",
    desc: "Participated in startup ideation, venture pitch preparation, and entrepreneurial mentoring.",
    bullets: [
      "Contributed to startup ideation bootcamps and Business Model Canvas design workshops.",
      "Prepared pitch decks and financial projection blueprints for university startup challenges.",
    ],
  },
  {
    role: "Campus Ambassador",
    org: "SmartED Innovations",
    duration: "Academic Campaign",
    desc: "Represented SmartED on campus, driving student engagement, outreach, and brand visibility.",
    bullets: [
      "Promoted technical bootcamps as the bridge between students and program coordinators.",
      "Led digital promotion campaigns and peer onboarding across campus networks.",
    ],
  },
];

export default function Page3Experience({ onNavigate }: { onNavigate?: (page: number) => void }) {
  const [activePdf, setActivePdf] = useState<{ url: string; title: string; subtitle: string } | null>(null);

  return (
    <article className="newspaper-page min-h-screen paper-aged grain-overlay pb-20">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Editorial Page Header */}
        <div className="text-center mb-5">
          <div className="flex items-center justify-between border-b border-ink pb-1 mb-2 text-[10px] label-text text-ink-faded">
            <span>SECTION B · PROFESSIONAL CHRONICLES</span>
            <span className="text-gold font-bold">★ VERIFIED EMPLOYMENT &amp; LEADERSHIP RECORD ★</span>
            <span>2025 — 2026</span>
          </div>
          <OrnateRule thick />
          <motion.h2
            className="headline-xl ink-bleed my-3"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            Chronicles Of
            <br />
            Industry Involvement
          </motion.h2>
          <OrnateRule thick />
          <p className="label-text text-xs text-ink-faded mt-2">
            PRODUCTION INTERNSHIPS · CLIENT DELIVERIES · LEADERSHIP COUNCILS
          </p>
        </div>

        {/* Career Impact Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {[
            { val: "954", lbl: "Students On Procksi", sub: "GLAPMS Live Portal" },
            { val: "₹80K", lbl: "University Grant", sub: "GLA Univ. Funded" },
            { val: "₹50K", lbl: "Commercial Sale", sub: "SolarPro @ RightAds" },
            { val: "53+", lbl: "Automation Modules", sub: "LinuxWorld Dashboard" },
          ].map((stat, i) => (
            <motion.div
              key={stat.lbl}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="press-card p-3 text-center"
            >
              <p className="font-abril text-2xl text-ink leading-none">{stat.val}</p>
              <p className="label-text text-[10px] font-bold text-gold mt-1">{stat.lbl}</p>
              <p className="label-text text-[9px] text-ink-faded">{stat.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* Main 12-Col Grid */}
        <div className="grid grid-cols-12 gap-6">
          {/* LEFT 8 COLS: Internships */}
          <div className="col-span-12 lg:col-span-8 space-y-5">
            <SectionDivider label="PROFESSIONAL INTERNSHIPS" />

            {internships.map((job, idx) => (
              <motion.div
                key={job.role}
                className="press-card overflow-hidden relative"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                {/* Top Colored Ink Header Bar */}
                <div
                  className="px-4 py-2.5 text-paper flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink"
                  style={{ backgroundColor: "#141210" }}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: job.color }}
                    />
                    <span className="label-text text-[10px] font-bold tracking-widest text-gold">
                      {job.folio}
                    </span>
                    <span className="text-paper/30">|</span>
                    <span className="label-text text-[10px] font-bold text-paper/90">
                      {job.company}
                    </span>
                  </div>
                  <span className="label-text text-[10px] font-bold bg-paper text-ink px-2 py-0.5">
                    {job.duration}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-4 sm:p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <h3 className="headline-lg text-ink ink-bleed text-xl sm:text-2xl">{job.role}</h3>
                  </div>

                  {/* Gold Impact Callout Strip */}
                  <div
                    className="mb-3 px-3 py-1.5 border-l-4 bg-paper border border-ink/20"
                    style={{ borderLeftColor: job.color }}
                  >
                    <p className="label-text text-[10px] font-bold tracking-wider text-ink">
                      ★ {job.impactCallout}
                    </p>
                  </div>

                  <p className="body-text text-xs italic text-ink-faded mb-3">{job.summary}</p>

                  <ul className="space-y-2 mb-4">
                    {job.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex gap-2 items-start body-text text-xs text-ink-light">
                        <span className="text-gold shrink-0 mt-0.5">◆</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack Row */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {job.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-ink/70 bg-paper px-2 py-0.5 label-text text-[10px] font-bold text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Verified Document Banner */}
                  {job.hasOfferLetter && job.offerLetterUrl && (
                    <div className="mt-4 pt-3 border-t-2 border-dashed border-ink/25 flex flex-wrap items-center justify-between gap-3 bg-paper p-3 border border-ink">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xl">📜</span>
                        <div>
                          <p className="label-text text-[11px] font-bold text-ink tracking-wider">
                            {job.docLabel}
                          </p>
                          <p className="label-text text-[9px] text-ink-faded">
                            {job.company} · Verified Archive Record
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            setActivePdf({
                              url: job.offerLetterUrl,
                              title: `${job.company} — Official Document`,
                              subtitle: `${job.docLabel} · Aryan Singh Jadaun`,
                            })
                          }
                          className="label-text text-[11px] font-bold text-paper bg-ink px-3 py-1.5 hover:bg-gold hover:text-ink transition-colors cursor-pointer"
                        >
                          PREVIEW 👁
                        </button>
                        <a
                          href={job.offerLetterUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="label-text text-[11px] font-bold text-ink border border-ink px-3 py-1.5 hover:bg-ink hover:text-paper transition-colors"
                        >
                          OPEN PDF ↗
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* RIGHT 4 COLS: Leadership & Councils */}
          <aside className="col-span-12 lg:col-span-4 space-y-4">
            <SectionDivider label="LEADERSHIP & COUNCILS" />

            <div className="space-y-4">
              {leadership.map((lead, idx) => (
                <motion.div
                  key={lead.role}
                  className="press-card p-4"
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="flex justify-between items-baseline gap-2 border-b border-ink/20 pb-2 mb-2">
                    <h4 className="headline-sm text-ink text-xs font-bold">{lead.role}</h4>
                    <span className="label-text text-[9px] bg-ink text-paper px-1.5 py-0.5 shrink-0">
                      {lead.duration}
                    </span>
                  </div>
                  <p className="label-text text-[10px] text-gold font-bold mb-1.5 tracking-wider">
                    {lead.org}
                  </p>
                  <p className="body-text text-xs text-ink-faded mb-2.5">{lead.desc}</p>
                  <ul className="space-y-1.5">
                    {lead.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex gap-1.5 items-start text-xs text-ink-light leading-snug">
                        <span className="text-gold shrink-0">◇</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            <AdBlock
              title="Ready For Full-Stack & Flutter Teams"
              body="Proven track record across React/FastAPI portals (954 users) and commercial Flutter Android apps (₹50K client delivery)."
              cta="HIRE ME NOW →"
              onClick={() => onNavigate?.(10)}
            />

            <div className="flex flex-col items-center gap-3 pt-1">
              <VintageStamp text="PRODUCTION SHIPPED" color="#1f4e79" delay={0.2} />
              <VintageStamp text="FLUTTER & FULL-STACK" color="#2e7d32" delay={0.4} />
              <VintageStamp text="IEEE LEADERSHIP" color="#141210" delay={0.6} />
            </div>
          </aside>
        </div>
      </div>

      {/* Interactive PDF Document Modal */}
      <AnimatePresence>
        {activePdf && (
          <motion.div
            className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePdf(null)}
          >
            <motion.div
              className="bg-cream border-4 border-ink max-w-5xl w-full h-[88vh] flex flex-col p-4 relative shadow-[10px_10px_0_#000]"
              initial={{ scale: 0.92, y: 18 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 18 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink pb-3 mb-3">
                <div>
                  <h3 className="font-abril text-lg text-ink">{activePdf.title}</h3>
                  <p className="label-text text-xs text-ink-faded">{activePdf.subtitle}</p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={activePdf.url}
                    download
                    className="label-text text-xs font-bold text-paper bg-ink px-3 py-1.5 hover:bg-gold hover:text-ink transition-colors"
                  >
                    DOWNLOAD PDF ⬇
                  </a>
                  <button
                    onClick={() => setActivePdf(null)}
                    className="label-text text-xs font-bold text-ink border-2 border-ink px-3 py-1.5 hover:bg-ink hover:text-paper transition-colors cursor-pointer"
                  >
                    CLOSE ✕
                  </button>
                </div>
              </div>

              <div className="flex-1 w-full bg-paper-dark border-2 border-ink overflow-hidden">
                <iframe src={activePdf.url} className="w-full h-full border-0" title={activePdf.title} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
