import type { Metadata } from "next";
import Link from "next/link";
import GridBackground from "@/components/GridBackground";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <GridBackground />
      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col items-start justify-center px-5 py-20 sm:px-8">
        <p className="label text-signal">404</p>
        <h1 className="display mt-4 text-4xl text-fg sm:text-6xl">Page not found</h1>
        <p className="mt-6 max-w-xl text-lg text-fg-muted">
          The link may be old or mistyped. Everything on this site is one click from the home page.
        </p>
        <Link
          href="/"
          className="mt-10 inline-flex items-center gap-2 rounded-lg bg-signal px-6 py-3.5 font-mono text-sm text-ink transition-colors hover:bg-signal-soft"
        >
          <span aria-hidden>←</span> back to home
        </Link>
      </div>
    </>
  );
}
