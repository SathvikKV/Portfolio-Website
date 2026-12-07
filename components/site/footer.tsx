"use client";

import Link from "next/link";
import { profile } from "@/lib/profile";
import { BostonTime, sections } from "./header";
import { getLenis } from "./smooth-scroll";

export default function Footer() {
  return (
    <footer className="border-t border-rule bg-paper-2 text-ink">
      <div className="container">
        <div className="grid gap-10 py-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <p className="display text-[40px] leading-[0.95] text-ink">
              {profile.firstName} <span className="hl">Vadavatha</span>
            </p>
            <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-ink-2">
              {profile.role}. Data platforms, applied ML and agentic AI.
            </p>
          </div>
          <nav className="md:col-span-3" aria-label="Footer">
            <p className="label mb-4">Index</p>
            <ul className="space-y-2 text-[14px]">
              {sections.map((s) => (
                <li key={s.id}>
                  <Link href={`/#${s.id}`} className="link-draw text-ink-2 hover:text-ink">
                    {s.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/blog" className="link-draw text-ink-2 hover:text-ink">
                  Writing
                </Link>
              </li>
            </ul>
          </nav>
          <div className="md:col-span-4">
            <p className="label mb-4">Colophon</p>
            <p className="text-[14px] leading-relaxed text-ink-2">
              Set in Fraunces, Instrument Sans and IBM Plex Mono, on espresso, clay and bone. Built with Next.js and
              Framer Motion. Every number on this page comes from shipped work.
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-3 border-t border-rule py-6 text-[12px] text-ink-3 sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <BostonTime />
          <button
            onClick={() => (getLenis() ? getLenis()!.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }))}
            className="link-draw self-start text-ink-2 hover:text-ink sm:self-auto"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
