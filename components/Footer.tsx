import Link from "next/link";
import { Brand } from "./Header";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-grid">
        <div><Brand className="brand footer-brand" /><p>Real problems. Practical AI.<br />Products that work.</p></div>
        <nav aria-label="Footer">
          <Link href="/products/">Products</Link><Link href="/case-studies/">Case Studies</Link><Link href="/cookhouse/">The Cookhouse</Link><Link href="/about/">About</Link><Link href="/build-with-us/">Build With Us</Link>
        </nav>
        <div className="footer-contact"><span>CONNECT</span><a href={`mailto:${site.email}`}>Email</a><a href={site.linkedin} target="_blank" rel="noopener noreferrer">Vernon on LinkedIn</a></div>
      </div>
      <div className="wrap footer-bottom"><span>© {new Date().getFullYear()} {site.name}</span><span>Designed around useful work.</span></div>
    </footer>
  );
}
