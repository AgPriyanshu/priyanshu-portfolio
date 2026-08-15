import { Rocket, BrainCircuit, Database, Cloud, Users, type LucideIcon } from "lucide-react";
import { services } from "@/content/site";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { StackChip } from "@/components/ui/stack-chip";
import { Reveal } from "@/components/ui/reveal";

// Icon choice lives here, in presentation, rather than in content/site.ts —
// keeps the data file plain and serializable. Order matches `services`.
const SERVICE_ICONS: readonly LucideIcon[] = [
  Rocket,
  BrainCircuit,
  Database,
  Cloud,
  Users,
];

export function Services() {
  return (
    <Section id="services">
      <SectionHeading
        label="What I do"
        title="Five ways I'm usually brought in"
        intro="Framed by the problem you're solving, not by the tools. Most engagements are some combination of these."
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = SERVICE_ICONS[index];

          return (
            <Reveal key={service.title} delay={index * 60}>
              <article className="service-card flex h-full flex-col rounded-lg border border-line bg-surface p-6 transition-colors hover:border-line-hi">
                <div className="flex h-9 w-9 items-center justify-center rounded-md border border-line bg-ink text-accent">
                  <Icon size={18} strokeWidth={1.75} aria-hidden />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-text">{service.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {service.body}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {service.tags.map((tag) => (
                    <StackChip key={tag}>{tag}</StackChip>
                  ))}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
