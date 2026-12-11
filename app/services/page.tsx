import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Services" };

const services = [
  {
    category: "Automation",
    title: "Process Acceleration",
    body: "AI agents woven into your real workflows — approvals, document processing, reconciliation, reporting. We target the loops where days become minutes and prove it with cycle-time metrics.",
    details: [
      "Workflow & bottleneck mapping",
      "Agentic automation build-out",
      "Human-in-the-loop controls",
    ],
  },
  {
    category: "Advisory",
    title: "Strategy Development",
    body: "A pragmatic AI roadmap for your leadership team: where models genuinely move your P&L, what to build versus buy, and the 12-month sequence that compounds.",
    details: [
      "Opportunity & risk assessment",
      "Build / buy / wait decisions",
      "Executive and board briefings",
    ],
  },
  {
    category: "Pipelines",
    title: "Content Automation",
    body: "Editorial and marketing pipelines that draft, localize, repurpose and publish at scale — tuned to your voice, with editorial judgment kept where it matters.",
    details: ["Brand-tuned generation", "Localization at scale", "CMS & channel integration"],
  },
  {
    category: "Enablement",
    title: "Business Excellence",
    body: "The unglamorous layer that makes adoption stick: measurement, governance, data practices and training — so the systems we ship are still in use a year later.",
    details: ["KPI & ROI instrumentation", "AI governance & data safety", "Team enablement programs"],
  },
];

export default function ServicesPage() {
  return (
    <main className="services-page">
      <section className="section services-hero">
        <div className="container services-hero__inner">
          <p className="label eyebrow reveal">Services</p>
          <h1 className="title-xl services-hero__title reveal">
            Built to exceed the <span className="gradient-text">expectations of the future.</span>
          </h1>
        </div>
      </section>

      <section className="section services-list" aria-label="Our services">
        <div className="container services-list__grid">
          {services.map((service) => (
            <article className="card service-card reveal" key={service.title}>
              <div className="service-card__topline">
                <p className="label eyebrow">{service.category}</p>
              </div>
              <h2 className="title-md">{service.title}</h2>
              <p className="body-copy">{service.body}</p>
              <ul className="service-card__details">
                {service.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section services-cta">
        <div className="container services-cta__inner reveal">
          <h2 className="title-lg">Not sure where to start? That&apos;s the first conversation.</h2>
          <Link href="/contact" className="button">
            Book a discovery call <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
