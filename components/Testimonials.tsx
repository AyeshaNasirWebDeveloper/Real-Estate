"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-32 bg-bone overflow-hidden">
      <div className="max-w-wrap mx-auto px-6 md:px-12 text-center mb-16">
        <div className="eyebrow justify-center mb-4">Client Testimonials</div>
        <h2 className="font-serif text-[clamp(28px,3.6vw,46px)] max-w-lg mx-auto">
          Trusted by <em className="italic text-ember font-normal">buyers and sellers</em> nationwide.
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-wrap mx-auto px-6 md:px-12">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="bg-white border border-limestone p-7 flex flex-col"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-full bg-ink text-bone font-serif flex items-center justify-center text-sm">
                {t.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div>
                <div className="text-[13px] font-medium">{t.name}</div>
                <div className="font-mono text-[10px] text-slate uppercase tracking-[0.04em]">{t.location}</div>
              </div>
            </div>
            <div className="flex text-brass mb-4">
              {Array.from({ length: t.rating }).map((_, s) => <Star key={s} size={13} className="fill-brass" />)}
            </div>
            <p className="font-serif text-[17px] leading-snug mb-5 flex-1">&ldquo;{t.quote}&rdquo;</p>
            <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-slate border-t border-limestone pt-4 flex justify-between">
              <span>{t.property}</span>
              <span>via {t.source}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
