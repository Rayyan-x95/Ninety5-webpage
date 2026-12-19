"use client";

import { useReveal } from "@/hooks/useReveal";
import styles from "./Testimonials.module.css";

// Verifiable-only proof (marketing plan OD1 policy): no fabricated testimonials,
// no invented client names. Everything here is checkable on a live surface.
const PROOF = [
  {
    id: "p1",
    name: "ujrat.ninety5.in",
    role: "In-house product · Open source",
    quote: "Ujrat is live, open source, and free forever — 0% gateway commission, with payments settling straight into a freelancer's UPI ID. The proof we point everyone to.",
    color: "#2D80C3",
    featured: true,
  },
  {
    id: "p2",
    name: "titan.ninety5.in",
    role: "In-house product · Open source",
    quote: "Titan is our offline-first Life OS PWA — built, shipped, and open-sourced by the same hands that build client work.",
    color: "#7C3AED",
    alt: true,
  },
  {
    id: "p3",
    name: "48h",
    role: "Free audit turnaround",
    quote: "Every engagement starts with a free 48-hour UX and performance audit — a video teardown with prioritized fixes. No sales pitch, no commitment.",
    color: "#059669",
  },
  {
    id: "p4",
    name: "24h",
    role: "Response time",
    quote: "Response within 24 hours, weekly Loom walkthroughs, and 24/7 Figma access — the same process, on every engagement.",
    color: "#D97706",
    alt: true,
  },
  {
    id: "p5",
    name: "Labeled honestly",
    role: "Our proof policy",
    quote: "Concept studies are labeled as concepts. Client case studies appear only with real, client-approved results. Nothing on this site is invented.",
    color: "#DC2626",
  },
];

export default function Testimonials() {
  const ref = useReveal<HTMLElement>(0.06);

  const featured = PROOF.find((t) => t.featured)!;
  const rest = PROOF.filter((t) => !t.featured);

  return (
    <section ref={ref} className={styles.section} id="testimonials">
      <div className="container">

        {/* Header */}
        <div className={`reveal ${styles.header}`}>
          <div>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              <span className={styles.eyebrowText}>PROOF, NOT PROMISES</span>
            </div>
            <h2 className={styles.title}>What We Can Show You{"\n"}Today.</h2>
          </div>
          <p className={styles.sub}>
            We&apos;re early in client count, and we label everything honestly:
            concept work is labeled concept, in-house products are live and open
            source, and every claim here is verifiable.
          </p>
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {/* Featured */}
          <div className={`reveal ${styles.card} ${styles.cardFeatured}`} id={`proof-${featured.id}`}>
            <div>
              <div className={styles.quoteIcon}>&ldquo;</div>
              <p className={styles.quote}>{featured.quote}</p>
            </div>
            <div className={styles.author}>
              <div className={styles.avatar} style={{ background: featured.color }} aria-hidden="true">
                {featured.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className={styles.name}>{featured.name}</div>
                <div className={styles.meta}>{featured.role}</div>
              </div>
            </div>
          </div>

          {/* Rest */}
          {rest.map((t, i) => (
            <div
              key={t.id}
              className={`reveal reveal-delay-${(i % 3) + 1} ${styles.card} ${t.alt ? styles.cardAlt : ""}`}
              id={`proof-${t.id}`}
            >
              <div className={styles.quoteIcon}>&ldquo;</div>
              <p className={styles.quote}>{t.quote}</p>
              <div className={styles.author}>
                <div className={styles.avatar} style={{ background: t.color }} aria-hidden="true">
                  {t.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.meta}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
