import Link from "next/link";

const links = [
  ["About", "/about"],
  ["Services", "/services"],
  ["Showcase", "/showcase"],
  ["Insights", "/insights"],
  ["Contact", "/contact"],
] as const;

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <hr className="rule" />
        <div className="site-footer__grid">
          <div>
            <p className="eyebrow">Futurist-IQ</p>
            <p className="title-md site-footer__tagline">
              Intelligence for <span className="gradient-text">what comes next.</span>
            </p>
          </div>
          <nav aria-label="Footer" className="site-footer__column">
            {links.map(([label, href]) => (
              <Link href={href} key={href}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="site-footer__column">
            <a href="mailto:info@futurist-iq.com">info@futurist-iq.com</a>
            <span>Athens, Greece</span>
          </div>
        </div>
        <p className="site-footer__legal">
          © 2026 Futurist-IQ. All rights reserved. Concept rebuild by <a href="https://www.pitonstudios.com/en" target="_blank" rel="noopener">Piton</a>.
        </p>
      </div>
    </footer>
  );
}
