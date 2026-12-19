// Single source of truth for the audit page FAQ — drives both the rendered
// accordion (AuditClient) and the FAQPage JSON-LD (page.tsx). Edit here, never fork.
export const AUDIT_FAQS = [
  {
    q: "What exactly does the free audit cover?",
    a: "A bespoke 5-minute video breakdown of your website: UI hierarchy flaws, user drop-off points, and Core Web Vitals speed bottlenecks — plus a prioritized list of fixes you can action with or without us.",
  },
  {
    q: "How fast do I get it?",
    a: "Within 48 hours of receiving your website URL. Most audits are delivered in under 24 hours.",
  },
  {
    q: "What do you need from me?",
    a: "Just your website URL (or a Figma link) and a couple of lines about your goals. No calls, no commitment.",
  },
  {
    q: "Is there a sales pitch attached?",
    a: "No. The audit is free and yours to keep. If you later want Ninety5 to execute the fixes, we'll send a transparent, milestone-based quote within 24 hours — never before.",
  },
];
