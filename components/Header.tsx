"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/products/", label: "Products" },
  { href: "/case-studies/", label: "Case Studies" },
  { href: "/cookhouse/", label: "The Cookhouse" },
  { href: "/about/", label: "About" },
];

export function Brand({ className = "brand" }: { className?: string }) {
  return (
    <Link className={className} href="/"><span className="brand-symbol" aria-hidden="true">a<span>c</span></span><span>AUTOMATION<br />COOKHOUSE</span></Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const current = (h: string) => (path === h || (h !== "/" && path.startsWith(h)) ? "page" : undefined);
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Brand />
        <button className="menu-toggle" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>Menu <span aria-hidden="true">☰</span></button>
        <nav className={`main-nav${open ? " open" : ""}`} aria-label="Main navigation" onClick={() => setOpen(false)}>
          {links.map((l) => <Link key={l.href} href={l.href} aria-current={current(l.href)}>{l.label}</Link>)}
          <Link className="nav-cta" href="/build-with-us/">Build With Us</Link>
        </nav>
      </div>
    </header>
  );
}
