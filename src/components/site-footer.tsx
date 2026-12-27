"use client";

import { usePathname } from "next/navigation";
import { withBase } from "@/lib/paths";
import { DISCORD_INVITE, NAV_LINKS, TERMS_PATH } from "@/lib/site-data";
import { markMaskStyle } from "@/components/icons";

export function SiteFooter() {
  const pathname = usePathname();
  const onHome = !(pathname ?? "").includes("terms");
  const sectionHref = (hash: string) => (onHome ? hash : withBase(`/${hash}`));

  return (
    <footer>
      <div className="foot-top">
        <a
          className="brand"
          href={onHome ? "#top" : withBase("/")}
          aria-label={onHome ? "Malice, back to top" : "Malice, home"}
        >
          <i aria-hidden="true" style={markMaskStyle} />
          Malice
        </a>
        <div className="foot-links">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={sectionHref(link.href)}>
              {link.label}
            </a>
          ))}
          <a href={withBase(TERMS_PATH)}>Terms</a>
          <a href={DISCORD_INVITE} target="_blank" rel="noopener noreferrer">
            Discord ↗
          </a>
          <a href={onHome ? "#top" : withBase("/#top")}>Back to top ↑</a>
        </div>
      </div>
      <div className="foot-base">
        <span>© 2026 Malice · Free Fire PC panel</span>
        <span>Not affiliated with Garena</span>
      </div>
    </footer>
  );
}
