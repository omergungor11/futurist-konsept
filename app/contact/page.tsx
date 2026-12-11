"use client";

import { useState, type FormEvent } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="contact-page">
      <section className="section contact-section">
        <div className="container contact-layout">
          <div className="contact-intro">
            <p className="label eyebrow reveal">Contact</p>
            <h1 className="title-xl reveal">
              Let&apos;s build <span className="gradient-text">tomorrow.</span>
            </h1>
            <p className="body-copy reveal">
              Tell us where your organization loses the most time — or where you
              suspect intelligence could change the game. We reply within two
              working days.
            </p>
            <a className="contact-email" href="mailto:info@futurist-iq.com">
              info@futurist-iq.com <span aria-hidden="true">↗</span>
            </a>
          </div>

          <form className="contact-form reveal" onSubmit={handleSubmit}>
            <label className="contact-field">
              <span className="label eyebrow">Name</span>
              <input autoComplete="name" name="name" required />
            </label>
            <label className="contact-field">
              <span className="label eyebrow">Email</span>
              <input autoComplete="email" name="email" type="email" required />
            </label>
            <label className="contact-field">
              <span className="label eyebrow">What are you trying to achieve?</span>
              <textarea name="message" rows={5} required />
            </label>
            <button className="button contact-submit" type="submit" disabled={submitted}>
              {submitted ? "Message ready" : "Send message"}
              <span aria-hidden="true">{submitted ? "✓" : "↗"}</span>
            </button>
            <p className="contact-feedback" aria-live="polite">
              {submitted
                ? "Thank you. Your message is ready to send."
                : ""}
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
