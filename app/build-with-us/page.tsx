import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
export const metadata: Metadata = { title: "Build With Us", description: "Tell us about the workflow, bottleneck, repetitive process, or product idea you're trying to improve.", alternates: { canonical: "/build-with-us/" } };

export default function Page() {
  return (
    <main><div className="wrap contact-layout"><div className="contact-intro"><div className="eyebrow">BUILD WITH US</div>
<h1>Got a problem<br/><em>worth cooking?</em></h1>
<p>Tell us about the workflow, bottleneck, repetitive process, or product idea you’re trying to improve.</p>
<p>We care more about understanding the problem than forcing AI into the solution.</p><div className="contact-aside"><span>GOOD STARTING POINTS</span>
<ul>
<li>A process your team repeats constantly</li>
<li>Disconnected tools or awkward handoffs</li>
<li>A decision that needs better information</li>
<li>An idea you want to test before scaling</li></ul></div><div className="contact-aside"><span>WHAT HAPPENS NEXT</span>
<p>We’ll read your note and reply to learn more about the problem, who it affects, and what success would look like. If there’s a fit, we can explore a small first step before discussing a larger build.</p></div></div><div className="contact-form-wrap"><div className="form-heading"><span>PROJECT INQUIRY / 01</span>
<p>Tell us what is happening now and what better would look like.</p></div><ContactForm /></div></div>
    </main>
  );
}
