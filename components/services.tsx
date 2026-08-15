import { services } from "@/content/site";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { FlipCard } from "@/components/ui/flip-card";

export function Services() {
  return (
    <Section id="services">
      <SectionHeading
        label="What I do"
        title="Five ways I'm usually brought in"
        intro="Framed by the problem you're solving, not by the tools. Most engagements are some combination of these."
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <Reveal key={service.title} delay={index * 60}>
            <FlipCard
              index={index}
              title={service.title}
              body={service.body}
              tags={service.tags}
            />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
