"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MAILTO, SITE_NAME } from "@/lib/site";

const navItems = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
];

const emailButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-[#9d4524]";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          aria-label={`${SITE_NAME}, home`}
          onClick={() => setOpen(false)}
          className="font-display text-base font-semibold tracking-tight text-ink sm:text-lg"
        >
          {SITE_NAME}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`text-sm font-medium underline-offset-4 transition-colors hover:text-ink hover:underline ${
                isActive(item.href)
                  ? "text-ink underline decoration-2"
                  : "text-slate"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a href={MAILTO} className={emailButtonClass}>
            Email me
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-ink/10 bg-paper px-5 pb-6 pt-2 md:hidden"
        >
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`block border-b border-ink/10 py-4 text-base font-medium ${
                    isActive(item.href) ? "text-ink" : "text-slate"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-5">
              <a
                href={MAILTO}
                onClick={() => setOpen(false)}
                className={`${emailButtonClass} w-full`}
              >
                Email me
                <span aria-hidden="true">→</span>
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
