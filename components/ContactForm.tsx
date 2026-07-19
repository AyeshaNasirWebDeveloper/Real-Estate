"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Instagram, Linkedin, Facebook, CheckCircle2 } from "lucide-react";

type Errors = Partial<Record<"fname" | "femail" | "fphone", string>>;

export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function validate(form: HTMLFormElement): Errors {
    const data = new FormData(form);
    const next: Errors = {};
    const name = String(data.get("fname") || "").trim();
    const email = String(data.get("femail") || "").trim();
    const phone = String(data.get("fphone") || "").trim();

    if (name.length < 2) next.fname = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.femail = "Enter a valid email address.";
    if (phone && !/^[\d\s()+-]{7,}$/.test(phone)) next.fphone = "Enter a valid phone number.";
    return next;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validate(e.currentTarget);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);
    // Wire this up to your backend / CRM (HubSpot, Follow Up Boss, a Route Handler, etc).
    window.setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      e.currentTarget.reset();
    }, 900);
  }

  return (
    <section id="contact" className="py-32 bg-ink text-bone">
      <div className="max-w-wrap mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16">
        <div>
          <div className="eyebrow mb-4">Get In Touch</div>
          <h2 className="font-serif text-[clamp(32px,4.2vw,56px)] mb-6">
            Let&apos;s talk about <em className="italic text-brass-bright font-normal">your</em> next move.
          </h2>
          <p className="text-bone/60 max-w-md mb-10">
            Whether you&apos;re buying, selling, or exploring an investment, a member of our team
            will follow up within one business day.
          </p>

          <div className="flex flex-col gap-5 mb-10">
            <Detail icon={Phone} label="Phone"><a href="tel:+12145550148" className="hover:text-brass-bright">(214) 555-0148</a></Detail>
            <Detail icon={Mail} label="Email"><a href="mailto:hello@dallasalbert.com" className="hover:text-brass-bright">hello@dallasalbert.com</a></Detail>
            <Detail icon={MapPin} label="Headquarters">2100 Ross Avenue, Suite 900 · Dallas, TX 75201</Detail>
            <Detail icon={Clock} label="Office Hours">Mon–Fri 8:00a–7:00p · Sat 10:00a–4:00p</Detail>
          </div>

          <div className="flex gap-4 text-bone/50">
            <a href="#" aria-label="Instagram" className="hover:text-brass-bright"><Instagram size={18} /></a>
            <a href="#" aria-label="LinkedIn" className="hover:text-brass-bright"><Linkedin size={18} /></a>
            <a href="#" aria-label="Facebook" className="hover:text-brass-bright"><Facebook size={18} /></a>
          </div>
        </div>

        <div>
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="h-full min-h-[420px] flex flex-col items-center justify-center text-center border border-line p-10"
              >
                <CheckCircle2 size={40} className="text-brass-bright mb-5" />
                <h3 className="font-serif text-2xl mb-2">Thank you.</h3>
                <p className="text-bone/60 max-w-xs mb-6">
                  An advisor will reach out within one business day to schedule your consultation.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="font-mono text-[12px] uppercase tracking-[0.08em] border border-line px-6 py-3 hover:border-brass hover:text-brass-bright transition-colors"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                noValidate
                onSubmit={handleSubmit}
                className="flex flex-col gap-6"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field name="fname" label="Full name" placeholder="Jordan Ellis" error={errors.fname} />
                  <Field name="femail" label="Email" type="email" placeholder="jordan@email.com" error={errors.femail} />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field name="fphone" label="Phone" type="tel" placeholder="(555) 555-5555" error={errors.fphone} />
                  <div className="flex flex-col gap-2">
                    <label htmlFor="finterest" className="font-mono text-[10px] uppercase tracking-[0.1em] text-bone/50">
                      I&apos;m interested in
                    </label>
                    <select id="finterest" name="finterest" className="bg-transparent border-b border-line py-2.5 text-[15px] outline-none focus:border-brass">
                      <option className="text-ink">Buying a home</option>
                      <option className="text-ink">Selling a home</option>
                      <option className="text-ink">Investment property</option>
                      <option className="text-ink">New development</option>
                    </select>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="fmsg" className="font-mono text-[10px] uppercase tracking-[0.1em] text-bone/50">
                    Message
                  </label>
                  <textarea
                    id="fmsg"
                    name="fmsg"
                    rows={3}
                    placeholder="Tell us about your timeline and goals..."
                    className="bg-transparent border-b border-line py-2.5 text-[15px] outline-none focus:border-brass resize-none placeholder:text-bone/30"
                  />
                </div>
                <div className="flex items-center justify-between mt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="font-mono text-[13px] uppercase tracking-[0.06em] bg-brass text-ink px-7 py-4 hover:bg-brass-bright transition-colors disabled:opacity-60"
                  >
                    {loading ? "Sending…" : "Schedule a Consultation"}
                  </button>
                  <span className="font-mono text-[12px] text-bone/50">Response within 1 business day</span>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Detail({ icon: Icon, label, children }: { icon: typeof Phone; label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line pt-4 flex gap-3">
      <Icon size={16} className="text-brass-bright mt-0.5 shrink-0" />
      <div>
        <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-brass-bright mb-1">{label}</span>
        <span className="text-[15px] text-bone">{children}</span>
      </div>
    </div>
  );
}

function Field({
  name,
  label,
  type = "text",
  placeholder,
  error,
}: {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="font-mono text-[10px] uppercase tracking-[0.1em] text-bone/50">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`bg-transparent border-b py-2.5 text-[15px] outline-none placeholder:text-bone/30 ${
          error ? "border-ember focus:border-ember" : "border-line focus:border-brass"
        }`}
      />
      {error && (
        <span id={`${name}-error`} className="font-mono text-[11px] text-ember">
          {error}
        </span>
      )}
    </div>
  );
}
