type SectionHeadingProps = {
  label: string;
  title: string;
  intro?: string;
};

export function SectionHeading({ label, title, intro }: SectionHeadingProps) {
  return (
    <div className="section-heading max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
        {label}
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-text sm:text-4xl">
        {title}
      </h2>
      {intro ? <p className="mt-4 text-base leading-relaxed text-muted">{intro}</p> : null}
    </div>
  );
}
