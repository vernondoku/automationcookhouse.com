import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Local Search Diagnostics — Case Study",
  description: "Why a 780-review grooming salon was missing from Google Maps for its main search term, how the cause was found in one session, and what was changed.",
  alternates: { canonical: "/case-studies/local-search-diagnostics/" },
};

export default function Page() {
  return (
    <main>
      <div className="case-hero"><div className="wrap">
        <div className="eyebrow">CASE STUDY 003 <span className="badge shipped">Served · Live</span></div>
        <h1>Local Search<br /><em>Diagnostics</em></h1>
        <p>A grooming salon with 780 Google reviews at 4.7 stars did not appear in the Maps results for “dog grooming kansas city.” A 41-review profile for the same company did. The fix was not more reviews.</p>
        <div className="case-tags"><span>Growth operations</span><span>Google Business Profile</span><span>Search Console</span><span>Human-in-the-loop</span></div>
      </div></div>

      <div className="wrap case-content">
        <section className="case-section"><div className="case-label">01 / THE PROBLEM</div><div className="case-body">
          <h2>The Problem</h2>
          <p><a href="https://petrinserepeat.com/">Pet Rinse Repeat</a> runs a salon in North Kansas City and a mobile grooming fleet, each with its own Google Business Profile. The salon profile is one of the strongest in the metro: 780 reviews, 4.7 stars, booking link, photos, eight years of history. For “mobile dog grooming kansas city” the company was #1 in the Maps pack. For “dog grooming kansas city” — the bigger search — the salon was nowhere, and the 41-review mobile profile sat at #4.</p>
          <p>The default advice for a missing Maps listing is “get more reviews.” This salon already had more than every competitor in the pack combined.</p>
        </div></section>

        <section className="case-section"><div className="case-label">02 / DISCOVERY</div><div className="case-body">
          <h2>Discovery</h2>
          <p>The question was reframed from “how do we rank higher” to:</p>
          <blockquote>Why would Google show the weaker of two profiles for the same company?</blockquote>
          <p>That pointed at Google’s duplicate filter. When two listings share enough signals, Google treats them as the same business and shows one. Scrolling the full Maps results confirmed it: the salon was present at #14, well below where its review count should place it — the classic signature of a filtered listing.</p>
          <p>A side-by-side of the two profiles showed what they shared: the same phone number, the same homepage link, the same primary category, the same hours, and the word “Mobile” in both names. For a query containing “dog grooming,” Google picked the profile with “Dog Grooming” in its name.</p>
        </div></section>

        <section className="case-section"><div className="case-label">03 / WHAT WAS MEASURED</div><div className="case-body">
          <h2>What was measured first</h2>
          <p>Before changing anything, Search Console gave the unbiased picture of where the site actually stood, as opposed to what the owner saw from his own search results.</p>
          <div className="metrics platform-metrics">
            <div><strong>1.09K / 223K</strong><span>Clicks / impressions, prior three months</span></div>
            <div><strong>~500 → 8–12K</strong><span>Daily impressions before vs. after the site rebuild in November</span></div>
            <div><strong>11.4</strong><span>Average position for “mobile dog grooming kansas city” — #1 in Maps, page 2 on the web result</span></div>
            <div><strong>#14</strong><span>Salon’s position in Maps for “dog grooming kansas city,” behind its own 41-review sibling</span></div>
          </div>
          <p className="metrics-context">Google Search Console and Google Maps, December 2026. Positions are averages across all searchers, not one person’s results.</p>
        </div></section>

        <section className="case-section"><div className="case-label">04 / THE FIX</div><div className="case-body">
          <h2>The fix</h2>
          <ul className="check-list">
            <li>Mobile profile given its own phone number (the van’s real line), salon number kept as secondary</li>
            <li>Salon profile renamed from a keyword-stuffed name to “Pet Rinse Repeat Salon”</li>
            <li>Each profile confirmed to link to its own landing page, not the shared homepage</li>
            <li>Site page titles and headings aligned to the exact search phrases Search Console showed</li>
            <li>Structured data updated so the website’s phone numbers match the profiles</li>
          </ul>
          <p>Nothing was bought. No reviews were solicited. The total change was five fields across two profiles and three lines of site code.</p>
        </div></section>

        <section className="case-section"><div className="case-label">05 / HUMAN-IN-THE-LOOP DESIGN</div><div className="case-body">
          <h2>Human-in-the-loop design</h2>
          <div className="decision-card">
            <div><span>AGENT RUNS IT</span><p>Reading Search Console, scrolling Maps results, comparing the two profiles field by field, running Lighthouse, editing site titles, pushing code.</p></div>
            <div><span>OWNER DECIDES</span><p>Which phone number goes public. Whether to rename a verified profile (a rename can trigger re-verification and temporarily hide reviews). Every Business Profile edit was made in the owner’s own logged-in session.</p></div>
          </div>
          <p>The rename was flagged as a risk before it was made. The owner chose to proceed with eyes open; the profile edit was submitted from his own device.</p>
        </div></section>

        <section className="case-section"><div className="case-label">06 / OUTCOMES</div><div className="case-body">
          <h2>Outcomes</h2>
          <p>The diagnosis and the fix took one working session. The ranking result takes Google two to four weeks to reflect, and this page will report it when the measurement window closes — not before.</p>
          <p className="metrics-context">What is reportable now: root cause identified and confirmed by observation; both profiles updated; site changes deployed and verified live. What is not yet reportable: the salon’s new Maps position.</p>
        </div></section>

        <section className="case-section"><div className="case-label">07 / WHAT WE LEARNED</div><div className="case-body">
          <h2>What we learned</h2>
          <ul className="lesson-list">
            <li><span>01</span><div><strong>Check what the business owner cannot see.</strong> He searched from his own account and saw one picture. Search Console showed another. Diagnosis starts with the unbiased data.</div></li>
            <li><span>02</span><div><strong>“More reviews” is the lazy answer.</strong> It is usually right. When the business already has the most reviews in the market and still doesn’t rank, something is structurally wrong, and reviews won’t fix it.</div></li>
            <li><span>03</span><div><strong>Two profiles for one company need to look like two companies.</strong> Different phone, different page, different name, different hours where true.</div></li>
            <li><span>04</span><div><strong>The irreversible step gets a human.</strong> Renaming a verified profile can cost you your reviews for days. That decision was the owner’s, with the risk stated plainly.</div></li>
          </ul>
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
