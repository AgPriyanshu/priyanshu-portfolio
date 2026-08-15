import Link from "next/link";

export default function NotFound() {
  return (
    <div className="not-found mx-auto flex w-full max-w-[1100px] flex-col items-start px-6 py-32">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">404</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-text">
        That page doesn&apos;t exist.
      </h1>
      <Link
        href="/"
        className="mt-8 rounded-md border border-line-hi px-5 py-2.5 text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent"
      >
        Back home
      </Link>
    </div>
  );
}
