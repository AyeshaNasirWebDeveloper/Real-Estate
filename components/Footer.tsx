"use client";

import { Instagram, Linkedin, Facebook, ShieldCheck, Home } from "lucide-react";
import { communities } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-ink text-bone pt-20 pb-8 border-t border-line">
      <div className="max-w-wrap mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-[1.4fr_0.7fr_0.7fr_0.9fr] gap-10 pb-14">
          <div>
            <div className="font-serif text-4xl mb-4">Dallas Albert</div>
            <p className="text-bone/60 text-[13px] max-w-[280px] mb-6">
              Luxury real estate for buyers, sellers, and investors across the United States.
            </p>
            <form className="flex border-b border-line max-w-xs mb-6" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                aria-label="Email for newsletter"
                className="flex-1 bg-transparent py-2.5 text-[13px] outline-none placeholder:text-bone/30"
              />
              <button type="submit" className="font-mono text-[11px] uppercase tracking-[0.08em] text-brass-bright">
                Subscribe
              </button>
            </form>
            <div className="flex gap-4 text-bone/50">
              <a href="#" aria-label="Instagram" className="hover:text-brass-bright"><Instagram size={16} /></a>
              <a href="#" aria-label="LinkedIn" className="hover:text-brass-bright"><Linkedin size={16} /></a>
              <a href="#" aria-label="Facebook" className="hover:text-brass-bright"><Facebook size={16} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-brass-bright mb-5">Company</h4>
            <ul className="flex flex-col gap-3 text-[14px] text-bone/60">
              <li><a href="#hero" className="hover:text-brass-bright">About</a></li>
              <li><a href="#agents" className="hover:text-brass-bright">Agents</a></li>
              <li><a href="#contact" className="hover:text-brass-bright">Contact</a></li>
              <li><a href="#" className="hover:text-brass-bright">Careers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-brass-bright mb-5">Explore</h4>
            <ul className="flex flex-col gap-3 text-[14px] text-bone/60">
              <li><a href="#properties" className="hover:text-brass-bright">Properties</a></li>
              <li><a href="#insights" className="hover:text-brass-bright">Market Insights</a></li>
              <li><a href="#testimonials" className="hover:text-brass-bright">Testimonials</a></li>
              <li><a href="#" className="hover:text-brass-bright">Journal</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-brass-bright mb-5">Communities</h4>
            <ul className="flex flex-col gap-3 text-[14px] text-bone/60">
              {communities.slice(0, 4).map((c) => (
                <li key={c.name}><a href="#communities" className="hover:text-brass-bright">{c.name}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap gap-6 items-center border-t border-line pt-6 pb-6">
          <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.06em] text-bone/50">
            <ShieldCheck size={14} className="text-brass-bright" /> Equal Housing Opportunity
          </span>
          <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.06em] text-bone/50">
            <Home size={14} className="text-brass-bright" /> REALTOR®
          </span>
        </div>

        <div className="flex flex-wrap justify-between items-center border-t border-line pt-6 gap-4">
          <span className="font-mono text-[11px] text-bone/40">
            © {new Date().getFullYear()} Dallas Albert Real Estate. All rights reserved.
          </span>
          <div className="flex gap-6 font-mono text-[11px] text-bone/40">
            <a href="#" className="hover:text-brass-bright">Privacy Policy</a>
            <a href="#" className="hover:text-brass-bright">Terms of Service</a>
            <a href="#" className="hover:text-brass-bright">Fair Housing</a>
            <a href="#" className="hover:text-brass-bright">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
