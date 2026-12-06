import Link from "next/link";
import { products, statusLabel, type Product } from "@/data/products";

export function ProductCard({ p }: { p: Product }) {
  return (
    <article className="product-card">
      <div className="card-top"><span>{p.area}</span><span className={`badge ${p.status}`}>{statusLabel[p.status]}</span></div>
      <h3>{p.title}</h3>
      <p>{p.blurb}</p>
      <dl>
        <div><dt>PROBLEM</dt><dd>{p.problem}</dd></div>
        <div><dt>TECHNOLOGY</dt><dd>{p.technology}</dd></div>
        <div><dt>OUTCOME</dt><dd>{p.outcome}</dd></div>
      </dl>
      {p.slug && <Link className="text-link" href={`/case-studies/${p.slug}/`}>Read the case study <span aria-hidden="true">↗</span></Link>}
    </article>
  );
}

export function ProductGrid({ limit, full }: { limit?: number; full?: boolean }) {
  const list = limit ? products.slice(0, limit) : products;
  return <div className={`products-grid${full ? " full" : ""}`}>{list.map((p) => <ProductCard key={p.title} p={p} />)}</div>;
}
