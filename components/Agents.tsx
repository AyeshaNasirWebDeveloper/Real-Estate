"use client";

import { motion } from "framer-motion";
import { Phone, Mail, Linkedin, Instagram, Star } from "lucide-react";
import { agents } from "@/lib/data";

function AgentCard({ agent, index }: { agent: (typeof agents)[number]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.08 }}
      className="bg-ink hover:bg-ink-2 transition-colors p-8 border border-line"
    >
      {/*
        Swap this monogram for a real <Image> headshot once agent
        photography is available — the layout already reserves the space.
      */}
      <div
        className="w-16 h-16 rounded-full border border-brass flex items-center justify-center font-serif text-xl text-brass-bright mb-6"
        aria-hidden="true"
      >
        {agent.initials}
      </div>

      <h3 className="font-serif text-lg text-bone mb-0.5">{agent.name}</h3>
      <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-bone/50 mb-4">
        {agent.role}
      </div>

      <p className="text-[13.5px] text-bone/70 leading-relaxed mb-5">{agent.bio}</p>

      <div className="flex items-center gap-4 font-mono text-[11px] text-bone/60 mb-5">
        <span>{agent.homesSold} homes sold</span>
        <span className="flex items-center gap-1 text-brass-bright">
          <Star size={11} className="fill-brass-bright" /> {agent.rating}
        </span>
        <span>{agent.years} yrs exp.</span>
      </div>

      <div className="flex items-center justify-between border-t border-line pt-5">
        <div className="flex flex-col gap-1.5 text-[12px] text-bone/70">
          <a href={`tel:${agent.phone}`} className="flex items-center gap-2 hover:text-brass-bright">
            <Phone size={12} /> {agent.phone}
          </a>
          <a href={`mailto:${agent.email}`} className="flex items-center gap-2 hover:text-brass-bright">
            <Mail size={12} /> {agent.email}
          </a>
        </div>
        <div className="flex gap-3 text-bone/50">
          <a href="#" aria-label={`${agent.name} on LinkedIn`} className="hover:text-brass-bright"><Linkedin size={15} /></a>
          <a href="#" aria-label={`${agent.name} on Instagram`} className="hover:text-brass-bright"><Instagram size={15} /></a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Agents() {
  return (
    <section id="agents" className="py-32 bg-ink">
      <div className="max-w-wrap mx-auto px-6 md:px-12">
        <div className="eyebrow mb-4">Our Advisors</div>
        <h2 className="font-serif text-[clamp(30px,3.8vw,50px)] text-bone mb-14 max-w-xl">
          Advisors behind <em className="italic text-brass-bright font-normal">every</em> transaction.
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line">
          {agents.map((a, i) => (
            <AgentCard agent={a} index={i} key={a.name} />
          ))}
        </div>
      </div>
    </section>
  );
}
