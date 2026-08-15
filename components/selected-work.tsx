import Link from "next/link";
import { work } from "@/content/work";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { StackChip } from "@/components/ui/stack-chip";
import { Reveal } from "@/components/ui/reveal";

export function SelectedWork() {
  return (
    <Section id="work">
      <SectionHeading
        label="Selected work"
        title="Six things worth reading about"
        intro="Each one is a real system with a real constraint and a number attached. Roughly two minutes each."
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {work.map((item, index) => (
          <Reveal key={item.slug} delay={index * 60}>
            <Link
              href={`/work/${item.slug}`}
              className="work-card group flex h-full flex-col rounded-lg border border-line bg-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-accent/60 hover:shadow-[0_16px_32px_-16px_rgb(0_0_0_/_0.6)]"
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-mono text-2xl font-semibold text-accent">
                  {item.metric}
                </span>
                <span className="text-right font-mono text-[11px] uppercase tracking-wider text-muted">
                  {item.metricLabel}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold text-text transition-colors group-hover:text-accent">
                {item.title}
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                {item.teaser}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {item.stack.slice(0, 4).map((tech) => (
                  <StackChip key={tech}>{tech}</StackChip>
                ))}
              </div>

              <span className="mt-5 inline-flex items-center gap-1 font-mono text-xs text-accent">
                Read case study
                <span aria-hidden className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
