import { patent, award } from "@/content/site";
import { Section } from "@/components/ui/section";

const RECOGNITION = [
  { tag: "Patent", ...patent },
  { tag: "Award", ...award },
];

export function PatentStrip() {
  return (
    <Section className="!py-0">
      <div className="patent-strip grid gap-4 sm:grid-cols-2">
        {RECOGNITION.map((entry) => {
          const body = (
            <>
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                  {entry.tag}
                </span>
                <span className="font-mono text-xs text-muted">{entry.date}</span>
              </div>
              <h3 className="mt-4 text-base font-semibold leading-snug text-text">
                {entry.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{entry.detail}</p>
            </>
          );

          if (!entry.url) {
            return (
              <div
                key={entry.title}
                className="rounded-lg border border-line bg-surface/60 p-6"
              >
                {body}
              </div>
            );
          }

          return (
            <a
              key={entry.title}
              href={entry.url}
              target="_blank"
              rel="noreferrer"
              className="group rounded-lg border border-line bg-surface/60 p-6 transition-colors hover:border-accent/60"
            >
              {body}
              <span className="mt-4 inline-block font-mono text-xs text-accent">
                View patent →
              </span>
            </a>
          );
        })}
      </div>
    </Section>
  );
}
