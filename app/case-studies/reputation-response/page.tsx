import type { Metadata } from "next";
export const metadata: Metadata = { title: "AI Reputation Response Workflow — Case Study", description: "A risk-aware review-response workflow for multi-brand service businesses: automation for routine reviews, human approval for sensitive ones.", alternates: { canonical: "/case-studies/reputation-response/" } };

export default function Page() {
  return (
    <main><div className="case-hero"><div className="wrap"><div className="eyebrow">CASE STUDY 001 <span className="badge shipped">Served · Live</span></div>
<h1>AI Reputation<br/><em>Response Workflow</em></h1>
<p>A production workflow designed to respond to routine customer reviews while keeping sensitive public communications under human control.</p><div className="case-tags"><span>Customer operations</span><span>AI workflow automation</span><span>Human-in-the-loop</span></div></div></div><div className="wrap case-content">
<section className="case-section"><div className="case-label">01 / THE PROBLEM</div><div className="case-body">
<h2>The Problem</h2>
<p>Managing customer reviews across multiple brands created repetitive work, inconsistent response times, and a need to preserve human judgment for sensitive interactions.</p></div></section>
<section className="case-section"><div className="case-label">02 / DISCOVERY</div><div className="case-body">
<h2>Discovery</h2>
<p>The objective was more specific than “use AI to answer reviews.” The product question was:</p>
<blockquote>How can routine customer feedback be handled quickly and consistently without giving an AI system uncontrolled authority over sensitive public communications?</blockquote></div></section>
<section className="case-section"><div className="case-label">03 / REQUIREMENTS</div><div className="case-body">
<h2>Requirements</h2>
<p>The system needed to:</p>
<ul className="check-list">
<li>Monitor incoming reviews</li>
<li>Identify reviews without responses</li>
<li>Generate brand-appropriate responses</li>
<li>Distinguish routine and higher-risk interactions</li>
<li>Automatically process approved low-risk categories</li>
<li>Route sensitive categories to humans</li>
<li>Maintain an approval record</li>
<li>Publish approved responses</li>
<li>Operate across multiple brands</li></ul></div></section>
<section className="case-section"><div className="case-label">04 / ARCHITECTURE</div><div className="case-body">
<h2>Architecture</h2>
<p>Deterministic business rules, generative AI, automation, and human judgment work together. OpenAI, Make.com, and Google tools are integrated technologies in this solution.</p><div className="architecture "><div className="arch-row"><div>Google Business Profile</div></div><span className="arch-arrow">↓</span><div className="arch-row"><div>Make.com orchestration</div><div>OpenAI response generation</div></div><span className="arch-arrow">↓</span><div className="arch-row"><div>Classification + business rules</div></div><span className="arch-arrow">↓</span><div className="arch-row"><div>Decision router</div></div><span className="arch-arrow">↙           ↘</span><div className="arch-row branches"><div><small>LOW RISK</small>Automated publication</div><div><small>HIGH RISK</small>Sheets approval queue<br/>Human review</div></div><span className="arch-arrow">↘           ↙</span><div className="arch-row"><div>Google Business Profile</div></div><span className="arch-arrow">↓</span><div className="arch-row"><div>Monitoring + logging</div></div></div></div></section>
<section className="case-section"><div className="case-label">05 / HUMAN-IN-THE-LOOP DESIGN</div><div className="case-body">
<h2>Human-in-the-loop design</h2>
<p>Not every interaction carries the same risk. Routine positive feedback can move through a highly automated path. Lower-rated, unusual, or potentially sensitive reviews route to a person before anything becomes public.</p>
<p>Human approval is part of the product architecture, with an approval record and a controlled publication step.</p><div className="decision-card"><div><span>LOW RISK</span><strong>Automate routine responses</strong>
<p>Five-star reviews can be generated and published through the approved path.</p></div><div><span>HIGH RISK</span><strong>Pause for human judgment</strong>
<p>Lower-rated and sensitive reviews enter an approval queue before publication.</p></div></div></div></section>
<section className="case-section"><div className="case-label">06 / OUTCOMES</div><div className="case-body">
<h2>Outcomes</h2><div className="metrics"><div><strong>100%</strong><span>Review-response coverage</span></div><div><strong>Same day</strong><span>Response turnaround</span></div><div><strong>0</strong><span>Unapproved publications</span></div></div>
<p className="metrics-context">These are operator-reported outcomes for the deployed multi-brand workflow. The measurement period and total review count are not published here.</p></div></section>
<section className="case-section"><div className="case-label">07 / WHAT WE LEARNED</div><div className="case-body">
<h2>What we learned</h2>
<ul className="lesson-list">
<li><span>01</span>Automation level should reflect risk.</li>
<li><span>02</span>Human oversight can be designed into a workflow from the start.</li>
<li><span>03</span>Operational AI requires monitoring and exception handling.</li>
<li><span>04</span>Success is measured by business outcomes, not model output alone.</li>
<li><span>05</span>Production systems demand different thinking from demos.</li></ul></div></section>
<section className="case-section"><div className="case-label">08 / NEXT ITERATION</div><div className="case-body">
<h2>Next iteration</h2>
<p>Future opportunities include analytics, improved evaluation, centralized multi-brand controls, broader exception handling, and response-quality measurement. These are directions for exploration, not deployed capabilities.</p></div></section></div>
<section className="closing wrap"><div className="eyebrow">HAVE A SIMILAR CHALLENGE?</div>
<h2>Start with the friction.<br/><em>Then design the system.</em></h2><a className="button primary" href="/build-with-us/">Build With Us</a></section>
    </main>
  );
}
