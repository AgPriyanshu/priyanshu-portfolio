import Link from "next/link";
import { profile, links } from "@/content/site";
import { ToptalBadge } from "@/components/toptal-badge";

export function Hero() {
  return (
    <div className="hero relative overflow-hidden border-b border-line">
      {/* Grid wash, used on the hero only. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.055]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, #000 40%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto grid w-full max-w-[1100px] items-center gap-12 px-6 py-16 sm:py-20 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
        <div className="hero-copy">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent sm:text-xs sm:tracking-[0.2em]">
            <span className="text-muted">~ $</span> {profile.role}
            <span className="cursor-blink ml-1 inline-block text-accent">_</span>
          </p>

          <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight text-text sm:text-5xl lg:text-[3.4rem]">
            {profile.headline}
          </h1>

          <p className="mt-5 max-w-lg text-lg leading-snug text-text/80 sm:text-xl">
            {profile.subhead}
          </p>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">
            {profile.pitch}
          </p>

          <ul className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-muted">
            {profile.credentials.map((item, index) => (
              <li key={item} className="flex items-center gap-3">
                {index > 0 ? <span className="text-line-hi">·</span> : null}
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={links.call || `mailto:${profile.email}`}
              className="rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
            >
              Book a call
            </a>
            <Link
              href="/#work"
              className="rounded-md border border-line-hi px-5 py-2.5 text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent"
            >
              View work
            </Link>
            <a
              href={profile.resume}
              download
              className="px-2 py-2.5 text-sm text-muted underline underline-offset-4 transition-colors hover:text-accent"
            >
              Download résumé
            </a>
          </div>
        </div>

        {/* Centered rather than right-aligned: the circle and the hexagon have
            different widths, so flush-right would leave them on different axes. */}
        <div className="hero-portrait flex flex-col items-center gap-8">
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-6 rounded-full bg-accent/10 blur-2xl"
            />
            {/* Plain picture element: static export disables Next's optimizer,
                so the WebP source has to be offered explicitly. */}
            <picture>
              <source srcSet={profile.headshotWebp} type="image/webp" />
              <img
                src={profile.headshot}
                alt={`${profile.name}, ${profile.role}`}
                width={720}
                height={720}
                fetchPriority="high"
                decoding="async"
                className="relative h-52 w-52 rounded-full border border-line-hi object-cover shadow-2xl sm:h-64 sm:w-64 lg:h-80 lg:w-80"
                style={{ filter: "saturate(0.9) brightness(0.95)" }}
              />
            </picture>
          </div>

          <ToptalBadge />
        </div>
      </div>
    </div>
  );
}
