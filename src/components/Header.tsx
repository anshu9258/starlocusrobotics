"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { nav, site } from "@/data/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label={site.short} onClick={() => setOpen(false)}>
          <Image src="/images/logo.jpg" alt="SLR logo" width={96} height={40} priority />
        </Link>
        <form action="/products" className="search" role="search">
          <input name="q" type="search" placeholder="Search products…" aria-label="Search products" />
        </form>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav className={`nav ${open ? "open" : ""}`}>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</Link>
          ))}
          <a className="mail" href={`mailto:${site.email}`}>✉ Mail</a>
        </nav>
      </div>
    </header>
  );
}
