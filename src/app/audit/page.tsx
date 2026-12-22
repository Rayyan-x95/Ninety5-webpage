import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AuditClient from "./AuditClient";
import { AUDIT_FAQS } from "./auditFaqs";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free 48-Hour UX & Performance Audit",
  description:
    "Get a free 48-hour UX teardown: UI hierarchy flaws, drop-off points, and Core Web Vitals bottlenecks - delivered as a bespoke video breakdown. No sales pitch.",
  alternates: {
    canonical: "https://www.ninety5.in/audit",
  },
  openGraph: {
    title: "Free 48-Hour UX & Performance Audit | Ninety5 Studio",
    description:
      "Send us your URL. Get a 5-minute video teardown of your UX friction, design debt, and speed bottlenecks within 48 hours.",
    url: "https://www.ninety5.in/audit",
    type: "website",
  },
};

const auditSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://www.ninety5.in/audit#service",
      name: "Free 48-Hour UX & Performance Audit",
      serviceType: "UX Audit",
      description:
        "A bespoke 5-minute video teardown of your website's UX friction, design debt, and Core Web Vitals bottlenecks, delivered within 48 hours.",
      provider: { "@id": "https://www.ninety5.in/#organization" },
      areaServed: [
        { "@type": "Country", name: "India" },
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "United Kingdom" },
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "Country", name: "Singapore" },
      ],
      offers: {
        "@type": "Offer",
        price: 0,
        priceCurrency: "INR",
        description: "Free - no sales pitch",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.ninety5.in/audit#faq",
      mainEntity: AUDIT_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ],
};

export default function AuditPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(auditSchema) }}
      />
      <Header />
      <AuditClient />
      <Footer />
    </>
  );
}
