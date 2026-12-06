import Link from "next/link";
export default function NotFound() {
  return <main className="section wrap" style={{ minHeight: "50vh" }}><div className="eyebrow">404</div><h1>Nothing on the stove here.</h1><p><Link className="text-link" href="/">Back to the Cookhouse</Link></p></main>;
}
