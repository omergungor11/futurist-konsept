import Link from "next/link";

const capabilities = [
  {
    number: "01",
    title: "Process Acceleration",
    description:
      "We map the slowest loops in your operation and rebuild them around AI agents — approvals, document flows, reporting — so work that took days clears in minutes.",
  },
  {
    number: "02",
    title: "Strategy Development",
    description:
      "An executive-grade AI roadmap: where models genuinely move your P&L, what to build versus buy, and the sequence that compounds instead of stalling in pilots.",
  },
  {
    number: "03",
    title: "Content Automation",
    description:
      "Editorial pipelines that draft, localize and publish on-brand at scale — with human judgment kept exactly where it earns its keep.",
  },
  {
    number: "04",
    title: "Business Excellence",
    description:
      "Measurement, governance and enablement so AI adoption sticks: clear KPIs, safe data practices, and teams that actually use what we ship.",
  },
];

export default function HomePage() {
  return (
    <main className="home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="container home-hero__inner">
          <div className="home-hero__copy">
            <p className="eyebrow reveal">AI Consultancy &amp; Engineering</p>
            <h1 id="home-title" className="title-xl home-hero__title reveal">
              Intelligence for <span className="gradient-text">what comes next.</span>
            </h1>
            <p className="body-copy home-hero__description reveal">
              Futurist-IQ designs AI strategy, intelligent automation and bespoke software for
              organizations that intend to lead the next decade — not react to it.
            </p>
            <div className="home-hero__actions reveal">
              <Link className="button" href="/contact">
                Start a project
              </Link>
              <Link className="button button-secondary" href="/services">
                What we do
              </Link>
            </div>
          </div>
        </div>
        <a className="home-scroll-cue eyebrow" href="#capabilities" aria-label="Scroll to capabilities">
          Scroll
        </a>
      </section>

      <section className="section home-capabilities" id="capabilities" aria-labelledby="capabilities-title">
        <div className="container">
          <p className="eyebrow reveal">Capabilities</p>
          <h2 id="capabilities-title" className="title-lg home-section-title reveal">
            Four disciplines.
            <br />
            One operating advantage.
          </h2>
          <div className="card-grid home-capabilities__grid">
            {capabilities.map((capability) => (
              <article className="card home-capability-card reveal" key={capability.number}>
                <span className="home-capability-card__number" aria-hidden="true">
                  {capability.number}
                </span>
                <h3 className="title-md">{capability.title}</h3>
                <p className="body-copy">{capability.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section home-approach" aria-labelledby="approach-title">
        <div className="container">
          <p className="eyebrow reveal">Approach</p>
          <h2 id="approach-title" className="title-lg home-section-title reveal">
            We don&apos;t sell pilots.
            <br />
            We ship <span className="gradient-text">systems that stay.</span>
          </h2>
          <div className="home-approach__copy">
            <p className="body-copy reveal">
              Most AI initiatives die between the demo and the P&amp;L. Our work starts from the
              business case and ends in production: measurable cycle-time wins, auditable
              automation, and teams trained to own what we build together.
            </p>
            <p className="body-copy reveal">
              We are engineers first — fluent in LLMs, agentic workflows and the unglamorous
              integration work that decides whether AI compounds or collects dust.
            </p>
          </div>
        </div>
      </section>

      <section className="section home-cta" aria-labelledby="home-cta-title">
        <div className="container home-cta__inner">
          <div>
            <h2 id="home-cta-title" className="title-lg home-cta__title reveal">
              Ready to move <span className="gradient-text">ahead of the curve?</span>
            </h2>
            <p className="body-copy reveal">
              Tell us where your business loses time, and we&apos;ll show you what intelligence can
              do about it.
            </p>
          </div>
          <Link className="button reveal" href="/contact">
            Talk to Futurist-IQ
          </Link>
        </div>
      </section>
    </main>
  );
}
