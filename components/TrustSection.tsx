import { Star, ShieldCheck, Award, Home } from "lucide-react";

const badges = [
  { icon: ShieldCheck, label: "Equal Housing Opportunity" },
  { icon: Home, label: "REALTOR®" },
  { icon: Award, label: "MLS Certified" },
];

const press = ["Wall Street Journal", "Architectural Digest", "Robb Report", "Dallas Morning News"];

export default function TrustSection() {
  return (
    <section className="py-24 bg-bone border-y border-line-dark">
      <div className="max-w-wrap mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-3 gap-10 mb-16">
          <div className="flex items-center gap-4">
            <div className="font-serif text-4xl">4.9</div>
            <div>
              <div className="flex text-brass mb-1">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={13} className="fill-brass" />)}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-slate">
                312 Google Reviews
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="font-serif text-4xl">4.8</div>
            <div>
              <div className="flex text-brass mb-1">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={13} className={i < 4 ? "fill-brass" : "fill-none"} />)}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-slate">
                189 Zillow Reviews
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="font-serif text-4xl">98%</div>
            <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-slate max-w-[160px]">
              Client satisfaction across 500+ closings
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-10 mb-16">
          {badges.map((b) => (
            <div key={b.label} className="flex items-center gap-3 text-slate">
              <b.icon size={20} className="text-ember" />
              <span className="font-mono text-[11px] uppercase tracking-[0.06em]">{b.label}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-line-dark pt-10">
          <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-slate mb-6">
            Featured In
          </div>
          <div className="flex flex-wrap gap-x-12 gap-y-4">
            {press.map((p) => (
              <span key={p} className="font-serif text-lg text-slate/70">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
