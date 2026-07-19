"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, BedDouble, Bath, Car, Ruler } from "lucide-react";
import PhotoPlaceholder from "./PhotoPlaceholder";
import type { Property } from "@/lib/data";

const statusColor: Record<Property["status"], string> = {
  "For Sale": "bg-brass text-ink",
  "New Listing": "bg-ember text-bone",
  Pending: "bg-slate text-bone",
  Sold: "bg-ink-3 text-bone/60",
};

export default function PropertyCard({ property, index = 0 }: { property: Property; index?: number }) {
  const [saved, setSaved] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.06 }}
      className="group bg-ink-2 border border-line overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_50px_-20px_rgba(0,0,0,0.5)]"
    >
      <div className="relative h-56 overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-110">
          <PhotoPlaceholder src={property.photo ?? undefined} hue={property.hue} label={`${property.city}, ${property.state}`} alt={property.address} />
        </div>
        <span className={`absolute top-3.5 left-3.5 font-mono text-[10px] uppercase tracking-[0.08em] px-2.5 py-1.5 ${statusColor[property.status]}`}>
          {property.status}
        </span>
        <button
          aria-label={saved ? "Remove from favorites" : "Save to favorites"}
          onClick={() => setSaved((s) => !s)}
          className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-ink/60 backdrop-blur flex items-center justify-center border border-line hover:border-brass transition-colors"
        >
          <Heart size={15} className={saved ? "fill-brass-bright text-brass-bright" : "text-bone"} />
        </button>
        <span className="absolute bottom-3.5 right-3.5 font-mono text-[10px] uppercase tracking-[0.06em] bg-ink/60 backdrop-blur px-2.5 py-1 text-bone/70">
          {property.type}
        </span>
      </div>

      <div className="p-6">
        <div className="font-serif text-2xl text-bone mb-1">
          ${property.price.toLocaleString()}
        </div>
        <div className="text-[13px] text-bone/60 mb-4">
          {property.address}, {property.city}, {property.state}
        </div>
        <div className="flex items-center gap-4 font-mono text-[11px] text-bone/60 border-t border-line pt-4">
          <span className="flex items-center gap-1.5"><BedDouble size={13} /> {property.beds} bd</span>
          <span className="flex items-center gap-1.5"><Bath size={13} /> {property.baths} ba</span>
          <span className="flex items-center gap-1.5"><Car size={13} /> {property.garage}</span>
          <span className="flex items-center gap-1.5"><Ruler size={13} /> {property.sqft.toLocaleString()} sf</span>
        </div>
        <Link
          href={`/properties/${property.slug}`}
          className="mt-5 block text-center font-mono text-[12px] uppercase tracking-[0.08em] border border-line text-bone py-3 hover:border-brass hover:text-brass-bright transition-colors"
        >
          View Details
        </Link>
      </div>
    </motion.article>
  );
}
