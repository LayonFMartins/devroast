import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border-primary bg-page/90 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="flex items-center gap-2 font-mono text-sm font-semibold text-primary"
        >
          <span className="text-lg text-accent-green">&gt;</span>
          <span>devroast</span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link
            href="#leaderboard"
            className="font-mono text-[13px] text-secondary transition-colors hover:text-primary hover:underline hover:underline-offset-4"
          >
            leaderboard
          </Link>
        </nav>
      </div>
    </header>
  );
}
