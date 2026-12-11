import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

const principles = [
  {
    title: "Honesty over hype",
    body: "If AI is the wrong tool for your problem, we say so. Credibility is our only durable asset.",
  },
  {
    title: "Production over pilots",
    body: "A demo that never ships is a cost. We measure ourselves on systems running in your operation.",
  },
  {
    title: "Leverage over headcount",
    body: "The goal is not more software — it is fewer hours between intent and outcome.",
  },
];

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="section about-hero">
        <div className="container about-hero__inner">
          <p className="label eyebrow reveal">About</p>
          <h1 className="title-xl about-hero__title reveal">
            A beacon of <span className="gradient-text">innovation</span> built by engineers.
          </h1>
          <p className="body-copy about-hero__intro reveal">
            In a world where technology evolves at the speed of light, Futurist-IQ exists to keep
            your organization ahead of it. We combine deep technical craft in AI and software with
            the operator&apos;s view of what actually moves a business.
          </p>
        </div>
      </section>

      <section className="section about-beliefs">
        <div className="container">
          <h2 className="title-lg about-beliefs__title reveal">What we believe</h2>
          <div className="card-grid about-beliefs__grid">
            {principles.map((principle) => (
              <article className="card about-belief-card reveal" key={principle.title}>
                <h3 className="title-md">{principle.title}</h3>
                <p className="body-copy">{principle.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-ecosystem">
        <div className="container about-ecosystem__inner">
          <div className="about-ecosystem__heading">
            <p className="label eyebrow reveal">In the ecosystem</p>
            <h2 className="title-lg reveal">
              We help shape Greece&apos;s next generation of AI builders.
            </h2>
          </div>
          <div className="about-ecosystem__copy reveal">
            <span className="about-ecosystem__mark" aria-hidden="true">
              AUEB <span>|</span> ACE
            </span>
            <p className="body-copy">
              Beyond client work, our founder serves as a judge at the AUEB | ACE AI Hackathon
              across its 2025 and 2026 editions — mentoring emerging teams and backing the ideas
              that will define the next decade. We invest in the talent shaping what comes next,
              not just the technology.
            </p>
          </div>
        </div>
      </section>

      <section className="section about-cta">
        <div className="container about-cta__inner reveal">
          <h2 className="title-lg">Curious whether we&apos;re the right partner?</h2>
          <Link href="/contact" className="button">
            Get in touch <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
