import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "@/components/brand/logo";
import { NavLinks, NavList } from "./nav-links";

export function SiteHeader() {
  return (
    <header className="z-40 sm:sticky sm:top-0 border-b border-graphite bg-ink/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link href="/" aria-label="Minified home">
          <Logo />
        </Link>
        {/* usePathname can suspend on routes with params unknown at build time. */}
        <Suspense fallback={<NavList />}>
          <NavLinks />
        </Suspense>
      </div>
    </header>
  );
}
