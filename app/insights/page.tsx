import type { Metadata } from "next";

export const metadata: Metadata = { title: "Insights" };

export default function InsightsPage() {
  return (
    <main className="insights-page">
      <section className="section insights-empty">
        <div className="container">
          <p className="label eyebrow reveal">Insights</p>
          <h1 className="title-xl reveal">
            Signals from the <span className="gradient-text">near future.</span>
          </h1>
          <p className="body-copy reveal">
            New thinking is in the works — check back soon.
          </p>
        </div>
      </section>
    </main>
  );
}
