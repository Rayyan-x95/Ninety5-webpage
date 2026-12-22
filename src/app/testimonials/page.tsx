import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import styles from "./page.module.css";

import { Metadata } from "next";
import { SITE_STATS } from "@/data/stats";

export const metadata: Metadata = {
  title: "Proof & Process",
  description:
    "Ninety5 Studio doesn't publish fabricated testimonials. Here's what we show instead: live open-source products, labeled concept studies, and a verifiable 48-hour audit process.",
  alternates: {
    canonical: "https://www.ninety5.in/testimonials",
  },
  openGraph: {
    title: "Proof & Process | Ninety5 Studio",
    description:
      "No invented client names, no fabricated reviews - live open-source products, labeled concept work, and a free 48-hour audit you can verify.",
    url: "https://www.ninety5.in/testimonials",
    type: "website",
  },
};

const STATS = [
  { num: SITE_STATS.auditTurnaround, suffix: "", label: "Free Audit Turnaround" },
  { num: SITE_STATS.responseTime, suffix: "", label: "Response Time" },
  { num: SITE_STATS.openSourceProducts, suffix: "", label: "Open-Source Products" },
  { num: SITE_STATS.fabricatedReviews, suffix: "", label: "Fabricated Reviews" },
];

// Verifiable-only proof - no invented clients, no fake quotes (OD1 policy, 2026-12-19).
const PROOF = [
  {
    quote: "Ujrat is live, open source, and free forever - 0% gateway commission, with payments settling straight into a freelancer's UPI ID. The proof we point everyone to.",
    author: "ujrat.ninety5.in",
    role: "In-house product · Open source",
    featured: true,
  },
  {
    quote: "Titan is our offline-first Life OS PWA - built, shipped, and open-sourced by the same hands that build client work.",
    author: "titan.ninety5.in",
    role: "In-house product · Open source",
    alt: true,
  },
  {
    quote: "Every engagement starts with a free 48-hour UX and performance audit - a video teardown with prioritized fixes. No sales pitch, no commitment.",
    author: "48h",
    role: "Free audit turnaround",
  },
  {
    quote: "Response within 24 hours, weekly Loom walkthroughs, and 24/7 Figma access - the same process, on every engagement.",
    author: "24h",
    role: "Response time",
    alt: true,
  },
  {
    quote: "Concept studies are labeled as concepts. Client case studies appear only with real, client-approved results. Nothing on this page is invented.",
    author: "Labeled honestly",
    role: "Our proof policy",
  },
];

export default function TestimonialsPage() {
  return (
    <>
      <Header />
      <main className={styles.page} id="main">

        {/* ── PAGE HERO ── */}
        <div
          style={{
            background: "var(--color-white)",
            borderBottom: "4px solid var(--color-dark)",
            paddingTop: "120px",
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        >
          <div className="container" style={{ paddingTop: "3rem", paddingBottom: "4rem" }}>
            <div className={styles.sectionLabel} style={{ marginBottom: "2rem" }}>
              <span className={styles.sectionLabelLine} />
              <span className={styles.sectionLabelText}>NINETY5.IN · PROOF</span>
            </div>
            <div style={{ borderBottom: "8px solid var(--color-dark)", paddingBottom: "2.5rem", marginBottom: "3rem" }}>
              <h1
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(3.5rem, 10vw, 8rem)",
                  fontWeight: 800,
                  textTransform: "uppercase",
                  color: "var(--color-dark)",
                  lineHeight: 0.85,
                  letterSpacing: "-0.04em",
                  wordBreak: "break-word",
                }}
              >
                Proof.
              </h1>
            </div>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "1.375rem",
                fontWeight: 700,
                color: "var(--color-brand-blue)",
                maxWidth: "760px",
                lineHeight: 1.45,
                marginBottom: "2rem",
              }}
            >
              We don&apos;t publish testimonials we can&apos;t verify - and we don&apos;t invent them.
            </p>
            <div style={{ borderLeft: "4px solid var(--color-brand-orange)", paddingLeft: "1.75rem", maxWidth: "760px" }}>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "1.125rem", color: "var(--color-dark)", lineHeight: 1.8, fontWeight: 500 }}>
                Ninety5 is early in client count, so this page shows what is verifiable today: live open-source products, labeled concept studies, a free 48-hour audit, and a process you can measure. Client case studies will appear here only when they are real and client-approved.
              </p>
            </div>
          </div>
        </div>

        {/* ── STATS STRIP ── */}
        <section className={styles.statsSection}>
          <div className="container">
            <div className={styles.statsGrid}>
              {STATS.map((s) => (
                <div key={s.label} className={styles.statItem}>
                  <div className={styles.statNum}>
                    {s.num}<span>{s.suffix}</span>
                  </div>
                  <div className={styles.statLabel}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PROOF GRID ── */}
        <section className={styles.testimonialsSection}>
          <div className="container">
            <div className={styles.sectionLabel}>
              <span className={styles.sectionLabelLine} />
              <span className={styles.sectionLabelText}>VERIFIABLE PROOF</span>
            </div>
            <h2 className={styles.sectionTitle}>What We Can Show You</h2>
            <div className={styles.grid}>
              {PROOF.map((t) => (
                <div
                  key={t.author}
                  className={`${styles.card} ${t.alt ? styles.cardAlt : ""}`}
                >
                  <div className={styles.quoteIcon}>&ldquo;</div>
                  <p className={styles.quote}>{t.quote}</p>
                  <div className={styles.author}>
                    <div className={styles.authorName}>{t.author}</div>
                    <div className={styles.authorRole}>{t.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── HONESTY NOTE ── */}
        <section className={styles.logosSection}>
          <div className="container">
            <div className={styles.logosTitle}>What comes next</div>
            <div className={styles.logosGrid}>
              <div className={styles.logoItem}>
                <div className={styles.logoItemText}>Verified client case studies</div>
                <div className={styles.logoItemSub}>Published only with real numbers and client approval - never before.</div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className={styles.ctaSection}>
          <div className="container">
            <div className={styles.ctaInner}>
              <h2 className={styles.ctaTitle}>Be our first verified case study.</h2>
              <a
                href="/contact"
                className="btn btn-primary"
                id="testimonials-cta-btn"
                style={{ padding: "1.25rem 2.5rem", fontSize: "1rem", fontWeight: 800, boxShadow: "8px 8px 0 var(--color-brand-orange)" }}
              >
                Start a Project ↗
              </a>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
