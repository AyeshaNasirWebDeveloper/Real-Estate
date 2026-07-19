"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function ScheduleTourForm({ propertyAddress }: { propertyAddress: string }) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center text-center py-6"
        >
          <CheckCircle2 size={32} className="text-brass-bright mb-3" />
          <p className="text-[13px] text-bone/70">
            Request received for {propertyAddress}. We&apos;ll confirm a time shortly.
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="flex flex-col gap-4"
        >
          <input
            required
            type="text"
            placeholder="Full name"
            className="bg-transparent border-b border-line py-2.5 text-[14px] outline-none focus:border-brass placeholder:text-bone/30"
          />
          <input
            required
            type="email"
            placeholder="Email address"
            className="bg-transparent border-b border-line py-2.5 text-[14px] outline-none focus:border-brass placeholder:text-bone/30"
          />
          <input
            type="tel"
            placeholder="Phone"
            className="bg-transparent border-b border-line py-2.5 text-[14px] outline-none focus:border-brass placeholder:text-bone/30"
          />
          <input
            type="datetime-local"
            className="bg-transparent border-b border-line py-2.5 text-[14px] outline-none focus:border-brass text-bone/80"
          />
          <button
            type="submit"
            className="mt-2 font-mono text-[12px] uppercase tracking-[0.08em] bg-brass text-ink py-3.5 hover:bg-brass-bright transition-colors"
          >
            Request Tour
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
