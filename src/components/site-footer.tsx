"use client";

import { usePathname } from "next/navigation";
import { withBase } from "@/lib/paths";
import { DISCORD_INVITE, NAV_LINKS, TERMS_PATH } from "@/lib/site-data";

export function SiteFooter() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const sectionHref = (hash: string) => (onHome ? hash : withBase(`/${hash}`));

  return (
    <footer className="border-t border-[var(--line)] py-10">
      <div className="wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <a
          href={onHome ? "#top" : withBase("/")}
          className="flex min-h-[44px] w-fit items-center gap-2.5 text-[var(--text)] no-underline"
          aria-label={onHome ? "Skully, back to top" : "Skully, home"}
        >
          <img
            src={withBase("/brand/skully-mark-light.png")}
            alt=""
            width={28}
            height={31}
            className="h-7 w-auto"
          />
          <span className="font-display text-lg font-extrabold tracking-[-0.02em]">
            Skully
          </span>
        </a>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-1">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={sectionHref(link.href)} className="nav-link text-sm">
              {link.label}
            </a>
          ))}
          <a href={withBase(TERMS_PATH)} className="nav-link text-sm">
            Terms of Use
          </a>
        </nav>

        <div className="flex flex-col gap-1 text-sm md:items-end">
          <a
            href={DISCORD_INVITE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-fit items-center font-semibold text-[var(--text)] underline decoration-[var(--accent)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--accent-bright)]"
          >
            Join the Discord
          </a>
          <p className="text-xs text-[var(--dim)]">
            Not affiliated with Garena or Free Fire.
          </p>
        </div>
      </div>
    </footer>
  );
}
