"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { withBase } from "@/lib/paths";
import { NAV_LINKS, TERMS_PATH } from "@/lib/site-data";
import { markMaskStyle } from "@/components/icons";

export function SiteHeader() {
  const pathname = usePathname();
  const onHome = !(pathname ?? "").includes("terms");
  const sectionHref = (hash: string) => (onHome ? hash : withBase(`/${hash}`));
  const [open, setOpen] = useState(false);

  return (
    <header>
      <a
        className="brand"
        href={onHome ? "#top" : withBase("/")}
        aria-label={onHome ? "Malice, back to top" : "Malice, home"}
        onClick={() => setOpen(false)}
      >
        <i aria-hidden="true" style={markMaskStyle} />
        Malice
      </a>
      <nav id="site-nav" aria-label="Primary" className={open ? "open" : undefined}>
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={sectionHref(link.href)} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a href={withBase(TERMS_PATH)} onClick={() => setOpen(false)}>
          Terms
        </a>
      </nav>
      <button
        id="menu"
        type="button"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close ×" : "Menu +"}
      </button>
    </header>
  );
}
