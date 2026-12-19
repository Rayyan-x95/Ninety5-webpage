"use client";

import { useState } from "react";
import Link from "next/link";
import { track } from "@vercel/analytics/react";
import { AUDIT_FAQS } from "./auditFaqs";
import styles from "./audit.module.css";

const TEARDOWNS = [
  {
    num: "01",
    title: "UX & Hierarchy",
    body: "Where visitors drop off, which friction points kill conversions, and how your information hierarchy buries the action you want users to take.",
  },
  {
    num: "02",
    title: "Design Debt",
    body: "Inconsistent tokens, duplicated patterns, and visual decisions that slow your team down and make every future feature more expensive to ship.",
  },
  {
    num: "03",
    title: "Core Web Vitals",
    body: "LCP, INP, and CLS bottlenecks measured on real load paths — because every 100ms of latency costs you roughly 1% in conversion.",
  },
];

const DELIVERABLES = [
  "A bespoke 5-minute video breakdown — screen-recorded, timestamped, no fluff",
  "A prioritized fix list: what to repair first, what can wait",
  "Optional: a transparent, milestone-based quote if you want us to execute — sent only if you ask",
];

// In-house, verifiable proof only — client claims stay out until verified (marketing plan OD1)
const PROOF = [
  { metric: "100/100", label: "Core Web Vitals on Ujrat, our in-house product" },
  { metric: "5,000+", label: "Rate calculations run on Ujrat by freelancers worldwide" },
  { metric: "< 24h", label: "Response time on every inquiry and audit request" },
];

export default function AuditClient() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    const formData = new FormData(e.currentTarget);
    try {
      const response = await fetch(
        "https://formspree.io/f/myzpekgq",
        { method: "POST", body: formData, headers: { Accept: "application/json" } }
      );
      if (!response.ok) throw new Error("submit failed");
      setSubmitted(true);
      track("audit_request_submit", { location: "audit_page" });
    } catch {
      setError("Failed to send request. Please check your connection or email hello@ninety5.in directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className={styles.page} id="main">
      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            <span className={styles.eyebrowText}>NINETY5.IN · FREE AUDIT</span>
          </div>
          <h1 className={styles.title}>
            Your Site Is<br />
            <span className={styles.titleAccent}>Losing Customers.</span>
            <br />
            We&apos;ll Show You Where.
          </h1>
          <p className={styles.sub}>
            Send us your URL. Get a bespoke 5-minute video teardown of your UX friction,
            design debt, and Core Web Vitals bottlenecks — delivered within 48 hours. Free.
          </p>
          <div className={styles.ctaRow}>
            <a
              href="#audit-form"
              className="btn btn-primary"
              onClick={() => track("audit_cta_click", { location: "audit_hero" })}
            >
              Claim Free 48h Audit ↗
            </a>
            <span className={styles.ctaNote}>No sales pitch • Actionable video report • 100% confidential</span>
          </div>
        </div>
      </section>

      {/* ── WHAT WE TEARDOWN ── */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionLabel}>
            <span className={styles.sectionLabelLine} />
            <span className={styles.sectionLabelText}>THE 3-LAYER TEARDOWN</span>
          </div>
          <h2 className={styles.sectionTitle}>What we audit in 48 hours</h2>
          <div className={styles.cards}>
            {TEARDOWNS.map((t) => (
              <div key={t.num} className={styles.card}>
                <span className={styles.cardNum}>{t.num}</span>
                <h3 className={styles.cardTitle}>{t.title}</h3>
                <p className={styles.cardBody}>{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT YOU GET ── */}
      <section className={styles.sectionAlt}>
        <div className="container">
          <div className={styles.sectionLabel}>
            <span className={styles.sectionLabelLine} />
            <span className={styles.sectionLabelText}>WHAT YOU GET</span>
          </div>
          <div className={styles.deliverables}>
            {DELIVERABLES.map((d, i) => (
              <p key={i} className={styles.deliverable}>
                <span className={styles.deliverableArrow}>↗</span>
                {d}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROOF ── */}
      <section className={styles.proof}>
        <div className="container">
          <p className={styles.proofKicker}>We practice on our own stack first.</p>
          <div className={styles.proofGrid}>
            {PROOF.map((p) => (
              <div key={p.metric} className={styles.proofItem}>
                <span className={styles.proofMetric}>{p.metric}</span>
                <span className={styles.proofLabel}>{p.label}</span>
              </div>
            ))}
          </div>
          <p className={styles.proofLink}>
            See the builds: <Link href="/work">case studies</Link> · <Link href="/products">in-house products</Link>
          </p>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionLabel}>
            <span className={styles.sectionLabelLine} />
            <span className={styles.sectionLabelText}>FAQ</span>
          </div>
          <h2 className={styles.sectionTitle}>Questions, answered plainly</h2>
          <div className={styles.faqList}>
            {AUDIT_FAQS.map((faq, i) => (
              <details key={i} className={styles.faqItem}>
                <summary className={styles.faqQuestion}>
                  <span className={styles.faqNum}>0{i + 1}</span>
                  {faq.q}
                </summary>
                <p className={styles.faqAnswer}>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── FORM ── */}
      <section className={styles.formSection} id="audit-form">
        <div className="container">
          <div className={styles.formCard}>
            <div className={styles.formHeader}>
              <span className={styles.formHeaderTitle}>CLAIM_YOUR_FREE_AUDIT</span>
              <div className={styles.formHeaderDots} aria-hidden="true">
                <span className={styles.dot} />
                <span className={styles.dot} />
                <span className={styles.dot} />
              </div>
            </div>

            {submitted ? (
              <div className={styles.success}>
                <div className={styles.successIcon} aria-hidden="true">✓</div>
                <div className={styles.successTitle}>Audit Request Received.</div>
                <p className={styles.successText}>
                  Your teardown is in the queue. Expect the video breakdown in your inbox
                  within 48 hours — usually sooner.
                </p>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <input type="hidden" name="_subject" value="New Free 48h Audit Request — ninety5.in/audit" />
                <div className={styles.formRow}>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="audit-name">Full Name *</label>
                    <input id="audit-name" name="name" type="text" className={styles.input} placeholder="Jane Smith" required />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="audit-email">Email *</label>
                    <input id="audit-email" name="email" type="email" className={styles.input} placeholder="jane@company.com" required />
                  </div>
                </div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="audit-website">Website URL *</label>
                  <input id="audit-website" name="website" type="url" className={styles.input} placeholder="https://yourcompany.com" required />
                </div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="audit-goals">Goals (optional)</label>
                  <textarea
                    id="audit-goals"
                    name="goals"
                    className={styles.textarea}
                    rows={3}
                    placeholder="What are you building or optimizing? Any metrics you're watching?"
                  />
                </div>
                {error && (
                  <p className={styles.error} role="alert">⚠ {error}</p>
                )}
                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                  {isSubmitting ? "Sending…" : "Claim Free 48h Audit ↗"}
                </button>
                <p className={styles.formNote}>We respond within 24 hours • 100% confidential</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
