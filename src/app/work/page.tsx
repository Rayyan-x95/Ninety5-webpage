import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import styles from "./page.module.css";
import { PROJECTS } from "@/data/projects";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Selected Work & Case Studies",
  description:
    "A curated archive of our most impactful digital products, design systems, and web applications - from SaaS platforms to high-converting brand identities.",
  alternates: {
    canonical: "https://www.ninety5.in/work",
  },
  openGraph: {
    title: "Selected Work & Case Studies",
    description:
      "A curated archive of our most impactful digital products, design systems, and web applications.",
    url: "https://www.ninety5.in/work",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1024, height: 682, alt: "Ninety5 Studio Selected Work" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Selected Work & Case Studies",
    description:
      "A curated archive of our most impactful digital products, design systems, and web applications.",
    images: ["/og-image.jpg"],
  },
};


const DELIVERABLES = [
  { title: "Case Studies", sub: "Full write-ups" },
  { title: "Live Links", sub: "Deployed products" },
  { title: "Metrics", sub: "Measurable outcomes" },
  { title: "References", sub: "Client contacts" },
  { title: "Archives", sub: "Design files" },
];

export default function WorkPage() {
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
              <span className={styles.sectionLabelText}>NINETY5.IN · WORK</span>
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
                Selected Work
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
              A curated archive of our most impactful digital products and brand systems.
            </p>
            <div style={{ borderLeft: "4px solid var(--color-brand-orange)", paddingLeft: "1.75rem", maxWidth: "760px" }}>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "1.125rem", color: "var(--color-dark)", lineHeight: 1.8, fontWeight: 500 }}>
                Talk is cheap. Execution is everything. Below is a curated selection of our finest work - from complex enterprise software to highly disruptive consumer branding. Every build ships through our{" "}
                <a href="/services" style={{ color: "var(--color-brand-blue)", textDecoration: "underline", fontWeight: 700 }}>
                  design and engineering services
                </a>
                , and our own open-source products (Ujrat, Titan) are documented on the{" "}
                <a href="/products" style={{ color: "var(--color-brand-blue)", textDecoration: "underline", fontWeight: 700 }}>
                  products page
                </a>
                . Want to know what a build like this costs? Start with a free{" "}
                <a href="/audit" style={{ color: "var(--color-brand-blue)", textDecoration: "underline", fontWeight: 700 }}>
                  48-hour audit
                </a>
                .
              </p>
            </div>
          </div>
        </div>

        {/* ── PROJECT GRID ── */}
        <section className={styles.projectsSection}>
          <div className="container">
            <div className={styles.sectionLabel}>
              <span className={styles.sectionLabelLine} />
              <span className={styles.sectionLabelText}>CASE STUDIES</span>
            </div>
            <h2 className={styles.sectionTitle}>Featured Projects</h2>
            <div className={styles.projectGrid}>
              {PROJECTS.map((p, i) => (
                <div
                  key={p.id}
                  className={`${styles.projectCard} ${i % 2 !== 0 ? styles.projectCardAlt : ""}`}
                >
                  <div className={styles.projectVisual} style={{ background: p.color }}>
                    <span className={styles.projectNum}>0{i + 1}</span>
                    <div className={styles.projectMetric}>
                      <span className={styles.projectMetricVal}>{p.metric}</span>
                      <span className={styles.projectMetricLabel}>{p.metricLabel}</span>
                    </div>
                  </div>
                  <div className={styles.projectBody}>
                    <div className={styles.projectTags}>
                      <span className={styles.projectTag}>{p.category}</span>
                      <span className={`${styles.projectTag} ${styles.projectTagBlue}`}>Built in {p.year}</span>
                    </div>
                    <h3 className={styles.projectTitle}>{p.title}</h3>
                    <p className={styles.projectDesc}>{p.description}</p>
                    <a href={`/work/${p.id}`} className={styles.projectLink}>
                      View Case Study ↗
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── DELIVERABLES ── */}
        <section className={styles.deliverablesSection}>
          <div className="container">
            <h2 className={styles.deliverablesTitle}>What You Get</h2>
            <div className={styles.deliverablesGrid}>
              {DELIVERABLES.map((d) => (
                <div key={d.title} className={styles.deliverableItem}>
                  <div className={styles.deliverableItemTitle}>{d.title}</div>
                  <div className={styles.deliverableItemSub}>{d.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className={styles.ctaSection}>
          <div className="container">
            <div className={styles.ctaInner}>
              <h2 className={styles.ctaTitle}>Ready to dominate?</h2>
              <a
                href="/contact"
                className="btn btn-primary"
                id="work-cta-btn"
                style={{
                  padding: "1.25rem 2.5rem",
                  fontSize: "1rem",
                  fontWeight: 800,
                  boxShadow: "8px 8px 0 var(--color-brand-orange)",
                }}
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
