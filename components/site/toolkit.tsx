import { skillGroups } from "@/lib/profile";
import { Reveal, SectionHead } from "./reveal";
import { Tech } from "./tech-icon";

export default function Toolkit() {
  return (
    <section id="toolkit" className="relative py-20 md:py-28">
      <div className="container">
        <SectionHead
          index="04"
          label="Toolkit"
          title={"What’s on\n*the bench.*"}
          aside="The tools I reach for, grouped by the kind of work. Hover one to see its colours."
        />
        <div className="mt-14 border-t border-rule">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={Math.min(i * 0.04, 0.2)} y={12}>
              <div className="grid gap-3 border-b border-rule py-6 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-4">
                  <p className="font-display text-[22px] leading-tight text-ink">{g.title}</p>
                  <p className="mt-1 text-[14px] text-ink-3">{g.blurb}</p>
                </div>
                <ul className="flex flex-wrap gap-2 md:col-span-8 md:pt-1">
                  {g.skills.map((s) => (
                    <li key={s} className="group rounded-full border border-rule px-3 py-1.5 text-[13.5px] text-ink-2 transition-colors duration-500 hover:border-ink-3 hover:text-ink">
                      <Tech name={s} iconClassName="h-3.5 w-3.5" />
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
