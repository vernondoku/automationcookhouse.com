import type { Metadata } from "next";
import { ProductGrid } from "@/components/ProductCard";
export const metadata: Metadata = { title: "Products", description: "Shipped systems, active builds, and experiments from the Cookhouse — each with the problem, the technology, and the outcome we can actually report.", alternates: { canonical: "/products/" } };

export default function Page() {
  return (
    <main><div className="page-intro wrap"><div className="eyebrow">PRODUCT PORTFOLIO / 001—006</div>
<h1>Products, at every<br/><em>stage of the work.</em></h1>
<p>Each entry starts with an operating problem. Status and outcomes tell you what is in production and what is still being explored.</p></div>
<section className="section stone-section"><div className="wrap"><ProductGrid full /></div></section><div className="wrap editorial-note"><span>PORTFOLIO NOTE</span>
<p>“Test Kitchen” marks exploration, “On the Stove” marks an active build, and “Served · Live” means a system is in production. Outcomes are only shown when there is a production result to report.</p></div>
    </main>
  );
}
