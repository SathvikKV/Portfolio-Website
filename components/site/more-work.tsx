import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { domainLabels, projects, type Project } from "@/lib/data";
import { labItems } from "@/lib/profile";
import { Plate } from "./plate";
import { Reveal, SectionHead } from "./reveal";
import { Sketch } from "./sketch";

const hasImage = (p: Project) => Boolean(p.image) && !p.image.includes("placeholder");

/** Everything that didn't make the reel: more projects, then notebooks and studies. */
export default function MoreWork() {
  const rest = projects.filter((p) => !p.reel);

  return (
    <section id="more" className="relative py-20 md:py-28">
      <div className="container">
        <SectionHead
          index="02"
          label="More work"
          title={"The B-sides."}
          aside="Platforms, class projects and the mechanical work I started with. Less polish, same habits."
        />

        <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={(i % 4) * 0.06}>
                <Link href={`/projects/${p.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-paper-3 ring-1 ring-rule">
                    {hasImage(p) ? (
                      <Image src={p.image} alt="" fill sizes="(max-width: 768px) 92vw, 24vw" className="print object-cover object-top group-hover:scale-[1.04]" />
                    ) : (
                      <Plate project={p} parallax={false} showSpec={false} className="absolute inset-0" />
                    )}
                  </div>
                  <p className="label mt-4 text-sage">{domainLabels[p.domain]}</p>
                  <h3 className="mt-2 font-display text-[21px] leading-tight text-ink">
                    <span className="link-draw">{p.title}</span>
                  </h3>
                  <p className="mt-1.5 font-mono text-[12px] text-ochre">{p.metric}</p>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-24">
          <Reveal>
            <p className="label flex items-center gap-3">
              <span className="text-clay">02b</span>
              <span className="h-px w-8 bg-rule" />
              Notebooks, dashboards and take-homes
            </p>
          </Reveal>
          <ul className="mt-8 grid gap-x-6 gap-y-8 border-t border-rule pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {labItems.map((item, i) => {
              const href = item.demo ?? item.link;
              const body = (
                <>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] ring-1 ring-rule">
                    {item.image ? (
                      <Image src={item.image} alt="" fill sizes="(max-width: 768px) 92vw, 30vw" className="print object-cover group-hover:scale-[1.04]" />
                    ) : (
                      <Sketch title={item.title} className="transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
                    )}
                    <span className="absolute left-3 top-3 rounded-full bg-paper/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-2 backdrop-blur">
                      {item.kind}
                    </span>
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-[19px] leading-snug text-ink">{item.title}</h3>
                    {href && <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-3 transition-colors group-hover:text-clay" />}
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-ink-2">{item.description}</p>
                </>
              );
              return (
                <li key={item.title}>
                  <Reveal delay={(i % 3) * 0.06}>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="group block">
                        {body}
                      </a>
                    ) : (
                      <div className="group">{body}</div>
                    )}
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
