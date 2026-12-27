"use client";

import { usePathname } from "next/navigation";
import { withBase } from "@/lib/paths";
import { DISCORD_INVITE, NAV_LINKS, TERMS_PATH } from "@/lib/site-data";
import { DiscordIcon } from "@/components/icons";

export function SiteFooter() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const sectionHref = (hash: string) => (onHome ? hash : withBase(`/${hash}`));

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr] md:gap-8">
          <div>
            <a
              href={onHome ? "#top" : withBase("/")}
              className="brand-link flex min-h-[44px] w-fit items-center gap-2.5 text-[var(--text)] no-underline"
              aria-label={onHome ? "Malice, back to top" : "Malice, home"}
            >
              <img
                src={withBase("/brand/malice-mark-solid.svg")}
                alt=""
                width={28}
                height={28}
                className="brand-mark h-7 w-7"
              />
              <span className="font-display text-xl font-extrabold uppercase tracking-[-0.02em]">
                Malice
              </span>
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--muted)]">
              ESP. Aimbot. Lobby skins. One panel.
            </p>
            <a
              href={DISCORD_INVITE}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm mt-6"
            >
              <DiscordIcon className="h-4 w-4" />
              Join the Discord
            </a>
          </div>

          <div>
            <p className="footer-heading">Explore</p>
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={sectionHref(link.href)} className="footer-link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="footer-heading">Malice</p>
            <ul>
              <li>
                <a href={withBase(TERMS_PATH)} className="footer-link">
                  Terms of Use
                </a>
              </li>
              <li>
                <a
                  href={DISCORD_INVITE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  Discord
                </a>
              </li>
              <li>
                <a href={onHome ? "#top" : withBase("/")} className="footer-link">
                  {onHome ? "Back to top" : "Home"}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[var(--line)] pt-5 text-xs text-[var(--dim)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Malice</p>
          <p className="font-data text-[0.64rem] uppercase tracking-[0.14em]">
            Free Fire · PC panel
          </p>
        </div>
      </div>
    </footer>
  );
}
