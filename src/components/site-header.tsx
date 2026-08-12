"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SHOW_ALADIN_FOODS, SHOW_CANTEEN, SHOW_MEDIA } from "@/config/site-features";

const links = [
  ["Home", "/"],
  ["Our Story", "/our-story"],
  ["Menu", "/menu"],
  ...(SHOW_ALADIN_FOODS ? [["ALADIN FOODS", "/aladin-foods"] as const] : []),
  ...(SHOW_CANTEEN ? [["ALADIN’S CANTEEN", "/canteen"] as const] : []),
  ...(SHOW_MEDIA ? [["Media & Moments", "/media"] as const] : []),
  ["Franchise", "/franchise"],
  ["Contact / Visit", "/contact"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label="Aladin’s home" onClick={() => setOpen(false)}>
          <Image src="/assets/logo.png" alt="ALADIN’S By Tanveer Ahmed" width={1496} height={634} priority quality={100} unoptimized />
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map(([label, href]) => (
            <Link className="nav-link" href={href} key={href} aria-current={pathname === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
          <Link className="button button-light" href="/menu">View menu</Link>
        </nav>
        <button className="menu-button" type="button" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav id="mobile-navigation" className="mobile-panel" aria-label="Mobile navigation" hidden={!open}>
        {links.map(([label, href]) => (
          <Link className="nav-link" href={href} key={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)}>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
