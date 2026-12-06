import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Content Engine — Case Study",
  description: "Eight weeks of Instagram and Facebook posts for a grooming brand, built from the business's own photos and facts, with a hard rule against unverifiable claims.",
  alternates: { canonical: "/case-studies/content-engine/" },
};

export default function Page() {
  return (
    <main>
      <div className="case-hero"><div className="wrap">
        <div className="eyebrow">CASE STUDY 004 <span className="badge shipped">Served · Live</span></div>
        <h1>Content<br /><em>Engine</em></h1>
        <p>A grooming business with great photos and no time to post. Thirty-four posts across Instagram and Facebook, scheduled eight weeks out, built from the brand’s own media and its own pricing data — in two working sessions.</p>
        <div className="case-tags"><span>Content operations</span><span>Browser automation</span><span>Human-in-the-loop</span></div>
      </div></div>

      <div className="wrap case-content">
        <section className="case-section"><div className="case-label">01 / THE PROBLEM</div><div className="case-body">
          <h2>The Problem</h2>
          <p><a href="https://petrinserepeat.com/">Pet Rinse Repeat</a> produces dozens of good before-and-after photos a week. Almost none of them reached Instagram or Facebook, because posting takes a person, a caption, and a decision — and the person was grooming dogs. The brand had 3,200 Facebook followers and an inconsistent feed.</p>
          <p>The owner had trialed an AI social tool. Its auto-generated drafts were rejected on sight: generic captions, stock-looking imagery, and claims about the business that weren’t true.</p>
        </div></section>

        <section className="case-section"><div className="case-label">02 / DISCOVERY</div><div className="case-body">
          <h2>Discovery</h2>
          <blockquote>The bottleneck was never ideas. It was turning real photos into finished posts without inventing anything.</blockquote>
          <p>That ruled out “let the AI write it” and ruled in a pipeline: real photos in, branded tiles out, captions sourced from the business’s actual price list and policies, a human look at every tile, and a scheduler the owner could see.</p>
        </div></section>

        <section className="case-section"><div className="case-label">03 / REQUIREMENTS</div><div className="case-body">
          <h2>Requirements</h2>
          <ul className="check-list">
            <li>Only the business’s own photos — no stock, no AI imagery presented as real</li>
            <li>No claim in a caption that can’t be verified (no “nails trimmed” unless the photo shows it)</li>
            <li>Prices and policies pulled from the same data file that runs the website</li>
            <li>Keep the owner out of the photos</li>
            <li>Four posts a week, mixed across the van, the salon, and the sister cat-grooming brand</li>
            <li>Every post visible on a calendar the owner can inspect and veto</li>
          </ul>
        </div></section>

        <section className="case-section"><div className="case-label">04 / ARCHITECTURE</div><div className="case-body">
          <h2>Architecture</h2>
          <p>Photos arrive in the scheduler’s media library. A small Python generator lays each one into a branded 1080×1350 tile with a headline panel, in the brand’s typeface and colors. A plan file holds date, time, photo, headline, and caption for each post; captions are written against the site’s pricing and policy data so numbers stay correct when they change. An AI coding agent operates the scheduler’s web interface to upload tiles, set captions, pick platforms, and schedule — and verifies the calendar afterward.</p>
          <div className="platform-architecture" aria-label="Content engine architecture">
            <div>Groomer photo uploads <small>(the business’s own media library)</small></div><span aria-hidden="true">↓</span>
            <div>Tile generator <small>(Python · brand fonts and colors · headline panel)</small></div><span aria-hidden="true">↓</span>
            <div>Post plan <small>(date · time · photo · headline · caption from site data)</small></div><span aria-hidden="true">↓</span>
            <div>Agent-operated scheduler <small>(upload · caption · platforms · schedule · verify)</small></div><span aria-hidden="true">↓</span>
            <div>Instagram + Facebook <small>(owner sees every post on the calendar before it runs)</small></div>
          </div>
        </div></section>

        <section className="case-section"><div className="case-label">05 / HUMAN-IN-THE-LOOP DESIGN</div><div className="case-body">
          <h2>Human-in-the-loop design</h2>
          <div className="decision-card">
            <div><span>AGENT RUNS IT</span><p>Tile rendering, caption drafting from data, scheduler operation, calendar verification, photo de-duplication.</p></div>
            <div><span>OWNER DECIDES</span><p>Which photos make the cut (“that floor is messy,” “that pup looks sad”), which claims stand, posting cadence and mix, and whether the scheduler is worth paying for after the trial.</p></div>
          </div>
          <p>Three captions were softened during review because they asserted services the photo didn’t show. That rule — if you can’t see it, don’t say it — is the difference between this and the rejected AI drafts.</p>
        </div></section>

        <section className="case-section"><div className="case-label">06 / OUTCOMES</div><div className="case-body">
          <h2>Outcomes</h2>
          <div className="metrics platform-metrics">
            <div><strong>34</strong><span>Posts scheduled, Instagram + Facebook, Dec 4 – Jan 30</span></div>
            <div><strong>2</strong><span>Working sessions to build the pipeline and fill the calendar</span></div>
            <div><strong>0</strong><span>Stock or AI-generated images</span></div>
            <div><strong>35</strong><span>New brand photos staged for the website from the same batch</span></div>
          </div>
          <p className="metrics-context">Operator-measured as of December 2026. Engagement and follower changes are not reported; the posts are still running.</p>
        </div></section>

        <section className="case-section"><div className="case-label">07 / WHAT WE LEARNED</div><div className="case-body">
          <h2>What we learned</h2>
          <ul className="lesson-list">
            <li><span>01</span><div><strong>The scheduler is a commodity; the pipeline is the product.</strong> The paid tool’s AI drafts were rejected. Its calendar and inbox were worth about $23 a month. The value was in the tile generator, the data-sourced captions, and the review rule.</div></li>
            <li><span>02</span><div><strong>Captions are claims.</strong> A caption that says “nails trimmed” is a promise about a service. Source captions from data, and only describe what the photo shows.</div></li>
            <li><span>03</span><div><strong>Real photos need real curation.</strong> Perceptual de-duplication caught twenty near-identical uploads. The owner caught the messy floor. Both steps are necessary.</div></li>
            <li><span>04</span><div><strong>An agent can operate a web app it has no API for.</strong> The scheduler had no integration. Browser automation, with a human watching the irreversible clicks, was enough.</div></li>
          </ul>
        </div></section>

        <section className="case-section"><div className="case-label">08 / NEXT ITERATION</div><div className="case-body">
          <h2>Next iteration</h2>
          <p>Engagement reporting after the first eight weeks; a monthly photo-batch routine so the calendar refills itself; the same pipeline for the sister brands. Directions, not deployed capabilities.</p>
        </div></section>
      </div>

      <section className="closing wrap">
        <div className="eyebrow">HAVE A SIMILAR CHALLENGE?</div>
        <h2>Start with the friction.<br /><em>Then design the system.</em></h2>
        <Link className="button primary" href="/build-with-us/">Build With Us</Link>
      </section>
    </main>
  );
}
