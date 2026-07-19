"use client";

import { motion } from "framer-motion";
import PhotoPlaceholder from "./PhotoPlaceholder";

type CommunityItem = {
  name: string;
  avgPrice: number;
  blurb: string;
  hue: string;
  photo?: string | null;
};

function CommunityCard({
  name,
  avgPrice,
  blurb,
  hue,
  photo,
  index,
}: CommunityItem & { index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08 }}
      className="group relative h-72 overflow-hidden border border-line-dark"
    >
      <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
        <PhotoPlaceholder src={photo ?? undefined} hue={hue} alt={name} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <h3 className="font-serif text-2xl text-bone mb-1">{name}</h3>
        <p className="text-[13px] text-bone/70 mb-3 max-w-[240px]">{blurb}</p>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] text-brass-bright">
            Avg. ${avgPrice.toLocaleString()}
          </span>
          <button className="font-mono text-[10px] uppercase tracking-[0.08em] text-bone border-b border-bone/40 group-hover:border-brass-bright group-hover:text-brass-bright transition-colors">
            Learn more
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Communities({ communities }: { communities: CommunityItem[] }) {
  return (
    <section id="communities" className="py-32 bg-ink">
      <div className="max-w-wrap mx-auto px-6 md:px-12">
        <div className="eyebrow mb-4">Communities</div>
        <h2 className="font-serif text-[clamp(30px,3.8vw,50px)] text-bone mb-14 max-w-xl">
          Neighborhoods our advisors know <em className="italic text-brass-bright font-normal">block by block</em>.
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {communities.map((c, i) => (
            <CommunityCard key={c.name} {...c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
