"use client";

import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, ResponsiveContainer, Tooltip } from "recharts";
import { marketStats, priceHistory } from "@/lib/data";

export default function MarketInsights() {
  return (
    <section id="insights" className="py-32 bg-bone">
      <div className="max-w-wrap mx-auto px-6 md:px-12">
        <div className="eyebrow mb-4">Market Insights</div>
        <h2 className="font-serif text-[clamp(30px,3.8vw,50px)] mb-14 max-w-xl">
          Where the market stands <em className="italic text-ember font-normal">right now</em>.
        </h2>

        <div className="grid md:grid-cols-[1fr_1.2fr] gap-14 items-center">
          <div className="grid grid-cols-2 gap-px bg-line-dark">
            {marketStats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="bg-bone p-7"
              >
                <div className="font-serif text-[34px] text-ink">{s.value}</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-slate mt-1">
                  {s.label}
                </div>
                <div className="font-mono text-[11px] text-ember mt-2">{s.trend}</div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="h-72 bg-ink border border-line-dark p-6"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-bone/50 mb-4">
              Median Price Trend · $000s
            </div>
            <ResponsiveContainer width="100%" height="85%">
              <AreaChart data={priceHistory}>
                <defs>
                  <linearGradient id="priceFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#d4b078" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#d4b078" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="month"
                  stroke="#efe9de55"
                  tick={{ fontSize: 11, fontFamily: "var(--font-plex)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{ background: "#1c2024", border: "1px solid rgba(239,233,222,0.14)", fontSize: 12 }}
                  labelStyle={{ color: "#efe9de" }}
                />
                <Area
                  type="monotone"
                  dataKey="price"
                  stroke="#d4b078"
                  strokeWidth={2}
                  fill="url(#priceFill)"
                  animationDuration={1400}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
