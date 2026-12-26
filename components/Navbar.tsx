"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

const sections = [
  { href: "/#work", label: "work" },
  { href: "/#writing", label: "writing" },
  { href: "/#experience", label: "experience" },
  { href: "/#stack", label: "stack" },
  { href: "/#contact", label: "contact" },
];

const pill =
  "rounded-lg border border-line px-3.5 py-2 font-mono text-[13px] text-fg-muted transition-colors hover:border-signal/60 hover:text-signal";

export default function Navbar() {
  const pathname = usePathname();
  const onDJ = pathname.startsWith("/dj");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  const surface = open
    ? "border-line-soft bg-ink"
    : scrolled
      ? "border-line-soft bg-ink/95 backdrop-blur-xl"
      : "border-transparent";

  return (
    <header className={`sticky top-0 z-50 border-b transition-colors duration-300 ${surface}`}>
      <nav
        aria-label="Main"
        // Tabbing past the last menu link closes the panel, so it never covers the focused element.
        onBlur={(e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
        }}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <Link
          href="/"
          onClick={close}
          className="group flex items-center gap-2.5 py-2 font-mono text-sm text-fg"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-signal transition-transform group-hover:scale-150" />
          <span className="tracking-tight">{site.name.toLowerCase().replace(" ", "_")}</span>
        </Link>

        {onDJ ? (
          <Link href="/" className={pill}>
            ← engineer
          </Link>
        ) : (
          <>
            <ul className="hidden items-center gap-1 md:flex">
              {sections.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="rounded px-3 py-2 font-mono text-[13px] text-fg-muted transition-colors hover:text-fg"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
              <li className="ml-2">
                <Link href="/dj" className={pill}>
                  dj mode →
                </Link>
              </li>
            </ul>

            <button
              ref={menuButton}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
              className={`${pill} md:hidden`}
            >
              {open ? "close" : "menu"}
            </button>

            <ul
              id="mobile-menu"
              className={`absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-b border-line-soft bg-ink px-5 pb-4 sm:px-8 md:hidden ${
                open ? "" : "hidden"
              }`}
            >
              {[...sections, { href: "/dj", label: "dj mode →" }].map((s) => (
                <li key={s.href} className="border-t border-line-soft">
                  <Link
                    href={s.href}
                    onClick={close}
                    className="block py-3.5 font-mono text-sm text-fg-muted transition-colors hover:text-fg"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </nav>
    </header>
  );
}
