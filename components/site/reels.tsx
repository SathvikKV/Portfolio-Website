"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, BookOpen, Check, ChevronLeft, ChevronRight, Github, LayoutGrid, Link2, Rows3 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { domainLabels, projects, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Plate } from "./plate";
import { Reveal, SectionHead, ease } from "./reveal";
import { getLenis } from "./smooth-scroll";

export const reelProjects = projects.filter((p) => p.reel).sort((a, b) => a.reel! - b.reel!);
const hasImage = (p: Project) => Boolean(p.image) && !p.image.includes("placeholder");
const SLIDE_MS = 4200;

const tag = (t: string) => "#" + t.toLowerCase().replace(/[^a-z0-9]+/g, "");

/**
 * What plays inside a reel: a clip if there is one, the screenshots as a
 * stories-style slideshow if there are several, or one image slowly panning.
 */
function ReelMedia({ p, active, priority }: { p: Project; active: boolean; priority?: boolean }) {
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const slides = p.gallery && p.gallery.length > 1 ? p.gallery : null;
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (active) v.play().catch(() => {});
    else v.pause();
  }, [active]);

  useEffect(() => {
    if (!slides || !active || paused || reduce) return;
    const id = setTimeout(() => setSlide((s) => (s + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(id);
  }, [slides, active, paused, reduce, slide]);

  useEffect(() => {
    if (!active) setSlide(0);
  }, [active]);

  if (p.video) {
    return (
      <video
        ref={videoRef}
        src={p.video}
        poster={hasImage(p) ? p.image : undefined}
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full object-cover"
      />
    );
  }

  if (slides) {
    return (
      <div className="absolute inset-0" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
        <AnimatePresence initial={false}>
          <motion.div
            key={slide}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            <Image src={slides[slide]} alt="" fill sizes="(max-width: 1024px) 94vw, 58vw" className="object-cover object-top" />
          </motion.div>
        </AnimatePresence>
        {/* Stories progress: one segment per screenshot. */}
        <div className="absolute inset-x-3 top-3 z-10 flex gap-1.5">
          {slides.map((_, i) => (
            <span key={i} className="h-[3px] flex-1 overflow-hidden rounded-full bg-ink/25">
              <span
                key={i === slide ? `${slide}-${active}-${paused}` : i}
                className="block h-full origin-left rounded-full bg-ink"
                style={
                  i !== slide
                    ? { transform: `scaleX(${i < slide ? 1 : 0})` }
                    : reduce
                      ? { transform: "scaleX(1)" }
                      : {
                          transform: "scaleX(0)",
                          animation: `story-fill ${SLIDE_MS}ms linear forwards`,
                          animationPlayState: active && !paused ? "running" : "paused",
                        }
                }
              />
            </span>
          ))}
        </div>
        {/* Click zones on each side, each with a visible arrow so it reads as a control. */}
        {(
          [
            { dir: -1, label: "Previous screenshot", side: "left-0 justify-start pl-3 md:pl-4", icon: ChevronLeft },
            { dir: 1, label: "Next screenshot", side: "right-0 justify-end pr-3 md:pr-4", icon: ChevronRight },
          ] as const
        ).map(({ dir, label, side, icon: Icon }) => (
          <button
            key={dir}
            aria-label={label}
            onClick={() => setSlide((s) => (s + dir + slides.length) % slides.length)}
            className={cn("group/nav absolute inset-y-0 z-10 flex w-1/3 items-center", side)}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-paper/70 text-ink shadow-[0_8px_24px_-8px_rgba(0,0,0,0.7)] ring-1 ring-ink/15 backdrop-blur transition-all duration-300 group-hover/nav:scale-110 group-hover/nav:bg-clay group-hover/nav:ring-clay md:h-11 md:w-11">
              <Icon className="h-5 w-5" />
            </span>
          </button>
        ))}
        <span className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-paper/75 px-3 py-1 font-mono text-[11px] tabular-nums text-ink backdrop-blur">
          {slide + 1} / {slides.length}
        </span>
      </div>
    );
  }

  if (hasImage(p)) {
    return (
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src={p.image}
          alt=""
          fill
          priority={priority}
          sizes="(max-width: 1024px) 94vw, 58vw"
          className={cn("object-cover object-top", !reduce && "animate-pan")}
          style={{ animationPlayState: active ? "running" : "paused" }}
        />
      </div>
    );
  }

  return <Plate project={p} parallax={false} className="absolute inset-0" />;
}

function Action({ href, label, children, external }: { href: string; label: string; children: React.ReactNode; external?: boolean }) {
  const cls = "group flex flex-col items-center gap-1.5 text-[11px] text-ink-2 transition-colors hover:text-ink";
  const inner = (
    <>
      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-rule bg-paper/50 backdrop-blur transition-all duration-500 group-hover:border-clay group-hover:bg-clay group-hover:text-ink">
        {children}
      </span>
      {label}
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

function ShareAction({ slug }: { slug: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard?.writeText(`${window.location.origin}/#reel-${slug}`).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        });
      }}
      className="group flex flex-col items-center gap-1.5 text-[11px] text-ink-2 transition-colors hover:text-ink"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-rule bg-paper/50 backdrop-blur transition-all duration-500 group-hover:border-clay group-hover:bg-clay group-hover:text-ink">
        {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
      </span>
      {copied ? "Copied" : "Share"}
    </button>
  );
}

function Reel({
  p,
  i,
  total,
  t,
  active,
  onJump,
}: {
  p: Project;
  i: number;
  total: number;
  t: MotionValue<number>;
  active: boolean;
  onJump: (i: number) => void;
}) {
  // How far the next reel has slid over this one, 0 to 1.
  const covered = useTransform(t, (v) => Math.min(1, Math.max(0, v - i)));
  const scale = useTransform(covered, [0, 1], [1, 0.92]);
  const dim = useTransform(covered, [0, 1], [0, 0.7]);

  return (
    <motion.article
      style={{ scale }}
      className="sticky top-0 h-[100svh] origin-top overflow-hidden rounded-t-[14px] border-t border-rule bg-paper will-change-transform [contain:layout_paint]"
      aria-label={`${p.title}, project ${i + 1} of ${total}`}
    >
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(80%_60%_at_25%_45%,rgba(214,106,62,0.10),transparent_70%)]" />

      <div className="container relative flex h-full flex-col pb-6 pt-20 lg:pt-24">
        <div className="flex items-center justify-between">
          <p className="label">
            <span className="text-clay">{String(i + 1).padStart(2, "0")}</span>
            <span className="mx-2">/</span>
            {String(total).padStart(2, "0")}
            <span className="mx-3 text-ink-3">·</span>
            <span className="text-sage">{domainLabels[p.domain]}</span>
          </p>
          <p className="label hidden sm:block">{active ? (p.video ? "Playing" : p.gallery && p.gallery.length > 1 ? "Use the arrows to flip through" : "Now showing") : " "}</p>
        </div>

        <div className="mt-5 grid min-h-0 flex-1 gap-6 lg:mt-8 lg:grid-cols-[1.75fr_1fr] lg:items-center lg:gap-12">
          <div className="relative min-h-0">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-paper-3 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)] ring-1 ring-rule">
              <ReelMedia p={p} active={active} priority={i === 0} />
            </div>
          </div>

          <div className="flex min-h-0 gap-6 lg:gap-8">
            <div className="min-w-0 flex-1">
              <h3 className="display text-[clamp(2.2rem,4.2vw,4rem)] leading-[0.95] text-ink">{p.title}</h3>
              {p.metric && <p className="mt-3 font-mono text-[13px] text-ochre">{p.metric}</p>}
              <p className="mt-5 line-clamp-4 max-w-[52ch] text-[15.5px] leading-relaxed text-ink-2 lg:line-clamp-5">{p.description}</p>
              <p className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[12px] text-ink-3">
                {p.tags.slice(0, 5).map((t) => (
                  <span key={t}>{tag(t)}</span>
                ))}
              </p>
              <Link
                href={`/projects/${p.slug}`}
                className="group mt-7 inline-flex items-center gap-2 text-[15px] text-ink"
              >
                <span className="link-undraw">Read the breakdown</span>
                <ArrowUpRight className="h-4 w-4 text-clay transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* The reels action column. */}
            <div className="flex shrink-0 flex-col items-center gap-4 sm:gap-5">
              <Action href={`/projects/${p.slug}`} label="Details">
                <BookOpen className="h-4 w-4" />
              </Action>
              {p.githubUrl && (
                <Action href={p.githubUrl} label="Code" external>
                  <Github className="h-4 w-4" />
                </Action>
              )}
              {p.demoUrl && (
                <Action href={p.demoUrl} label="Live" external>
                  <ArrowUpRight className="h-4 w-4" />
                </Action>
              )}
              <ShareAction slug={p.slug} />
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-6">
          <div className="flex flex-1 gap-1.5" role="tablist" aria-label="Reel position">
            {Array.from({ length: total }).map((_, j) => (
              <button
                key={j}
                role="tab"
                aria-selected={j === i}
                aria-label={`Go to project ${j + 1}`}
                onClick={() => onJump(j)}
                className="group flex h-6 flex-1 items-center"
              >
                <span className={cn("h-[2px] w-full rounded-full transition-colors duration-500", j === i ? "bg-clay" : j < i ? "bg-ink/40" : "bg-ink/15 group-hover:bg-ink/40")} />
              </button>
            ))}
          </div>
          <p className="label hidden shrink-0 md:block">
            {i < total - 1 ? "Scroll or press J for next" : "That's the reel"}
          </p>
        </div>
      </div>
      <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-paper" />
    </motion.article>
  );
}

function GridCard({ p, n }: { p: Project; n: number }) {
  return (
    <Link href={`/projects/${p.slug}`} className="group block">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] bg-paper-3 ring-1 ring-rule">
        {hasImage(p) ? (
          <Image src={p.image} alt="" fill sizes="(max-width: 768px) 92vw, 30vw" className="print object-cover object-top group-hover:scale-[1.03]" />
        ) : (
          <Plate project={p} parallax={false} showSpec={false} className="absolute inset-0" />
        )}
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-[24px] leading-tight text-ink">
          <span className="mr-2 font-mono text-[11px] text-clay">{String(n).padStart(2, "0")}</span>
          <span className="link-draw">{p.title}</span>
        </h3>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-3 transition-colors group-hover:text-clay" />
      </div>
      <p className="mt-1 font-mono text-[12px] text-ochre">{p.metric}</p>
    </Link>
  );
}

export default function Reels() {
  const [view, setView] = useState<"reel" | "grid">("reel");
  const wrap = useRef<HTMLDivElement>(null);
  const anchors = useRef<(HTMLDivElement | null)[]>([]);
  const total = reelProjects.length;
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const t = useTransform(scrollYProgress, (v) => v * (total - 1));
  useMotionValueEvent(t, "change", (v) => {
    const next = Math.min(total - 1, Math.max(0, Math.round(v)));
    setActive((cur) => (cur === next ? cur : next));
  });

  const jump = useCallback((i: number) => {
    const el = anchors.current[Math.min(total - 1, Math.max(0, i))];
    if (!el) return;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(el, { duration: 1.1 });
    else el.scrollIntoView({ behavior: "smooth" });
  }, [total]);

  // Once scrolling has fully stopped near a reel, ease the last few pixels into place.
  // It never runs mid-gesture, so it can't fight the wheel. Touch screens use CSS snap instead.
  useEffect(() => {
    if (view !== "reel") return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let off = () => {};
    const settle = () => {
      const lenis = getLenis();
      const r = wrap.current?.getBoundingClientRect();
      if (!lenis || !r || lenis.isScrolling || r.top > 0 || r.bottom < window.innerHeight) return;
      const vh = window.innerHeight;
      let best: HTMLElement | null = null;
      let dist = Infinity;
      for (const el of anchors.current) {
        if (!el) continue;
        const d = el.getBoundingClientRect().top;
        if (Math.abs(d) < Math.abs(dist)) [best, dist] = [el, d];
      }
      if (best && Math.abs(dist) > 2 && Math.abs(dist) < vh * 0.22) {
        lenis.scrollTo(best, { duration: 0.6, easing: (x: number) => 1 - Math.pow(1 - x, 3) });
      }
    };
    const attach = () => {
      off();
      const lenis = getLenis();
      if (!lenis) return;
      off = lenis.on("scroll", () => {
        clearTimeout(timer);
        timer = setTimeout(settle, 280);
      });
    };
    attach();
    window.addEventListener("lenis:ready", attach);
    return () => {
      clearTimeout(timer);
      off();
      window.removeEventListener("lenis:ready", attach);
    };
  }, [view]);

  // J / K and the arrow keys step through the reel while it fills the screen.
  useEffect(() => {
    if (view !== "reel") return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("input, textarea, select, [contenteditable]")) return;
      const r = wrap.current?.getBoundingClientRect();
      if (!r || r.top > 4 || r.bottom < window.innerHeight - 4) return;
      const next = e.key === "j" || e.key === "ArrowDown" || e.key === "PageDown";
      const prev = e.key === "k" || e.key === "ArrowUp" || e.key === "PageUp";
      if (!next && !prev) return;
      if ((next && active === total - 1) || (prev && active === 0)) return;
      e.preventDefault();
      jump(active + (next ? 1 : -1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [view, active, total, jump]);

  return (
    <section id="reel" className="relative">
      <div className="container pb-14 pt-24 md:pt-32">
        <SectionHead
          index="01"
          label="The reel"
          title={"Ten projects,\n*one scroll.*"}
          aside={
            <>
              Each screen is one project. Scroll through, or press <kbd className="rounded border border-rule px-1.5 font-mono text-[12px] text-ink">J</kbd> and{" "}
              <kbd className="rounded border border-rule px-1.5 font-mono text-[12px] text-ink">K</kbd>. Prefer to skim? Switch to the grid.
            </>
          }
        />
        <Reveal delay={0.1} className="mt-10 flex items-center gap-2">
          {(
            [
              { v: "reel", label: "Reel", Icon: Rows3 },
              { v: "grid", label: "Grid", Icon: LayoutGrid },
            ] as const
          ).map(({ v, label, Icon }) => (
            <button
              key={v}
              onClick={() => setView(v)}
              aria-pressed={view === v}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13.5px] transition-colors duration-300",
                view === v ? "border-ink bg-ink text-paper" : "border-rule text-ink-2 hover:border-ink-3 hover:text-ink",
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </Reveal>
      </div>

      {view === "reel" ? (
        <div ref={wrap} className="relative">
          {reelProjects.map((p, i) => (
            <div
              key={p.slug}
              id={`reel-${p.slug}`}
              ref={(el) => {
                anchors.current[i] = el;
              }}
              aria-hidden
              className="reel-anchor pointer-events-none absolute left-0 h-px w-px"
              style={{ top: `${i * 100}svh` }}
            />
          ))}
          {reelProjects.map((p, i) => (
            <Reel key={p.slug} p={p} i={i} total={total} t={t} active={active === i} onJump={jump} />
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="container grid gap-x-6 gap-y-12 pb-10 sm:grid-cols-2 lg:grid-cols-3"
        >
          {reelProjects.map((p, i) => (
            <GridCard key={p.slug} p={p} n={i + 1} />
          ))}
        </motion.div>
      )}
    </section>
  );
}
