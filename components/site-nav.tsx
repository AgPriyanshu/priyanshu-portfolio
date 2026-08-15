import Link from "next/link";
import { profile } from "@/content/site";
import { ScrollProgress } from "@/components/ui/scroll-progress";

const NAV_ITEMS = [
  { href: "/#services", label: "Services" },
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export function SiteNav() {
  return (
    <header className="site-nav sticky top-0 z-50 bg-ink/80 backdrop-blur-md">
      <nav className="mx-auto flex w-full max-w-[1100px] items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-mono text-sm font-medium text-text transition-colors hover:text-accent"
        >
          {profile.name}
        </Link>

        <div className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 sm:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-muted transition-colors hover:text-text"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/#contact"
            className="rounded-md bg-accent px-3.5 py-1.5 text-sm font-medium text-ink transition-opacity hover:opacity-90"
          >
            Hire me
          </Link>
        </div>
      </nav>
      <ScrollProgress />
    </header>
  );
}
