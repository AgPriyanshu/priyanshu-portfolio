import { Mail, Star, FileText, type LucideIcon } from "lucide-react";
import { profile, links } from "@/content/site";
import { Section } from "@/components/ui/section";
import { GithubMark, LinkedinMark } from "@/components/ui/icons";

type ChannelIcon = LucideIcon | typeof GithubMark;

const CHANNELS: {
  label: string;
  value: string;
  href: string;
  icon: ChannelIcon;
  external?: boolean;
  download?: boolean;
}[] = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "Toptal", value: "View profile", href: links.toptal, icon: Star, external: true },
  { label: "GitHub", value: "AgPriyanshu", href: links.github, icon: GithubMark, external: true },
  { label: "LinkedIn", value: "Connect", href: links.linkedin, icon: LinkedinMark, external: true },
  { label: "Résumé", value: "Download PDF", href: profile.resume, icon: FileText, download: true },
];

export function Contact() {
  return (
    <Section id="contact">
      <div className="contact rounded-xl border border-line bg-surface p-8 sm:p-12">
        <div>
          <div>
            <p className="flex items-start gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
              <span className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{profile.availability}</span>
            </p>

            <h2 className="mt-5 max-w-2xl text-3xl font-semibold tracking-tight text-text sm:text-4xl">
              Tell me what you&apos;re building.
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
              Whether it&apos;s an AI product that needs to hold up in production, a
              backend that&apos;s outgrown its architecture, or a team that needs technical
              direction, send me the problem and I&apos;ll tell you honestly whether
              I&apos;m the right fit.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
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
          </div>
        </div>

        <dl className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">
          {CHANNELS.map((channel) => (
            <div key={channel.label}>
              <dt className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                <channel.icon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
                {channel.label}
              </dt>
              <dd className="mt-1.5 text-sm">
                <a
                  href={channel.href}
                  download={channel.download}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noreferrer" : undefined}
                  className="break-words text-text transition-colors hover:text-accent"
                >
                  {channel.value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
