import type { Metadata } from "next";
export const metadata: Metadata = { title: "Case Studies", description: "Production systems, the decisions behind them, and the outcomes we can report.", alternates: { canonical: "/case-studies/" } };

export default function Page() {
  return (
    <main><div className="case-hero"><div className="wrap"><div className="eyebrow">CASE STUDIES</div>
<h1>Work that made it<br/><em>to the table.</em></h1>
<p>Production systems, the decisions behind them, and the outcomes we can report.</p></div></div>
<section className="section wrap case-index-grid" aria-label="Case studies">
<article className="case-index-card"><div className="eyebrow">CASE STUDY 001 <span className="badge shipped">Served · Live</span></div>
<h2>AI Reputation Response Workflow</h2>
<p>A production workflow designed to respond to routine customer reviews while keeping sensitive public communications under human control.</p><div className="case-index-tags"><span>Customer operations</span><span>AI workflow automation</span><span>Human-in-the-loop</span></div><a className="text-link" href="/case-studies/reputation-response/">Read the case study <span aria-hidden="true">↗</span></a></article>
<article className="case-index-card"><div className="eyebrow">CASE STUDY 002 <span className="badge shipped">Served · Live</span></div>
<h2>Multi-Brand Web Platform Migration</h2>
<p>Pet Rinse Repeat, Jog Dat Dog, Here Kitty and No Drop Media moved off WordPress and no-code builders onto static, measurable sites. Automation Cookhouse directed an AI coding agent through the build; the brand&#x27;s own team approved every change that touched customers, bookings, or money.</p><div className="case-index-tags"><span>Web platform</span><span>AI-assisted engineering</span><span>Human-in-the-loop</span></div><a className="text-link" href="/case-studies/web-platform-migration/">Read the case study <span aria-hidden="true">↗</span></a></article>
<article className="case-index-card"><div className="eyebrow">CASE STUDY 003 <span className="badge shipped">Served · Live</span></div>
<h2>Local Search Diagnostics</h2>
<p>A 780-review salon was missing from Google Maps for its main search term while its 41-review sibling profile ranked. The cause was a duplicate filter, not a review gap — found and fixed in one session.</p><div className="case-index-tags"><span>Growth operations</span><span>Google Business Profile</span><span>Search Console</span></div><a className="text-link" href="/case-studies/local-search-diagnostics/">Read the case study <span aria-hidden="true">↗</span></a></article>
<article className="case-index-card"><div className="eyebrow">CASE STUDY 004 <span className="badge shipped">Served · Live</span></div>
<h2>Content Engine</h2>
<p>Thirty-four Instagram and Facebook posts scheduled eight weeks out, built from the brand&#x27;s own photos and pricing data by an agent operating the scheduler, with a hard rule against claims the photo can&#x27;t back up.</p><div className="case-index-tags"><span>Content operations</span><span>Browser automation</span><span>Human-in-the-loop</span></div><a className="text-link" href="/case-studies/content-engine/">Read the case study <span aria-hidden="true">↗</span></a></article></section>
    </main>
  );
}
