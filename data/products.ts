export type Status = "shipped" | "lab" | "experimental";
export const statusLabel: Record<Status, string> = { shipped: "Served · Live", lab: "On the Stove", experimental: "Test Kitchen" };

export type Product = {
  slug?: string; // case study slug under /case-studies/
  area: string;
  status: Status;
  title: string;
  blurb: string;
  problem: string;
  technology: string;
  outcome: string;
};

// Every outcome here is measured, not estimated. If there is no production result, say so.
export const products: Product[] = [
  {
    slug: "reputation-response",
    area: "Customer operations", status: "shipped",
    title: "AI Reputation Response Workflow",
    blurb: "A risk-aware response workflow that combines automation with human approval for sensitive public interactions.",
    problem: "Review management across multiple brands",
    technology: "OpenAI · Make.com · Google APIs · Google Sheets",
    outcome: "Review-response coverage and same-day turnaround; human approval on higher-risk paths.",
  },
  {
    slug: "web-platform-migration",
    area: "Web platform & growth systems", status: "shipped",
    title: "Multi-Brand Web Platform Migration",
    blurb: "Four sites moved off WordPress and no-code builders onto static Next.js on Vercel — built with an AI coding agent under operator direction, with every production change human-approved.",
    problem: "Slow, costly, hacked, or vendor-locked websites across four brands",
    technology: "Next.js · Vercel · Claude Code · GTM / GA4 · Google Search Console · MoeGo",
    outcome: "Mobile Lighthouse 46 → 100 on the flagship site; daily search impressions ~500 → 8–12K; four brands on one build pattern.",
  },
  {
    slug: "local-search-diagnostics",
    area: "Growth operations", status: "shipped",
    title: "Local Search Diagnostics",
    blurb: "Finding out why a 780-review salon was invisible on Google Maps — and fixing the cause instead of buying more reviews.",
    problem: "Strong business, weak Maps ranking, no clear reason why",
    technology: "Google Search Console · Google Business Profile · Lighthouse · Claude Code (browser automation)",
    outcome: "Root cause found in one session: two profiles filtering each other. Profiles separated, site titles aligned. Ranking change: measurement window open.",
  },
  {
    slug: "content-engine",
    area: "Content operations", status: "shipped",
    title: "Content Engine",
    blurb: "Eight weeks of social posts for a grooming brand, built from the business's own photos and facts, with a hard rule against claims that can't be verified.",
    problem: "Fragmented content planning and production; no bandwidth to post consistently",
    technology: "Python (Pillow) tile generator · Munch Studio scheduler · Claude Code (browser automation) · GitHub",
    outcome: "34 posts scheduled across Instagram and Facebook in two working sessions; zero stock imagery; every caption fact-checked against the business's own data.",
  },
  {
    area: "Productized service", status: "lab",
    title: "No Drop Media",
    blurb: "The Cookhouse method packaged as a fixed-price audit for independent service businesses: find where leads drop, fix the costliest gap first.",
    problem: "Service businesses lose leads after they arrive, not before",
    technology: "Next.js · Vercel · HubSpot · the Cookhouse playbook",
    outcome: "Site live at nodropmedia.com (Lighthouse 98 mobile / 100 desktop). First client audits not yet reported.",
  },
  {
    area: "Growth operations", status: "experimental",
    title: "AI Lead Conversion & Reactivation",
    blurb: "Investigating how timely follow-up and appropriate automation can support customer conversations.",
    problem: "Leads that stall or go unanswered",
    technology: "Experiment in progress",
    outcome: "No production outcome reported.",
  },
];
