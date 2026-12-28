import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/data/site";
import { siteUrl } from "@/lib/env";
import "./globals.css";

const description =
  "Starlocus Robotics Pvt Ltd — robotics and IoT solutions, service robots, 2G/3G/4G/5G connectivity and hardware sourcing from Gorakhpur, India.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.short} — Robotics & IoT`, template: `%s | ${site.short}` },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.short} — Robotics & IoT`,
    description,
    url: "/",
    locale: "en_IN",
    images: [{ url: "/images/robot-waiter.jpg", width: 1200, height: 800, alt: "Starlocus service robot" }],
  },
  twitter: { card: "summary_large_image", title: `${site.short} — Robotics & IoT`, description, images: ["/images/robot-waiter.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#0094dd", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: siteUrl,
  logo: `${siteUrl}/images/logo.jpg`,
  email: site.email,
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "C-125/129, Arya Nagar",
    addressLocality: "Gorakhpur",
    addressRegion: "Uttar Pradesh",
    postalCode: "273015",
    addressCountry: "IN",
  },
  founder: { "@type": "Person", name: site.founder.name },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
