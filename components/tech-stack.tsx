import { techStack } from "@/content/site";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export function TechStack() {
  return (
    <Section id="stack">
      <SectionHeading label="Stack" title="What I work in" />

      <dl className="tech-stack mt-10 divide-y divide-line border-y border-line">
        {techStack.map((group) => (
          <div
            key={group.group}
            className="grid gap-2 py-4 sm:grid-cols-[200px_1fr] sm:gap-6"
          >
            <dt className="font-mono text-xs uppercase tracking-wider text-muted">
              {group.group}
            </dt>
            <dd className="flex flex-wrap gap-x-2 gap-y-1.5 text-sm text-text">
              {group.items.map((item, index) => (
                <span key={item}>
                  {item}
                  {index < group.items.length - 1 ? (
                    <span className="ml-2 text-line-hi">/</span>
                  ) : null}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
