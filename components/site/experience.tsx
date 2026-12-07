"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { education, experiences, type Experience } from "@/lib/profile";
import { cn } from "@/lib/utils";
import { Metrics, Reveal, SectionHead, ease } from "./reveal";

const years = (period: string) => period.replace(/[A-Za-z]{3} /g, "").replace("Present", "Now");

function Row({ e, open, onToggle }: { e: Experience; open: boolean; onToggle: () => void }) {
  return (
    <li className="border-b border-rule">
      <button
        onClick={onToggle}
        aria-expanded={open}
        className={cn(
          "group grid w-full grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-2 py-6 text-left transition-colors duration-500 md:grid-cols-[110px_1.1fr_1fr_1fr_32px] md:items-center md:py-7",
          open ? "text-ink" : "text-ink hover:bg-ink/[0.03]",
        )}
      >
        <span className="order-3 font-mono text-[12px] tabular-nums text-ink-3 md:order-none">{years(e.period)}</span>
        <span className="order-1 flex items-center gap-3 md:order-none">
          {e.logo ? (
            <Image src={e.logo} alt="" width={28} height={28} className="h-7 w-7 shrink-0 rounded-sm bg-white object-contain p-0.5" />
          ) : (
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-clay font-display text-[14px] italic text-ink">
              {e.company[0]}
            </span>
          )}
          <span className="font-display text-[clamp(1.5rem,2.4vw,2.2rem)] leading-none tracking-tight">
            {e.company}
          </span>
        </span>
        <span className="order-4 col-span-2 text-[14.5px] text-ink-2 md:order-none md:col-span-1">{e.position}</span>
        <span className="order-5 col-span-2 font-mono text-[13px] text-ochre md:order-none md:col-span-1">{e.statline}</span>
        <span
          className={cn(
            "order-2 flex h-8 w-8 items-center justify-center rounded-full border font-mono text-sm transition-colors duration-500 md:order-none",
            open ? "border-clay bg-clay text-ink" : "border-rule text-ink-2 group-hover:border-ink",
          )}
          aria-hidden
        >
          <span className={cn("transition-transform duration-500", open && "rotate-45")}>+</span>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.7, ease }}
            className="overflow-hidden"
          >
            <div className="grid gap-8 pb-10 md:grid-cols-[110px_1fr_1fr] md:gap-x-6">
              <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3 md:block">
                What I did
              </span>
              <ul className="space-y-4 md:col-span-1">
                {e.responsibilities.map((r, i) => (
                  <li key={i} className="flex gap-4 text-[15px] leading-relaxed text-ink-2">
                    <span className="mt-1 font-mono text-[11px] text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                    <span>
                      <Metrics text={r} />
                    </span>
                  </li>
                ))}
              </ul>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">In short</p>
                <p className="mt-3 text-[15px] leading-relaxed text-ink">{e.summary}</p>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">Stack</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {e.stack.map((s) => (
                    <li key={s} className="rounded-full border border-rule px-2.5 py-1 font-mono text-[11px] text-ink-2">
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 font-mono text-[11px] text-ink-3">
                  {e.location} · {e.period}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function Experience() {
  const pro = experiences.filter((e) => !e.earlier);
  const dev = experiences.filter((e) => e.earlier);
  const [open, setOpen] = useState<string | null>(pro[0]?.company ?? null);

  return (
    <section id="experience" className="relative py-20 md:py-28">
      <div className="container">
        <SectionHead
          index="03"
          label="Experience"
          title={"Where I’ve\n*done the work.*"}
          aside="Each role with the result it shipped. Open one for the details."
        />

        <div className="mt-20">
          <div className="hidden grid-cols-[110px_1.1fr_1fr_1fr_32px] gap-x-6 border-b border-ink/40 pb-3 md:grid">
            {["Years", "Company", "Role", "Result", ""].map((h) => (
              <span key={h} className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3">
                {h}
              </span>
            ))}
          </div>
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-clay md:hidden">Software &amp; data</p>
          <ul>
            {pro.map((e, i) => (
              <Row
                key={e.company}
                e={e}
                open={open === e.company}
                onToggle={() => setOpen(open === e.company ? null : e.company)}
              />
            ))}
          </ul>
        </div>

        <div className="mt-20 grid gap-14 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-clay">Before software</p>
            <p className="mt-2 text-[15px] text-ink-2">Mechanical engineering internships: robots, digital twins and factory floors.</p>
            <ul className="mt-6 border-t border-rule">
              {dev.map((e) => (
                <li key={e.company} className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-b border-rule py-4 sm:grid-cols-[90px_1fr_auto]">
                  <span className="hidden font-mono text-[12px] tabular-nums text-ink-3 sm:block">{years(e.period)}</span>
                  <span>
                    <span className="font-display text-[20px] tracking-tight text-ink">
                      {e.company}
                    </span>
                    <span className="mt-0.5 block text-[13.5px] text-ink-2">{e.summary}</span>
                  </span>
                  <span className="font-mono text-[12px] text-ochre">{e.statline}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-clay">Education</p>
            <ul className="mt-6 space-y-4">
              {education.map((ed) => (
                <li key={ed.institution} className="flex gap-4 rounded-[3px] border border-rule bg-paper-2/60 p-5">
                  <Image src={ed.logo} alt="" width={44} height={44} className="h-11 w-11 shrink-0 rounded-sm bg-white object-contain p-1" />
                  <div>
                    <p className="font-display text-[20px] leading-tight tracking-tight text-ink">
                      {ed.institution}
                    </p>
                    <p className="mt-1 text-[14px] text-ink-2">
                      {ed.degree} · {ed.focus}
                    </p>
                    <p className="mt-2 font-mono text-[11px] text-ink-3">{ed.period}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-start gap-4 border-l-2 border-ochre pl-4">
              <p className="text-[14px] leading-relaxed text-ink-2">
                <span className="font-semibold text-ink">The switch, 2022.</span> Trained as a mechanical engineer, then moved to
                software and data. The habit stuck: every part has a load, a tolerance and a failure mode.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
