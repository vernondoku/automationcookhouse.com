import type { Metadata } from "next";
export const metadata: Metadata = { title: "The Cookhouse Method", description: "How Automation Cookhouse works: discover, design, build, test, ship, measure, improve.", alternates: { canonical: "/cookhouse/" } };

export default function Page() {
  return (
    <main><div className="page-intro wrap"><div className="eyebrow">THE COOKHOUSE / WORK IN PROGRESS</div>
<h1>Ideas on the stove.<br/><em>Lessons at the table.</em></h1>
<p>Experiments, prototypes, architecture explorations, and lessons from things being built. Status reflects where the work stands today.</p></div><div className="wrap lab-grid">
<section className="lab-block"><div className="lab-index">01 / ACTIVE BUILD</div><span className="badge lab">On the Stove</span>
<h2>Content Engine</h2>
<p>Exploring how content planning, production, human review, and publishing can become a repeatable workflow.</p><span className="lab-foot">Product hypothesis and workflow design in progress</span></section>
<section className="lab-block"><div className="lab-index">02 / EXPLORATION</div><span className="badge experimental">Test Kitchen</span>
<h2>AI Lead Conversion &amp; Reactivation</h2>
<p>Investigating whether timely, well-governed follow-up can improve conversations with new and dormant leads.</p><span className="lab-foot">No outcome reported yet</span></section>
<section className="lab-block"><div className="lab-index">03 / IN PRODUCTION</div><span className="badge shipped">Served · Live</span>
<h2>AI Reputation Response Workflow</h2>
<p>Risk-aware routing for multi-brand customer review responses, with approval for higher-risk interactions.</p><a className="text-link" href="/case-studies/">Read the case study <span aria-hidden="true">↗</span></a></section>
<section className="lab-block lessons"><div className="lab-index">04 / LESSONS LEARNED</div>
<h2>Controls are a product decision.</h2>
<p>The review-response workflow shows why automation should reflect the risk of each decision. A human approval step can be designed as a core part of the system rather than added only after something goes wrong.</p><a className="text-link" href="/case-studies/">See the architecture <span aria-hidden="true">↗</span></a></section></div>
    </main>
  );
}
