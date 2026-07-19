"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen bg-ink text-bone overflow-hidden flex items-center">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(1100px 700px at 78% 30%, rgba(180,145,90,0.16), transparent 60%), linear-gradient(180deg, rgba(20,23,26,0) 0%, rgba(20,23,26,0.9) 100%)",
        }}
      />
      <div className="max-w-wrap mx-auto px-6 md:px-12 relative z-10 grid md:grid-cols-[1.15fr_0.85fr] gap-10 items-center pt-32">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="eyebrow"
          >
            United States · Est. Reputation for Results
          </motion.div>

          <h1 className="font-serif text-[clamp(42px,6.4vw,92px)] leading-[0.98] my-6 overflow-hidden">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                className="block"
              >
                Luxury real estate.
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.28 }}
                className="block"
              >
                <em className="italic text-brass-bright font-normal">Exceptional</em> results.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="max-w-[460px] text-bone/70 text-[17px] mb-10"
          >
            Dallas Albert represents buyers, sellers, and investors across the country&apos;s most
            competitive markets — with the discretion of a private advisor and the reach of a
            national firm.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#search"
              className="font-mono text-[13px] uppercase tracking-[0.06em] bg-brass text-ink px-7 py-4 hover:bg-brass-bright transition-colors"
            >
              Explore Properties
            </a>
            <a
              href="#contact"
              className="font-mono text-[13px] uppercase tracking-[0.06em] border border-line text-bone px-7 py-4 hover:border-brass hover:text-brass-bright transition-colors"
            >
              Schedule a Consultation
            </a>
          </motion.div>
        </div>

        <div className="relative h-[420px] md:h-[520px]">
          <span className="absolute top-[6%] left-[4%] font-mono text-[9px] text-bone/50">38.9072&deg; N</span>
          <span className="absolute bottom-[8%] right-[4%] font-mono text-[9px] text-bone/50">77.0369&deg; W</span>
          <svg viewBox="0 0 400 400" fill="none" className="absolute inset-0 w-full h-full">
            <polygon points="60,220 200,120 340,220 340,340 60,340" fill="rgba(180,145,90,0.05)" />
            <motion.polyline
              points="40,220 200,110 360,220 360,340 40,340 40,220"
              stroke="#d4b078"
              strokeWidth="1"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.2, ease: "easeInOut", delay: 0.4 }}
            />
            <g stroke="#d4b078" strokeWidth="1" opacity={0.85}>
              <line x1="40" y1="220" x2="360" y2="220" />
              <polyline points="150,340 150,250 250,250 250,340" fill="none" />
              <line x1="170" y1="270" x2="170" y2="300" />
              <line x1="230" y1="270" x2="230" y2="300" />
              <line x1="90" y1="300" x2="130" y2="300" />
              <line x1="90" y1="300" x2="90" y2="270" />
              <line x1="130" y1="300" x2="130" y2="270" />
              <line x1="90" y1="270" x2="130" y2="270" />
              <circle cx="200" cy="60" r="16" fill="none" />
              <line x1="200" y1="44" x2="200" y2="20" />
            </g>
          </svg>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5 z-10">
        <div className="w-px h-11 bg-line relative overflow-hidden">
          <motion.span
            className="absolute left-0 top-[-100%] w-full h-full bg-brass"
            animate={{ top: ["-100%", "100%"] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
          />
        </div>
        <small className="font-mono text-[9px] tracking-[0.24em] uppercase text-bone/60">Scroll</small>
      </div>
    </section>
  );
}
