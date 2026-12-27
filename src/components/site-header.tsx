"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { withBase } from "@/lib/paths";
import { DISCORD_INVITE, NAV_LINKS } from "@/lib/site-data";
import { DiscordIcon } from "@/components/icons";

export function SiteHeader() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const sectionHref = (hash: string) => (onHome ? hash : withBase(`/${hash}`));
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`site-header ${scrolled || open ? "is-scrolled" : ""}`}>
      <div className="wrap flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <a
          href={onHome ? "#top" : withBase("/")}
          className="brand-link flex min-h-[44px] shrink-0 items-center gap-2.5 text-[var(--text)] no-underline"
          aria-label={onHome ? "Malice, back to top" : "Malice, home"}
        >
          <img
            src={withBase("/brand/malice-mark-solid.svg")}
            alt=""
            width={30}
            height={30}
            className="brand-mark h-[30px] w-[30px]"
          />
          <span className="font-display text-[1.45rem] font-extrabold uppercase leading-none tracking-[-0.02em]">
            Malice
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={sectionHref(link.href)} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={DISCORD_INVITE}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm hidden sm:inline-flex"
          >
            <DiscordIcon className="h-4 w-4" />
            Join Discord
          </a>
          <button
            ref={triggerRef}
            type="button"
            className="btn btn-ghost min-h-[44px] min-w-[44px] px-3.5 text-sm lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
            <span aria-hidden="true" className="flex w-4 flex-col gap-1">
              <span
                className={`block h-0.5 bg-current transition-transform ${
                  open ? "translate-y-[3px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 bg-current transition-transform ${
                  open ? "-translate-y-[3px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="mobile-nav border-t border-[var(--line)] lg:hidden">
          <div className="wrap py-3">
            <ul className="divide-y divide-[var(--line)]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={sectionHref(link.href)}
                    onClick={() => setOpen(false)}
                    className="flex min-h-[52px] items-center font-display text-lg font-bold tracking-[-0.01em] text-[var(--text)] no-underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={DISCORD_INVITE}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn btn-primary mt-4 w-full"
            >
              <DiscordIcon className="h-4 w-4" />
              Join the Discord
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
