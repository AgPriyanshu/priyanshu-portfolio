import { experience, education } from "@/content/site";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        label="Experience"
        title="Founding engineer → engineering lead"
        intro="Four years at one company, from the first commits through enterprise scale — which means I've had to live with my own architecture decisions."
      />

      <ol className="mt-12 border-l border-line">
        {experience.map((role, index) => (
          <li key={`${role.company}-${role.period}`} className="relative pl-8 pb-12 last:pb-0">
            <span
              aria-hidden
              className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border border-accent bg-ink"
            />
            <Reveal delay={index * 50}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-base font-semibold text-text">
                  {role.role}
                  <span className="text-muted"> · {role.company}</span>
                </h3>
                <span className="font-mono text-xs text-muted">{role.period}</span>
              </div>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                {role.summary}
              </p>

              <ul className="mt-4 space-y-2">
                {role.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-line-hi" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>

      <p className="mt-10 border-t border-line pt-6 font-mono text-xs text-muted">
        {education.degree} · {education.school} · {education.period}
      </p>
    </Section>
  );
}
