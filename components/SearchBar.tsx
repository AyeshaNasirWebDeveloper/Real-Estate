"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useSearchFilters, type PriceRange } from "@/lib/SearchContext";

const tabs = ["Buy", "Rent", "Sell"] as const;

export default function SearchBar() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Buy");
  const { setFilters } = useSearchFilters();
  const [city, setCity] = useState("");
  const [priceRange, setPriceRange] = useState<PriceRange>("any");
  const [beds, setBeds] = useState(0);
  const [baths, setBaths] = useState(0);
  const [propType, setPropType] = useState("any");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFilters({ tab, city, priceRange, beds, baths, propType });
    document.getElementById("properties")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    // Sits directly below the hero in normal document flow (no negative
    // transform), so it can never collide with the hero's own CTA row or
    // scroll cue at shorter viewport heights — that overlap was the bug.
    <section id="search" className="relative bg-bone pt-10 md:pt-0">
      <div className="max-w-wrap mx-auto px-6 md:px-12 md:-translate-y-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="bg-ink text-bone border border-line shadow-[0_30px_60px_-20px_rgba(20,23,26,0.35)]"
        >
          <div className="flex border-b border-line">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 md:flex-none md:px-10 py-4 font-mono text-[12px] uppercase tracking-[0.1em] transition-colors ${
                  tab === t
                    ? "text-brass-bright border-b-2 border-brass -mb-px"
                    : "text-bone/50 hover:text-bone"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-2 md:grid-cols-7 gap-px bg-line">
            <Field label="City">
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Dallas, TX"
                className="bg-ink w-full text-sm text-bone placeholder:text-bone/30 outline-none px-4 py-4"
              />
            </Field>
            <Field label="Zip Code">
              <input
                type="text"
                placeholder="75201"
                className="bg-ink w-full text-sm text-bone placeholder:text-bone/30 outline-none px-4 py-4"
              />
            </Field>
            <Field label="Price Range">
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value as PriceRange)}
                className="bg-ink w-full text-sm text-bone outline-none px-4 py-4"
              >
                <option value="any">Any price</option>
                <option value="500k-1m">$500k – $1M</option>
                <option value="1m-3m">$1M – $3M</option>
                <option value="3m-6m">$3M – $6M</option>
                <option value="6m-plus">$6M+</option>
              </select>
            </Field>
            <Field label="Bedrooms">
              <select
                value={beds}
                onChange={(e) => setBeds(Number(e.target.value))}
                className="bg-ink w-full text-sm text-bone outline-none px-4 py-4"
              >
                <option value={0}>Any</option>
                <option value={2}>2+</option>
                <option value={3}>3+</option>
                <option value={4}>4+</option>
                <option value={5}>5+</option>
              </select>
            </Field>
            <Field label="Bathrooms">
              <select
                value={baths}
                onChange={(e) => setBaths(Number(e.target.value))}
                className="bg-ink w-full text-sm text-bone outline-none px-4 py-4"
              >
                <option value={0}>Any</option>
                <option value={2}>2+</option>
                <option value={3}>3+</option>
                <option value={4}>4+</option>
              </select>
            </Field>
            <Field label="Property Type">
              <select
                value={propType}
                onChange={(e) => setPropType(e.target.value)}
                className="bg-ink w-full text-sm text-bone outline-none px-4 py-4"
              >
                <option value="any">Any type</option>
                <option value="Single Family">Single Family</option>
                <option value="Condo">Condo</option>
                <option value="Penthouse">Penthouse</option>
                <option value="Estate">Estate</option>
                <option value="New Construction">New Construction</option>
              </select>
            </Field>
            <button
              type="submit"
              className="bg-brass hover:bg-brass-bright text-ink flex items-center justify-center gap-2 py-4 font-mono text-[12px] uppercase tracking-[0.08em] transition-colors"
            >
              <Search size={15} />
              Search
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="bg-ink px-1">
      <span className="block font-mono text-[9px] uppercase tracking-[0.1em] text-bone/40 px-3 pt-3">
        {label}
      </span>
      {children}
    </div>
  );
}
