import type { Metadata } from "next";
import { ProductGrid } from "@/components/ProductCard";
export const metadata: Metadata = { title: { absolute: "Automation Cookhouse | Practical AI & Automation Product Lab" }, description: "An AI and automation product lab that turns real operational problems into practical products, intelligent workflows, and measurable systems.", alternates: { canonical: "/" } };

export default function Page() {
  return (
    <main>
<section className="hero wrap"><div className="hero-copy"><div className="eyebrow">AI + automation product lab</div>
<h1>Real problems.<br/><em>Practical AI.</em><br/>Products that work.</h1>
<p>Automation Cookhouse is an AI and automation product lab where real operational problems become practical products, intelligent workflows, and measurable systems.</p><div className="actions"><a className="button primary" href="/products/">Explore the Products</a><a className="button outline" href="/build-with-us/" aria-label="Tell us about a project">Let’s Cook</a></div></div><div className="hero-panel"><div className="panel-top"><span>THE COOKHOUSE METHOD</span><span>01 / 07</span></div><div className="loop-grid"><div className="loop-step"><span>01</span><div><strong>Gather Ingredients</strong><small>Discover</small></div></div><div className="loop-step"><span>02</span><div><strong>Write the Recipe</strong><small>Design</small></div></div><div className="loop-step"><span>03</span><div><strong>Cook</strong><small>Build</small></div></div><div className="loop-step"><span>04</span><div><strong>Taste Test</strong><small>Test</small></div></div><div className="loop-step"><span>05</span><div><strong>Serve</strong><small>Ship</small></div></div><div className="loop-step"><span>06</span><div><strong>Check the Table</strong><small>Measure</small></div></div><div className="loop-step"><span>07</span><div><strong>Refine the Recipe</strong><small>Improve</small></div></div></div>
<p>Real problem <span>→</span> working product <span>→</span> better outcome</p></div></section>
<section className="section wrap">
<div className="section-head"><div className="eyebrow">WHAT WE DO</div><div>
<h2>We turn operational friction into working products.</h2>
<p>We investigate repetitive, inefficient, or disconnected processes, then decide whether software, automation, AI, or a thoughtful mix of people and technology can improve them.</p></div></div><div className="cap-grid">
<article className="cap"><span>01 / CAPABILITY</span>
<h3>AI-enabled products</h3>
<p>Practical products that use AI where it creates measurable value.</p></article>
<article className="cap"><span>02 / CAPABILITY</span>
<h3>Workflow automation</h3>
<p>Reliable connections between systems, data, APIs, business rules, and human decisions.</p></article>
<article className="cap"><span>03 / CAPABILITY</span>
<h3>Product experimentation</h3>
<p>Small prototypes that test assumptions, measure outcomes, and improve what works.</p></article></div></section>
<section className="feature-band"><div className="wrap feature-layout"><div><div className="eyebrow">FEATURED PRODUCT <span className="badge shipped">Served · Live</span></div>
<h2>AI Reputation<br/>Response Workflow</h2>
<p>An AI-enabled workflow for multi-brand service businesses to respond quickly and consistently to customer reviews while preserving human oversight for sensitive interactions.</p>
<p>Routine five-star reviews can follow an automated path. Lower-rated or sensitive reviews go through an approval queue before publication.</p><div className="tech-line">Integrated technologies <strong>OpenAI · Make.com · Google APIs · Google Sheets</strong></div><a className="text-link light" href="/case-studies/reputation-response/">View Case Study <span aria-hidden="true">↗</span></a></div><div className="feature-diagram"><div className="architecture compact"><div className="arch-row"><div>Google Business Profile</div></div><span className="arch-arrow">↓</span><div className="arch-row"><div>Make.com orchestration</div><div>OpenAI response generation</div></div><span className="arch-arrow">↓</span><div className="arch-row"><div>Classification + business rules</div></div><span className="arch-arrow">↓</span><div className="arch-row"><div>Decision router</div></div><span className="arch-arrow">↙           ↘</span><div className="arch-row branches"><div><small>LOW RISK</small>Automated publication</div><div><small>HIGH RISK</small>Sheets approval queue<br/>Human review</div></div><span className="arch-arrow">↘           ↙</span><div className="arch-row"><div>Google Business Profile</div></div><span className="arch-arrow">↓</span><div className="arch-row"><div>Monitoring + logging</div></div></div></div></div><div className="wrap"><div className="metrics"><div><strong>100%</strong><span>Review-response coverage</span></div><div><strong>Same day</strong><span>Response turnaround</span></div><div><strong>0</strong><span>Unapproved publications</span></div></div>
<p className="metrics-context">Operator-reported outcomes for the deployed workflow. <a href="/case-studies/reputation-response/">Read the context</a>.</p></div></section>
<section className="section wrap decision-story">
<div className="section-head"><div className="eyebrow">A PRODUCT DECISION</div><div>
<h2>The risk decides the route.</h2>
<p>In the review-response workflow, the same AI draft does not always get the same publishing authority.</p></div></div><div className="decision-card"><div><span>ROUTINE FEEDBACK</span><strong>Serve with guardrails</strong>
<p>A five-star review can move through an approved automated path.</p></div><div><span>SENSITIVE FEEDBACK</span><strong>Pause for a person</strong>
<p>Lower-rated or sensitive reviews wait in an approval queue before a response goes public.</p></div></div>
<blockquote className="principle">“Automate what should be automated.<br/><em>Keep humans where judgment matters.</em>”</blockquote></section>
<section className="section stone-section"><div className="wrap">
<div className="section-head"><div className="eyebrow">INSIDE THE COOKHOUSE</div><div>
<h2>A portfolio in motion.</h2>
<p>Shipped systems, active builds, and ideas under exploration. The status is part of the story.</p></div></div><ProductGrid limit={4} />
<a className="text-link" href="/products/">Explore all products <span aria-hidden="true">↗</span></a></div></section>
<section className="section wrap principles-layout"><div><div className="eyebrow">PRODUCT PRINCIPLES</div>
<h2>Useful beats<br/><em>impressive.</em></h2>
<p>Product choices are tested against what the business actually needs.</p></div>
<ol className="principles-list">
<li><span>01</span>Solve the problem first. AI second.</li>
<li><span>02</span>Humans are part of the architecture.</li>
<li><span>03</span>Measure outcomes, not demos.</li>
<li><span>04</span>Design for failure, not just success.</li>
<li><span>05</span>Ship small. Learn fast.</li>
<li><span>06</span>Complexity has to earn its place.</li></ol></section>
<section className="founder-section"><div className="wrap founder-layout"><div><div className="eyebrow">THE FOUNDER</div>
<h2>Built from the<br/>operator’s side<br/><em>of the table.</em></h2><img className="founder-portrait" src="/vernon-doku.jpeg" width="800" height="800" alt="Vernon Doku smiling in a blue suit"/></div><div className="founder-copy">
<h3>Vernon Doku, PMP, CSM</h3><span className="role">Founder &amp; Product Lead</span>
<p>Vernon is a product and technology operator with a Computer Science background and experience in enterprise software implementation, production environments, intelligent document processing, workflow automation, entrepreneurship, and AI-enabled products.</p>
<p>His work spans discovery, requirements, testing, go-live readiness, training, operational stabilization, and cross-functional delivery. Through Automation Cookhouse, he explores how software, APIs, AI, automation, and human judgment can solve practical operating problems.</p><div className="founder-links"><a className="text-link" href="/about/">More about the Cookhouse <span aria-hidden="true">↗</span></a><a className="text-link" href="https://www.linkedin.com/in/vernon-doku-pmp-csm-86a73890/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></div></div></div></section>
<section className="closing wrap"><div className="eyebrow">WORK WITH THE COOKHOUSE</div>
<h2>Bring us the problem.<br/><em>We’ll work toward the right system.</em></h2><a className="button primary" href="/build-with-us/" aria-label="Tell us about a project">Let’s Cook</a></section>
    </main>
  );
}
