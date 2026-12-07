"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { profile } from "@/lib/profile";
import { Reveal, SplitReveal, ease } from "./reveal";

const FORMSPREE = "https://formspree.io/f/mvgkdpov";

type Status = "idle" | "sending" | "sent" | "error";

function Field({
  label,
  hint,
  textarea,
  ...props
}: { label: string; hint: string; textarea?: boolean } & React.InputHTMLAttributes<HTMLInputElement> &
  React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const cls =
    "w-full resize-none border-0 border-b border-ink/25 bg-transparent px-0 pb-3 pt-2 text-[18px] text-ink outline-none transition-colors duration-500 placeholder:text-ink-3 focus:border-clay";
  return (
    <label className="block">
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3">{label}</span>
      {textarea ? <textarea rows={3} placeholder={hint} className={cls} {...props} /> : <input placeholder={hint} className={cls} {...props} />}
    </label>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const links = [
    { label: "LinkedIn", href: profile.linkedin },
    { label: "GitHub", href: profile.github },
    { label: "Résumé (PDF)", href: profile.resume },
    { label: profile.phone, href: profile.phoneHref },
  ];

  return (
    <section id="contact" className="relative overflow-hidden border-t border-rule bg-paper-2">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-[40vh] -left-[20vw] h-[90vh] w-[80vw] rounded-full bg-[radial-gradient(closest-side,rgba(214,106,62,0.18),rgba(163,177,143,0.06)_60%,transparent)] blur-2xl"
      />
      <div className="container relative py-24 md:py-32">
        <Reveal y={10}>
          <p className="label flex items-center gap-3">
            <span className="text-clay">05</span>
            <span className="h-px w-8 bg-rule" />
            Contact
          </p>
        </Reveal>

        <SplitReveal text={"Got something\n*worth building?*"} className="display mt-6 text-[clamp(3.2rem,9vw,8.6rem)] leading-[0.94] text-ink" />

        <Reveal delay={0.2} className="mt-12">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-baseline gap-4 font-display text-[clamp(1.4rem,3.4vw,3rem)] text-ink"
          >
            <span className="link-undraw">{profile.email}</span>
            <span className="text-clay transition-transform duration-500 ease-out group-hover:translate-x-2">→</span>
          </a>
        </Reveal>

        <div className="mt-20 grid gap-16 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-4">
            <p className="max-w-sm text-[15px] leading-relaxed text-ink-2">
              Open to software, AI and data engineering roles, collaborations and problems worth the trouble. Based in{" "}
              {profile.location}.
            </p>
            <ul className="mt-10 space-y-3">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.href.startsWith("tel") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="group flex items-baseline justify-between border-b border-rule pb-3 text-[16px] text-ink"
                  >
                    <span className="transition-transform duration-500 ease-out group-hover:translate-x-1.5">{l.label}</span>
                    <span className="text-ink-3 transition-colors group-hover:text-clay">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-7 md:col-start-6">
            <form onSubmit={submit} className="rounded-[4px] border border-rule bg-paper/60 p-6 backdrop-blur-sm md:p-9">
              <div className="flex items-center justify-between border-b border-rule pb-4">
                <p className="font-display text-[24px] italic leading-none text-ink">Write me a note</p>
                <p className="label">Straight to my inbox</p>
              </div>
              <div className="mt-8 space-y-8">
                <div className="grid gap-8 sm:grid-cols-2">
                  <Field
                    label="Name"
                    hint="Your name"
                    name="name"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  <Field
                    label="Email"
                    hint="you@company.com"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <Field
                  label="Message"
                  hint="What are you working on?"
                  name="message"
                  textarea
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={status}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease }}
                    className="text-[14px] text-ink-2"
                  >
                    {status === "sent" && "Received. Thank you, I’ll be in touch."}
                    {status === "error" && "That didn’t go through. Email me directly instead."}
                    {(status === "idle" || status === "sending") && "Goes straight to my inbox."}
                  </motion.span>
                </AnimatePresence>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group inline-flex items-center gap-3 rounded-full bg-clay px-6 py-3 text-[15px] text-ink transition-colors duration-300 hover:bg-ink hover:text-paper disabled:opacity-50"
                >
                  {status === "sending" ? "Sending…" : "Send"}
                  <span className="transition-transform duration-500 ease-out group-hover:translate-x-1">→</span>
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
