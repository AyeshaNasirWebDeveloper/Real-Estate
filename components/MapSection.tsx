"use client";

import { MapPin } from "lucide-react";
import { properties } from "@/lib/data";

// Roughly normalized positions for a US-wide placeholder map.
// Replace this entire component with a real <Map> (react-map-gl / @vis.gl/react-google-maps)
// once a MAPBOX_TOKEN or GOOGLE_MAPS_API_KEY is available as an env var.
const pins = [
  { top: "38%", left: "58%" }, // Austin
  { top: "42%", left: "60%" }, // Dallas
  { top: "58%", left: "12%" }, // Beverly Hills
  { top: "70%", left: "80%" }, // Sea Island
  { top: "22%", left: "38%" }, // Jackson Hole
  { top: "43%", left: "60.5%" }, // Highland Park
  { top: "78%", left: "76%" }, // Miami
  { top: "40%", left: "61%" }, // Plano
];

export default function MapSection() {
  return (
    <section className="py-32 bg-bone">
      <div className="max-w-wrap mx-auto px-6 md:px-12">
        <div className="eyebrow mb-4">Where We Sell</div>
        <h2 className="font-serif text-[clamp(30px,3.8vw,50px)] mb-10 max-w-xl">
          Listings across the country&apos;s most competitive markets.
        </h2>

        <div className="relative aspect-[16/8] w-full bg-ink border border-line-dark overflow-hidden">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(rgba(239,233,222,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(239,233,222,0.06) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          {pins.map((pin, i) => (
            <div
              key={i}
              className="absolute -translate-x-1/2 -translate-y-full flex flex-col items-center"
              style={{ top: pin.top, left: pin.left }}
            >
              <MapPin size={22} className="text-brass-bright drop-shadow-[0_0_6px_rgba(212,176,120,0.6)]" fill="#b4915a" />
            </div>
          ))}
          <div className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.1em] text-bone/40">
            {properties.length} active listings shown · map placeholder
          </div>
          <div className="absolute bottom-4 right-4 font-mono text-[10px] uppercase tracking-[0.1em] text-bone/40">
            Connect Mapbox or Google Maps for live pins
          </div>
        </div>
      </div>
    </section>
  );
}
