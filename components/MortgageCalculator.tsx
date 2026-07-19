"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

export default function MortgageCalculator() {
  const [price, setPrice] = useState(850000);
  const [downPct, setDownPct] = useState(20);
  const [rate, setRate] = useState(6.5);
  const [term, setTerm] = useState(30);

  const { monthly, loanAmount, downAmount, totalInterest } = useMemo(() => {
    const down = price * (downPct / 100);
    const principal = Math.max(price - down, 0);
    const monthlyRate = rate / 100 / 12;
    const numPayments = term * 12;
    const payment =
      monthlyRate === 0
        ? principal / numPayments
        : (principal * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
          (Math.pow(1 + monthlyRate, numPayments) - 1);
    return {
      monthly: payment,
      loanAmount: principal,
      downAmount: down,
      totalInterest: payment * numPayments - principal,
    };
  }, [price, downPct, rate, term]);

  const fmt = (n: number) =>
    n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

  return (
    <section className="py-32 bg-ink text-bone">
      <div className="max-w-wrap mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16 items-start">
        <div>
          <div className="eyebrow mb-4">Mortgage Calculator</div>
          <h2 className="font-serif text-[clamp(30px,3.8vw,50px)] mb-6 max-w-md">
            Estimate your <em className="italic text-brass-bright font-normal">monthly payment</em>.
          </h2>
          <p className="text-bone/60 max-w-md mb-10">
            This estimate covers principal and interest only — your advisor can help you factor in
            property tax, insurance, and HOA dues for an exact number.
          </p>

          <div className="flex flex-col gap-8">
            <SliderField label="Home Price" value={price} min={100000} max={15000000} step={10000} onChange={setPrice} format={fmt} />
            <SliderField label="Down Payment" value={downPct} min={0} max={90} step={1} onChange={setDownPct} format={(n) => `${n}%  ·  ${fmt(price * (n / 100))}`} />
            <SliderField label="Interest Rate" value={rate} min={2} max={10} step={0.1} onChange={setRate} format={(n) => `${n.toFixed(1)}%`} />
            <div>
              <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-bone/50 mb-3">
                <span>Loan Term</span>
              </div>
              <div className="flex gap-2">
                {[15, 20, 30].map((y) => (
                  <button
                    key={y}
                    onClick={() => setTerm(y)}
                    className={`flex-1 py-3 font-mono text-[12px] border transition-colors ${
                      term === y ? "border-brass text-brass-bright bg-brass/10" : "border-line text-bone/60"
                    }`}
                  >
                    {y} yrs
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-ink-2 border border-line p-10"
        >
          <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-bone/50 mb-2">
            Estimated Monthly Payment
          </div>
          <div className="font-serif text-[52px] text-brass-bright leading-none mb-8">
            {fmt(monthly)}
            <span className="text-base text-bone/50 font-sans"> /mo</span>
          </div>
          <div className="grid grid-cols-2 gap-6 font-mono text-[12px]">
            <div className="border-t border-line pt-4">
              <div className="text-bone/50 uppercase tracking-[0.06em] text-[10px] mb-1">Loan Amount</div>
              <div className="text-bone">{fmt(loanAmount)}</div>
            </div>
            <div className="border-t border-line pt-4">
              <div className="text-bone/50 uppercase tracking-[0.06em] text-[10px] mb-1">Down Payment</div>
              <div className="text-bone">{fmt(downAmount)}</div>
            </div>
            <div className="border-t border-line pt-4">
              <div className="text-bone/50 uppercase tracking-[0.06em] text-[10px] mb-1">Loan Term</div>
              <div className="text-bone">{term} years</div>
            </div>
            <div className="border-t border-line pt-4">
              <div className="text-bone/50 uppercase tracking-[0.06em] text-[10px] mb-1">Total Interest</div>
              <div className="text-bone">{fmt(totalInterest)}</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SliderField({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format: (v: number) => string;
}) {
  return (
    <div>
      <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-bone/50 mb-3">
        <span>{label}</span>
        <span className="text-brass-bright normal-case tracking-normal text-[12px]">{format(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[#b4915a]"
        aria-label={label}
      />
    </div>
  );
}
