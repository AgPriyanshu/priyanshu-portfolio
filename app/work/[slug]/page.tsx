import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { work, getWork } from "@/content/work";
import { profile, links } from "@/content/site";
import { StackChip } from "@/components/ui/stack-chip";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return work.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getWork(slug);

  if (!item) return {};

  return {
    title: item.title,
    description: item.teaser,
    openGraph: { title: item.title, description: item.teaser },
  };
}

export default async function WorkPage({ params }: PageProps) {
  const { slug } = await params;
  const item = getWork(slug);

  if (!item) notFound();

  const others = work.filter((entry) => entry.slug !== item.slug).slice(0, 2);

  return (
    <article className="work-page mx-auto w-full max-w-[760px] px-6 py-16 sm:py-24">
      <Link
        href="/#work"
        className="font-mono text-xs text-muted transition-colors hover:text-accent"
      >
        ← All work
      </Link>

      <header className="mt-8 border-b border-line pb-10">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-4xl font-semibold text-accent">
            {item.metric}
          </span>
          <span className="font-mono text-xs uppercase tracking-wider text-muted">
            {item.metricLabel}
          </span>
        </div>

        <h1 className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-text sm:text-4xl">
          {item.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{item.teaser}</p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {item.stack.map((tech) => (
            <StackChip key={tech}>{tech}</StackChip>
          ))}
        </div>
      </header>

      <div className="mt-10 space-y-10">
        {item.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {section.heading}
            </h2>

            {section.body ? (
              <p className="mt-4 text-base leading-[1.75] text-text/90">{section.body}</p>
            ) : null}

            {section.bullets ? (
              <ul className="mt-4 space-y-3">
                {section.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex gap-3 text-base leading-[1.7] text-text/90"
                  >
                    <span aria-hidden className="mt-3 h-px w-3 shrink-0 bg-accent/60" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>

      <aside className="mt-16 rounded-xl border border-line bg-surface p-8">
        <h2 className="text-xl font-semibold text-text">
          Working on something like this?
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {profile.availability}. Send me the problem and I&apos;ll tell you honestly
          whether I&apos;m the right fit.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={links.call || `mailto:${profile.email}`}
            className="rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
          >
            Book a call
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="rounded-md border border-line-hi px-5 py-2.5 text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent"
          >
            Email me
          </a>
        </div>
      </aside>

      <nav className="mt-12 grid gap-4 sm:grid-cols-2">
        {others.map((entry) => (
          <Link
            key={entry.slug}
            href={`/work/${entry.slug}`}
            className="group rounded-lg border border-line bg-surface p-5 transition-colors hover:border-accent/60"
          >
            <span className="font-mono text-xs text-muted">Next</span>
            <p className="mt-2 text-sm font-medium text-text transition-colors group-hover:text-accent">
              {entry.title}
            </p>
          </Link>
        ))}
      </nav>
    </article>
  );
}
