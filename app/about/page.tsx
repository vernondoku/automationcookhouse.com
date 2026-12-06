import type { Metadata } from "next";
export const metadata: Metadata = { title: "About", description: "Automation Cookhouse is run by Vernon Doku, PMP, CSM — a product and technology operator who builds from the operator's side of the table.", alternates: { canonical: "/about/" } };

export default function Page() {
  return (
    <main><div className="about-hero"><div className="wrap"><div className="eyebrow">ABOUT THE COOKHOUSE</div>
<h1>Most useful products<br/>don’t begin with technology.<br/><em>They begin with friction.</em></h1></div></div><div className="wrap about-content"><div className="about-story"><span>THE STARTING POINT</span><div>
<p className="lead">A repetitive task. A broken handoff. A missed customer. A slow process. A decision being made hundreds of times.</p>
<p>Automation Cookhouse exists to investigate those problems and determine whether a better system can be built. The Cookhouse brings product thinking and business operations together with automation, artificial intelligence, APIs, integrations, human-centered controls, and measurement.</p></div></div><div className="about-story"><span>THE PHILOSOPHY</span><div>
<h2>Choose the right work for people and machines.</h2>
<p>We are not trying to remove humans from every process. We determine what machines should handle, what people should handle, and how the two can work together effectively.</p>
<p>The work moves from discovery and design through building, testing, deployment, measurement, and improvement. Each stage should make the next decision clearer.</p></div></div><div className="about-story"><span>FOUNDER</span><div className="about-founder"><img src="/vernon-doku.jpeg" width="800" height="800" alt="Vernon Doku smiling in a blue suit"/><div>
<h2>Vernon Doku, PMP, CSM</h2>
<p className="role">Founder &amp; Product Lead</p>
<p>Vernon has a Computer Science background and experience across enterprise technology implementations, intelligent document processing, production operations, workflow automation, and entrepreneurship. He has led discovery, requirements, implementation, testing, go-live readiness, training, stabilization, and cross-functional delivery.</p>
<p>Automation Cookhouse brings that operator perspective to AI-enabled products and workflows.</p><div className="founder-links"><a className="text-link" href="/build-with-us/">Start a conversation <span aria-hidden="true">↗</span></a><a className="text-link" href="https://www.linkedin.com/in/vernon-doku-pmp-csm-86a73890/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></div></div></div></div></div>
    </main>
  );
}
