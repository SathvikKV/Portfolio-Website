"use client";

import Image from "next/image";
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { education, heroStats, profile } from "@/lib/profile";
import { BostonTime } from "./header";
import { Reveal, ease } from "./reveal";

function CountUp({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-5% 0px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, { duration: 1.8, delay: 0.6, ease, onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {n}
      {suffix}
    </span>
  );
}

/** A loose pen stroke drawn under a phrase, once, on load. */
function Scribble({ delay = 1.1 }: { delay?: number }) {
  return (
    <svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden className="absolute -bottom-[0.12em] left-0 h-[0.32em] w-full overflow-visible">
      <motion.path
        d="M3 15 C 40 6, 80 5, 120 11 S 200 20, 236 12 S 282 5, 297 9"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        className="text-ochre"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.1, delay, ease: [0.65, 0, 0.35, 1] }}
      />
    </svg>
  );
}

const line = (delay: number) => ({
  initial: { y: "105%" },
  animate: { y: "0%" },
  transition: { duration: 1.2, delay, ease },
});

export default function Intro() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section ref={ref} id="top" className="relative isolate overflow-hidden pt-16">
      {/* Low warm light, like late sun on a wall. */}
      <motion.div
        aria-hidden
        style={{ y: glowY }}
        className="absolute -right-[20vw] -top-[30vh] -z-10 h-[90vh] w-[80vw] rounded-full bg-[radial-gradient(closest-side,rgba(214,106,62,0.22),rgba(226,174,82,0.08)_55%,transparent)] blur-2xl"
      />

      <div className="container">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.1 }}
          className="flex items-center justify-between border-b border-rule py-4"
        >
          <span className="label text-ink-2">Portfolio, {new Date().getFullYear()}</span>
          <BostonTime className="label" />
        </motion.div>

        <div className="grid gap-12 pb-16 pt-12 md:grid-cols-12 md:gap-8 md:pb-24 md:pt-20">
          <div className="md:col-span-8">
            <Reveal delay={0.05} y={10}>
              <p className="label text-ink-2">
                {profile.name} <span className="mx-2 text-ink-3">/</span> {profile.role}
              </p>
            </Reveal>

            <h1 className="display mt-7 text-[clamp(3rem,7.6vw,7.4rem)] leading-[0.98] text-ink" aria-label="I build AI agents and the data platforms they run on.">
              <span className="block overflow-hidden pb-[0.08em]" aria-hidden>
                <motion.span className="block" {...line(0.15)}>
                  I build{" "}
                  <span className="relative inline-block">
                    <span className="hl">AI agents</span>
                    <Scribble />
                  </span>
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]" aria-hidden>
                <motion.span className="block" {...line(0.27)}>
                  and the data
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]" aria-hidden>
                <motion.span className="block" {...line(0.39)}>
                  platforms they run on.
                </motion.span>
              </span>
            </h1>

            <Reveal delay={0.6} className="mt-10 max-w-[58ch]">
              <p className="text-[17px] leading-relaxed text-ink-2 md:text-[18px]">
                Software and AI engineer in Boston. At Stratafi I build agents that do an underwriter&apos;s legwork. Before
                that: FDA-grade ML infrastructure and real-time pipelines that cut data latency from 8 hours to 5 minutes.
                Trained as a mechanical engineer, so I still think in loads, tolerances and what breaks first.
              </p>
            </Reveal>

            <Reveal delay={0.75} className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href="#reel"
                className="group inline-flex items-center gap-3 rounded-full bg-clay py-2 pl-2 pr-6 text-[15px] text-ink transition-colors duration-500 hover:bg-ink hover:text-paper"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-paper/20">
                  <svg viewBox="0 0 12 12" className="ml-0.5 h-3 w-3 fill-current" aria-hidden>
                    <path d="M2 1.2v9.6L10.4 6z" />
                  </svg>
                </span>
                Play the reel
              </a>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="link-undraw text-[15px] text-ink">
                Résumé (PDF)
              </a>
              <a href="#contact" className="link-undraw text-[15px] text-ink-2 hover:text-ink">
                Get in touch
              </a>
            </Reveal>
          </div>

          <motion.aside style={{ y: photoY }} className="md:col-span-4">
            <motion.div
              initial={{ clipPath: "inset(100% 0 0 0 round 4px)" }}
              animate={{ clipPath: "inset(0% 0 0 0 round 4px)" }}
              transition={{ duration: 1.4, delay: 0.3, ease }}
              className="relative aspect-[4/5] overflow-hidden bg-paper-2"
            >
              <motion.div initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 2, delay: 0.3, ease }} className="absolute inset-0">
                <Image
                  src={profile.photo}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  priority
                  sizes="(max-width: 768px) 92vw, 34vw"
                  className="object-cover object-[55%_30%] [filter:sepia(0.18)_saturate(0.9)_contrast(1.03)]"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-paper/70 via-transparent to-transparent" />
            </motion.div>
            <Reveal delay={0.8}>
              <ul className="mt-4 grid grid-cols-2 gap-3" aria-label="Education">
                {[...education].reverse().map((ed) => (
                  <li key={ed.institution} className="flex items-center gap-3.5 rounded-[4px] border border-rule bg-paper-2/80 p-3.5 transition-colors duration-500 hover:border-ink-3">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[3px] bg-white p-1.5 shadow-[0_6px_20px_-8px_rgba(0,0,0,0.6)]">
                      <Image src={ed.logo} alt={`${ed.institution} logo`} width={48} height={48} className="h-full w-full object-contain" />
                    </span>
                    <span className="min-w-0 leading-tight">
                      <span className="block font-display text-[19px] text-ink">{ed.short}</span>
                      <span className="mt-1 block whitespace-nowrap font-mono text-[10.5px] text-ink-2">{ed.degreeShort}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.9}>
              <dl className="mt-4 divide-y divide-rule border-y border-rule">
                {profile.now.map((n) => (
                  <div key={n.k} className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="label">{n.k}</dt>
                    <dd className="text-right text-[14px] text-ink">{n.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </motion.aside>
        </div>

        <Reveal delay={0.2} className="grid grid-cols-2 border-t border-rule md:grid-cols-4">
          {heroStats.map((s, i) => (
            <div
              key={s.label}
              className="border-rule py-8 pr-4 md:py-10 [&:nth-child(even)]:border-l [&:nth-child(even)]:pl-5 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:pl-6 [&:nth-child(n+3)]:border-t md:[&:nth-child(n+3)]:border-t-0"
            >
              <p className="display text-[clamp(2.8rem,5.4vw,5rem)] leading-none text-ink">
                <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </p>
              <p className="mt-3 max-w-[22ch] text-[14px] leading-snug text-ink-2">
                <span className="mr-2 font-mono text-[11px] text-clay">0{i + 1}</span>
                {s.label}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
