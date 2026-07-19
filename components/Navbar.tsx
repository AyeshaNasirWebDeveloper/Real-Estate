"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#properties", label: "Properties" },
  { href: "#communities", label: "Communities" },
  { href: "#agents", label: "Agents" },
  { href: "#insights", label: "Market Insights" },
  { href: "#testimonials", label: "Testimonials" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-[200] transition-all duration-500 ${
        scrolled
          ? "py-4 bg-ink/75 backdrop-blur-xl backdrop-saturate-150 border-b border-line"
          : "py-6 border-b border-transparent"
      }`}
    >
      <div className="max-w-wrap mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#hero" className="flex flex-col leading-none">
          <span className="font-serif text-[19px] text-bone">For You</span>
          <span className="font-mono text-[9px] tracking-[0.32em] uppercase text-brass mt-1">
            Real Estate · United States
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] text-bone/70 hover:text-bone relative group"
            >
              {l.label}
              <span className="absolute left-0 -bottom-1 w-0 h-px bg-brass transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href="#contact"
            className="text-[12px] uppercase tracking-[0.08em] text-ink bg-brass hover:bg-brass-bright px-6 py-3 rounded-sm transition-colors"
          >
            Schedule a Consultation
          </a>
        </nav>

        <button
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          className="md:hidden text-bone"
        >
          <Menu size={26} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-ink z-[300] flex flex-col p-8 md:hidden"
          >
            <div className="flex justify-end">
              <button aria-label="Close menu" onClick={() => setOpen(false)} className="text-bone">
                <X size={26} />
              </button>
            </div>
            <div className="flex flex-col gap-8 mt-16">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="font-serif text-3xl text-bone"
                >
                  {l.label}
                </motion.a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-4 inline-block text-center text-[12px] uppercase tracking-[0.08em] text-ink bg-brass px-6 py-4 rounded-sm"
              >
                Schedule a Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
