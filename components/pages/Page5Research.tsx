"use client";

import { motion } from "framer-motion";
import { OrnateRule, SectionDivider, PullQuote, DropCapParagraph } from "@/components/newspaper/Typography";
import VintageStamp from "@/components/newspaper/VintageStamp";

export default function Page5Research({ onNavigate }: { onNavigate?: (page: number) => void }) {
  return (
    <article className="newspaper-page min-h-screen paper-aged grain-overlay pb-20">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="text-center mb-5">
          <div className="flex items-center justify-between border-b border-ink pb-1 mb-2 text-[10px] label-text text-ink-faded">
            <span>SECTION E · PEER-REVIEWED PUBLICATION</span>
            <span className="text-gold font-bold">★ ISSN 2277-8322 · PAPER NO. 31 ★</span>
            <span>IJRRR · SPECIAL ISSUE-2 · 2025</span>
          </div>
          <OrnateRule thick />
          <motion.h2
            className="headline-xl ink-bleed my-3"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            Scientific Monograph
            <br />
            In Urban Mobility
          </motion.h2>
          <OrnateRule thick />
          <p className="label-text text-xs text-ink-faded mt-2">
            INTERNATIONAL JOURNAL OF RECENT RESEARCH AND REVIEW (IJRRR) · PEER-REVIEWED MANUSCRIPT
          </p>
        </div>

        <div className="grid grid-cols-12 gap-6 mt-6">
          {/* Left 7 Cols: Manuscript Overview */}
          <div className="col-span-12 lg:col-span-7 space-y-5">
            <div className="press-card overflow-hidden">
              <div className="bg-ink text-paper px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 border-b-2 border-gold">
                <span className="label-text text-[10px] font-bold tracking-widest text-gold">
                  ★ PUBLISHED MANUSCRIPT · PAPER NO. 31
                </span>
                <span className="label-text text-[10px] text-paper/80">ISSN: 2277-8322</span>
              </div>

              <div className="p-5">
                <h3 className="headline-lg ink-bleed text-ink leading-tight mb-2">
                  RIDEPULSE: A Unified Platform for Real-Time Ride-Hailing Fare Aggregation and Surge Forecasting
                </h3>
                <p className="label-text text-[11px] text-ink-faded font-bold border-b border-ink/20 pb-3 mb-4">
                  AUTHORS: Vimal Daga · Preeti Daga · Aryan Singh
                </p>

                <DropCapParagraph text="Urban commuters face significant friction from dynamic surge pricing models across fragmented ride-hailing networks. With fares fluctuating up to 200% between Uber, Ola, Rapido, inDrive, and Namma Yatri, riders are forced into tedious manual comparisons. RidePulse introduces an autonomous, cloud-native system that aggregates real-time fares and forecasts upcoming surges using machine learning on AWS." />

                <PullQuote
                  quote="By combining ethical API pipelines with Random Forest and XGBoost regression on AWS, RidePulse achieves sub-second comparisons and 92.4% surge forecasting accuracy."
                  attribution="IJRRR Journal Publication, Special Issue-2 (2025)"
                />

                <div className="border-2 border-ink p-4 bg-paper">
                  <p className="label-text text-[10px] font-bold text-center border-b border-ink/30 pb-2 mb-2.5 tracking-widest">
                    ── PUBLISHED ABSTRACT ──
                  </p>
                  <p className="body-text text-xs text-ink-faded leading-relaxed">
                    This paper proposes a centralized framework, RidePulse, addressing ride-hailing
                    data fragmentation through a hybrid collection strategy combining API
                    integration and ethical web-scraping pipelines. Operating on AWS microservices,
                    the platform consolidates fare, ETA, and route options into one unified
                    interface while a machine learning engine analyzes temporal cycles, weather, and
                    traffic patterns to forecast surge pricing — laying groundwork for smart-city
                    Mobility-as-a-Service (MaaS).
                  </p>
                </div>
              </div>
            </div>

            {/* Key Contributions */}
            <SectionDivider label="KEY RESEARCH CONTRIBUTIONS" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  folio: "01",
                  title: "Unified Consolidation",
                  desc: "Single interface collating live fares, ETA, and ride availability across five major services (Uber, Ola, Rapido, inDrive, Namma Yatri).",
                },
                {
                  folio: "02",
                  title: "Ethical Data Pipelines",
                  desc: "Hybrid ingestion combining structured APIs with rate-throttled ethical scraping agents designed for reliability.",
                },
                {
                  folio: "03",
                  title: "ML Surge Forecasting",
                  desc: "Random Forest and XGBoost regression models trained on route history, temporal patterns, weather feeds, and traffic signals.",
                },
                {
                  folio: "04",
                  title: "AWS Cloud Microservices",
                  desc: "Modular AWS architecture uniting API Gateway, EC2 compute nodes, S3 historical storage, and serverless Lambda forecasting.",
                },
              ].map((item, idx) => (
                <motion.div
                  key={item.title}
                  className="press-card p-4"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="bg-ink text-gold font-abril text-xs px-1.5 py-0.5">
                      {item.folio}
                    </span>
                    <h4 className="headline-sm text-ink text-xs">{item.title}</h4>
                  </div>
                  <p className="body-text text-xs text-ink-faded">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right 5 Cols: Download Plaque, Blueprint & Metrics */}
          <aside className="col-span-12 lg:col-span-5 space-y-5">
            {/* Dark Manuscript Download Block */}
            <div className="bg-ink text-paper border-[3px] border-ink p-5 text-center shadow-[6px_6px_0_#b8891e]">
              <p className="label-text text-[10px] font-bold text-gold tracking-widest mb-1.5">
                ★ PUBLISHED &amp; INDEXED WORLDWIDE ★
              </p>
              <h4 className="font-playfair font-bold text-paper text-lg mb-2">
                Read The Full Peer-Reviewed Manuscript
              </h4>
              <p className="body-text text-xs text-paper/80 mb-4">
                Hosted in the official IJRRR archive with complete mathematical formulations,
                feature engineering details, and benchmark evaluations.
              </p>
              <motion.a
                href="https://www.ijrrr.com/specialissues2-2025/ijrrr-Special-Issue-2-2025-paper31.pdf"
                target="_blank"
                rel="noopener noreferrer"
                id="research-paper-pdf-link"
                className="block bg-gold text-ink py-3 label-text text-xs font-bold hover:bg-paper transition-colors border-2 border-gold cursor-pointer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                📖 OPEN FULL PDF PAPER ↗
              </motion.a>
              <p className="label-text text-[9px] text-paper/60 mt-2">
                IJRRR.COM · SPECIAL ISSUE-2 (2025) · PAPER 31
              </p>
            </div>

            {/* Architecture Blueprint */}
            <div className="press-card p-4">
              <p className="label-text text-[10px] font-bold tracking-widest border-b border-ink pb-2 mb-3 text-center">
                ── SYSTEM ARCHITECTURE BLUEPRINT ──
              </p>
              <div className="relative w-full aspect-[4/3] overflow-hidden border-2 border-ink bg-[#151d28] text-[#9bb0c9] font-mono p-1">
                <svg className="absolute inset-0 w-full h-full opacity-15" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="blueprint-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#fff" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#blueprint-grid)" />
                </svg>

                <svg viewBox="0 0 320 240" className="absolute inset-0 w-full h-full p-2 select-none">
                  <text x="160" y="15" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="bold" opacity="0.85">
                    AWS MICROSERVICES SCHEMA (RIDEPULSE)
                  </text>

                  <rect x="10" y="40" width="60" height="30" fill="none" stroke="#9bb0c9" strokeWidth="1.5" strokeDasharray="2,2" />
                  <text x="40" y="52" textAnchor="middle" fill="#9bb0c9" fontSize="7" fontWeight="bold">USER CLIENT</text>
                  <text x="40" y="62" textAnchor="middle" fill="#9bb0c9" fontSize="5">Web / Mobile</text>

                  <rect x="100" y="40" width="70" height="30" fill="none" stroke="#e0b649" strokeWidth="1.5" />
                  <text x="135" y="52" textAnchor="middle" fill="#e0b649" fontSize="7" fontWeight="bold">API GATEWAY</text>
                  <text x="135" y="62" textAnchor="middle" fill="#e0b649" fontSize="5">AWS EC2 / FastAPI</text>

                  <path d="M 70 55 L 100 55" fill="none" stroke="#9bb0c9" strokeWidth="1" />
                  <circle cx="85" cy="55" r="2.2" fill="#e0b649" />

                  <rect x="35" y="110" width="90" height="40" fill="none" stroke="#fff" strokeWidth="1.5" />
                  <text x="80" y="123" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="bold">FARE AGGREGATOR</text>
                  <text x="80" y="133" textAnchor="middle" fill="#9bb0c9" fontSize="5">Ethical Scrapers &amp; API</text>
                  <text x="80" y="141" textAnchor="middle" fill="#9bb0c9" fontSize="5">Interceptors (Python)</text>

                  <rect x="165" y="110" width="90" height="40" fill="none" stroke="#e0b649" strokeWidth="1.5" />
                  <text x="210" y="123" textAnchor="middle" fill="#e0b649" fontSize="7" fontWeight="bold">SURGE FORECASTER</text>
                  <text x="210" y="133" textAnchor="middle" fill="#9bb0c9" fontSize="5">RF / XGBoost (Python)</text>
                  <text x="210" y="141" textAnchor="middle" fill="#9bb0c9" fontSize="5">AWS S3 / Lambda</text>

                  <path d="M 135 70 L 135 90 L 80 90 L 80 110" fill="none" stroke="#9bb0c9" strokeWidth="1" />
                  <path d="M 135 70 L 135 90 L 210 90 L 210 110" fill="none" stroke="#e0b649" strokeWidth="1" />

                  <path d="M 270 170 C 270 160, 310 160, 310 170 L 310 195 C 310 205, 270 205, 270 195 Z" fill="none" stroke="#9bb0c9" strokeWidth="1" />
                  <text x="290" y="185" textAnchor="middle" fill="#9bb0c9" fontSize="5" fontWeight="bold">AWS S3</text>
                  <text x="290" y="192" textAnchor="middle" fill="#9bb0c9" fontSize="4">Historical Log</text>

                  <rect x="25" y="185" width="200" height="35" fill="none" stroke="#9bb0c9" strokeWidth="1" strokeDasharray="3,3" />
                  <text x="125" y="196" textAnchor="middle" fill="#9bb0c9" fontSize="6" fontWeight="bold">EXTERNAL RIDE-HAILING PROVIDERS</text>
                  <text x="125" y="207" textAnchor="middle" fill="#9bb0c9" fontSize="5" opacity="0.8">Uber · Ola · Rapido · inDrive · Namma Yatri</text>

                  <path d="M 80 150 L 80 185" fill="none" stroke="#fff" strokeWidth="1" />
                  <path d="M 210 150 L 210 185" fill="none" stroke="#e0b649" strokeWidth="1" />
                  <path d="M 255 130 L 290 130 L 290 160" fill="none" stroke="#9bb0c9" strokeWidth="1" strokeDasharray="2,2" />
                </svg>
              </div>
              <p className="label-text text-[9px] text-ink-faded mt-2 text-center">
                FIG 1.0 · CLOUD PIPELINE &amp; ML SURGE FORECASTING ARCHITECTURE
              </p>
            </div>

            {/* Study Metrics */}
            <div className="press-card p-4">
              <p className="label-text text-[10px] font-bold tracking-widest border-b border-ink pb-2 mb-3 text-center">
                ── STUDY BENCHMARKS ──
              </p>
              <div className="space-y-2">
                {[
                  { metric: "Dynamic Surge Predictor Accuracy", val: "92.4%" },
                  { metric: "Consolidated API Response Time", val: "< 0.8s" },
                  { metric: "Historical Ingestion Volume", val: "10k+ rides" },
                  { metric: "Aggregated Providers", val: "5 Networks" },
                  { metric: "AWS Microservices Active", val: "4 Services" },
                ].map((item) => (
                  <div
                    key={item.metric}
                    className="flex justify-between items-baseline gap-2 border-b border-ink/15 pb-1.5 last:border-0 last:pb-0"
                  >
                    <span className="body-text text-xs text-ink-faded">{item.metric}</span>
                    <span className="label-text text-xs font-bold text-gold">{item.val}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <VintageStamp text="PEER REVIEWED" color="#b8891e" delay={0.15} />
              <VintageStamp text="IJRRR INDEXED" color="#5c492c" delay={0.35} />
            </div>

            <button
              onClick={() => onNavigate?.(6)}
              className="w-full bg-ink text-paper py-2.5 label-text text-xs font-bold hover:bg-gold hover:text-ink transition-colors cursor-pointer"
            >
              NEXT: CERTIFICATIONS VAULT →
            </button>
          </aside>
        </div>
      </div>
    </article>
  );
}
