import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/data/site";
import "./globals.css";

const FONTS = "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Practical AI & Automation Product Lab`, template: `%s | ${site.name}` },
  description: site.description,
  icons: { icon: "/favicon.svg" },
  openGraph: { type: "website", siteName: site.name, url: site.url, title: `${site.name} | Practical AI & Automation Product Lab`, description: site.description },
};
export const viewport = { themeColor: "#18392f" };

const schema = {
  "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, email: site.email, description: site.description,
  founder: { "@type": "Person", name: site.founder, sameAs: site.linkedin },
  address: { "@type": "PostalAddress", addressLocality: "Kansas City", addressRegion: "MO", addressCountry: "US" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONTS} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
