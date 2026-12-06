import type { Metadata } from "next";
export const metadata: Metadata = { title: "Multi-Brand Web Platform Migration — Case Study", description: "Pet-service WordPress sites rebuilt as static Next.js on Vercel by an AI coding agent under operator direction. Faster, more secure, measured.", alternates: { canonical: "/case-studies/web-platform-migration/" } };

export default function Page() {
  return (
    <main><div className="case-hero"><div className="wrap"><div className="eyebrow">CASE STUDY 002 <span className="badge shipped">Served · Live</span></div>
<h1>Multi-Brand<br/><em>Web Platform Migration</em></h1>
<p>Pet Rinse Repeat and Jog Dat Dog moved off aging WordPress onto static, measurable sites; Here Kitty and No Drop Media followed on the same pattern. Automation Cookhouse directed an AI coding agent through the build; the brand&#x27;s own team approved every change that touched customers, bookings, or money.</p><div className="case-tags"><span>Web platform</span><span>AI-assisted engineering</span><span>Human-in-the-loop</span></div></div></div><div className="wrap case-content">
<section className="case-section"><div className="case-label">01 / THE PROBLEM</div><div className="case-body">
<h2>The Problem</h2>
<p>Two brands, two broken sites. <a href="https://petrinserepeat.com/">Pet Rinse Repeat</a> (mobile and salon grooming) ran on a WordPress install that scored 46 on mobile PageSpeed, took 17.7 seconds to paint its main content, and shipped 14 MB per page — on a site whose customers book from their phones. <a href="https://jogdatdog.com/">Jog Dat Dog</a> (dog fitness) ran on a WordPress install that had been compromised: roughly 14,000 spam URLs had been injected into Google&#x27;s index under the brand&#x27;s domain.</p>
<p>Both sites were expensive to host, slow to change, and impossible to measure. Nobody could say how many visitors clicked &quot;book.&quot;</p></div></section>
<section className="case-section"><div className="case-label">02 / DISCOVERY</div><div className="case-body">
<h2>Discovery</h2>
<p>The product question was not &quot;rebuild the websites.&quot; It was:</p>
<blockquote>How can a small multi-brand operator get fast, secure, measurable sites — and keep them that way — without a web agency on retainer?</blockquote>
<p>That reframed the work from a design project into a systems project: static hosting that cannot be hacked the way WordPress can, content generated from data instead of hand-built pages, and analytics wired to the booking platform the business already runs on.</p></div></section>
<section className="case-section"><div className="case-label">03 / REQUIREMENTS</div><div className="case-body">
<h2>Requirements</h2>
<p>The system needed to:</p>
<ul className="check-list">
<li>Load fast on a phone over cellular</li>
<li>Have no server-side attack surface</li>
<li>Keep every real review, photo, and business fact — and invent none</li>
<li>Generate a page for each of 33 service-area cities from structured data</li>
<li>Keep booking inside the existing MoeGo platform (link out, no iframe)</li>
<li>Measure booking clicks and phone calls, not just page views</li>
<li>Cut over DNS with zero email downtime</li>
<li>Purge the spam URLs from Google&#x27;s index and make sure they stay gone</li>
<li>Be editable by the operator, not only by a developer</li></ul></div></section>
<section className="case-section"><div className="case-label">04 / ARCHITECTURE</div><div className="case-body">
<h2>Architecture</h2>
<p>Static Next.js sites, exported to plain HTML and served from Vercel&#x27;s edge. Content lives in typed data files (services, pricing rules, reviews, 33 city records with verified landmarks) and pages are generated from them at build time. Images are pre-sized to WebP variants. Google Tag Manager fires custom events on booking and call clicks and follows the user onto the MoeGo booking domain.</p><div className="platform-architecture" aria-label="Web platform architecture"><div>GitHub repo</div><span aria-hidden="true">↓</span><div>Next.js static export <small>(Tailwind, typed data files)</small></div><span aria-hidden="true">↓</span><div>Vercel edge hosting · Namecheap DNS</div><span aria-hidden="true">↓</span><div>GTM → GA4 <small>(booking_funnel_entry · phone_click · moego_booking_submitted)</small></div><span aria-hidden="true">↓</span><div>MoeGo online booking <small>(link-out, three storefronts)</small></div></div></div></section>
<section className="case-section"><div className="case-label">05 / HUMAN-IN-THE-LOOP DESIGN</div><div className="case-body">
<h2>Human-in-the-loop design</h2>
<p>Three roles, clearly split. Automation Cookhouse (Vernon Doku) directed the build: scope, priorities, standing rules, and go/no-go on every production change. Claude Code, an AI coding agent, did the execution: it wrote the code, ran the audits, verified landmark data, drafted content, and operated the browser for DNS and booking-platform configuration. Amy, the brand&#x27;s operations lead, held final approval on anything a customer would see or pay for. No agency, no contracted developer.</p><div className="decision-card"><div><span>LOW RISK — AGENT RUNS IT</span>
<p>Code, builds, image processing, Lighthouse audits, draft copy, data verification, read-only checks of analytics and booking dashboards.</p></div><div><span>HIGH RISK — HUMAN APPROVES</span>
<p>Anything customers see as a promise (pricing, policies, hours), anything that touches the booking or payment platform, DNS cutover, Google Business Profile changes, and every published blog post (groomer review before publish).</p></div></div>
<p>Standing rules the agent could not override: never fabricate reviews, testimonials, or business statistics; never change pricing without approval; never use unlicensed stock imagery; keep the owner&#x27;s unrenewed certification off the site until renewed.</p></div></section>
<section className="case-section"><div className="case-label">06 / OUTCOMES</div><div className="case-body">
<h2>Outcomes</h2><div className="metrics platform-metrics"><div><strong>46 → 100</strong><span>Mobile Lighthouse performance, Pet Rinse Repeat (Dec 2026, after deferring tag-manager load)</span></div><div><strong>14 MB → &lt; 1 MB</strong><span>Homepage weight</span></div><div><strong>0</strong><span>Server-side attack surface (static export, no CMS)</span></div><div><strong>~500 → 8–12K</strong><span>Daily Google search impressions, before vs. after cutover (Search Console)</span></div><div><strong>4</strong><span>Brands on one build pattern: Pet Rinse Repeat, Jog Dat Dog, Here Kitty, No Drop Media</span></div><div><strong>33</strong><span>Service-area pages generated from data, each with verified local landmarks</span></div></div>
<p className="metrics-context">Operator-measured as of December 2026, one month after cutover. Impressions are from Google Search Console; performance scores from Lighthouse run against the live site. Booking-conversion changes are not published; that window is still open.</p></div></section>
<section className="case-section"><div className="case-label">07 / WHAT WE LEARNED</div><div className="case-body">
<h2>What we learned</h2>
<ul className="lesson-list">
<li><span>01</span><div><strong>The agent is fast; the approvals are the product.</strong> Speed came from letting the agent run the low-risk work unattended. Trust came from the brand&#x27;s own people approving every customer-facing change. That split — Cookhouse directs, agent executes, operator approves — is the service.</div></li>
<li><span>02</span><div><strong>Data-first pages scale; hand-built pages don&#x27;t.</strong> Thirty-three city pages took one template and one data file.</div></li>
<li><span>03</span><div><strong>“Don&#x27;t make things up” has to be a hard rule, not a preference.</strong> The agent was repeatedly tempted to fill gaps with plausible copy. Explicit prohibitions on invented reviews, stats, and credentials held the line.</div></li>
<li><span>04</span><div><strong>Static hosting is a security decision.</strong> The hacked WordPress site was not fixed; it was replaced with something that cannot be hacked the same way.</div></li>
<li><span>05</span><div><strong>Measurement has to follow the customer across domains.</strong> A booking click on the site means nothing unless you can see whether it became a booking on the platform.</div></li></ul></div></section>
<section className="case-section"><div className="case-label">08 / NEXT ITERATION</div><div className="case-body">
<h2>Next iteration</h2>
<p>Future directions include a reliable server-side booking-completion signal from MoeGo (the current page-view signal is being validated), automated weekly Search Console and analytics reports, — the build pattern has since been extended to Here Kitty and No Drop Media. The remaining items are directions for exploration, not deployed capabilities.</p></div></section></div>
<section className="closing wrap"><div className="eyebrow">HAVE A SIMILAR CHALLENGE?</div>
<h2>Start with the friction.<br/><em>Then design the system.</em></h2><a className="button primary" href="/build-with-us/">Build With Us</a></section>
    </main>
  );
}
