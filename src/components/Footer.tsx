import Link from "next/link";
import { nav, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3>{site.name}</h3>
          <p>{site.tagline}</p>
          <p className="muted">Building robots and connected systems from Gorakhpur.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>{nav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li><a href={site.phoneHref}>{site.phone}</a></li>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li>{site.website}</li>
            <li>{site.address}</li>
          </ul>
        </div>
      </div>
      <div className="copy">© {new Date().getFullYear()} {site.name}. All rights reserved.</div>
    </footer>
  );
}
