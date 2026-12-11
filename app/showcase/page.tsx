import type { Metadata } from "next";

export const metadata: Metadata = { title: "Showcase" };

const metrics = [
  ["50K+", "SKUS MANAGED"],
  ["25+", "VENDOR FEEDS SYNCED"],
  ["10h → 2min", "PER CATALOG CYCLE"],
  ["80%", "LESS MANUAL WORK"],
  ["99%", "CATALOG ACCURACY"],
  ["6 mo", "TO MVP · 8 TO PRODUCTION"],
];

const engagements = [
  {
    label: "PUBLISHING",
    title: "Media operations, accelerated",
    text: "Editorial automation pipeline for a national media group: AI-assisted drafting, tagging and syndication integrated into the existing CMS. Hours → minutes on routine editorial flows.",
  },
  {
    label: "FINANCIAL SERVICES",
    title: "Back-office agents in finance",
    text: "Document-heavy approval workflows rebuilt around AI agents with full audit trails and human-in-the-loop checkpoints. Days of processing cleared same-day.",
  },
  {
    label: "B2B SERVICES",
    title: "AI roadmap for a scaling SME",
    text: "Twelve-month AI adoption strategy: prioritized use cases, build/buy decisions and governance — then hands-on delivery of the first two systems. From zero AI to two systems in production.",
  },
];

export default function ShowcasePage() {
  return (
    <main className="showcase-page">
      <section className="section showcase-intro">
        <div className="container">
          <p className="label eyebrow reveal">Showcase</p>
          <h1 className="title-xl reveal">
            Outcomes, <span className="gradient-text">not slideware.</span>
          </h1>
          <p className="body-copy reveal">
            Flagship ventures and selected engagements — the systems we have
            shipped and the outcomes they produced.
          </p>
        </div>
      </section>

      <section className="section showcase-featured" aria-labelledby="spim-title">
        <div className="container">
          <p className="label eyebrow reveal">Flagship case study · Spitishop</p>
          <article className="card showcase-case reveal">
            <div className="showcase-case__copy">
              <h2 id="spim-title" className="title-lg">
                SPIM — product data at <span className="gradient-text">machine speed.</span>
              </h2>
              <p className="body-copy">
                An AI product-information platform built for{" "}
                <strong>Spitishop, Greece&apos;s largest home retailer</strong>. SPIM
                pulls in 25+ vendor feeds, normalizes them into one clean catalog
                of 50,000+ products, and enriches every item with on-brand
                content — work that used to take most of a day now runs in
                minutes.
              </p>
              <p className="showcase-case__result">
                Ten-hour catalog cycles, now two minutes — at 99% accuracy.
              </p>
              <ul className="showcase-metrics" aria-label="SPIM outcomes">
                {metrics.map(([value, label]) => (
                  <li className="showcase-metrics__item" key={label}>
                    <span className="showcase-metrics__value">{value}</span>
                    <span className="showcase-metrics__label">{label}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="showcase-case__visual" aria-hidden="true">
              <div className="showcase-orbit showcase-orbit--one" />
              <div className="showcase-orbit showcase-orbit--two" />
              <div className="showcase-orbit showcase-orbit--three" />
              <span className="showcase-orbit__core" />
              <span className="showcase-orbit__tag">SPIM / 01</span>
            </div>
          </article>
        </div>
      </section>

      <section className="section showcase-venture" aria-labelledby="butterflai-title">
        <div className="container showcase-venture__inner reveal">
          <div>
            <p className="label eyebrow">Venture · with SLEED</p>
            <h2 id="butterflai-title" className="title-lg">
              Butterflai — the <span className="gradient-text">intelligence layer</span> for your business.
            </h2>
          </div>
          <div className="showcase-venture__copy">
            <p className="body-copy">
              A venture co-built by Futurist-IQ and SLEED. Butterflai unifies a
              company&apos;s data, files and procedures into one system, so teams
              get instant answers instead of hunting through scattered files or
              asking “who knows this?”. Not another dashboard — time and money
              back.
            </p>
            <p className="showcase-venture__note">
              Engineered with Futurist-IQ&apos;s AI-collaborative development
              framework.
            </p>
            <a className="button button-secondary" href="https://butterflai.eu/" target="_blank" rel="noreferrer">
              Visit Butterflai <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section showcase-engagements" aria-labelledby="engagements-title">
        <div className="container">
          <p className="label eyebrow reveal">More engagements</p>
          <div className="card-grid showcase-engagements__grid">
            {engagements.map((item) => (
              <article className="card reveal" key={item.label}>
                <p className="label eyebrow">{item.label}</p>
                <h3 className="title-md">{item.title}</h3>
                <p className="body-copy">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
