"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/showcase", label: "Showcase" },
  { href: "/insights", label: "Insights" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header className="site-header">
      <div className="site-header__shade" aria-hidden="true" />
      <div className="container site-header__inner">
        <Link className="site-brand" href="/" aria-label="Futurist-IQ home">
          <Image src="/logo.png" alt="" width={32} height={32} priority />
          <span>Futurist-<em>IQ</em></span>
        </Link>

        <nav
          className={`site-nav${menuOpen ? " is-open" : ""}`}
          aria-label="Main"
          id="main-navigation"
        >
          {links.map((link, index) => (
            <Link
              className={`site-nav__link${pathname === link.href ? " is-active" : ""}`}
              href={link.href}
              key={link.href}
              style={{ "--nav-index": index } as React.CSSProperties}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            className="button site-nav__cta"
            href="/contact"
            style={{ "--nav-index": 4 } as React.CSSProperties}
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </Link>
        </nav>

        <button
          aria-controls="main-navigation"
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
          className={`site-menu-toggle${menuOpen ? " is-open" : ""}`}
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
