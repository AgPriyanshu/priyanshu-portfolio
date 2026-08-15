import { profile, links } from "@/content/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer border-t border-line">
      <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs text-muted">
          © {year} {profile.name} · {profile.location}
        </p>

        <div className="flex flex-wrap items-center gap-5 text-sm">
          <a
            href={`mailto:${profile.email}`}
            className="text-muted transition-colors hover:text-accent"
          >
            Email
          </a>
          <a
            href={links.toptal}
            target="_blank"
            rel="noreferrer"
            className="text-muted transition-colors hover:text-accent"
          >
            Toptal
          </a>
          <a
            href={links.github}
            target="_blank"
            rel="noreferrer"
            className="text-muted transition-colors hover:text-accent"
          >
            GitHub
          </a>
          <a
            href={links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-muted transition-colors hover:text-accent"
          >
            LinkedIn
          </a>
          <a
            href={profile.resume}
            download
            className="text-muted transition-colors hover:text-accent"
          >
            Résumé
          </a>
        </div>
      </div>
    </footer>
  );
}
