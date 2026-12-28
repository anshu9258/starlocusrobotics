"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { slides } from "@/data/site";

export default function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [paused]);

  const go = (d: number) => setI((p) => (p + d + slides.length) % slides.length);
  return (
    <section
      className="slider"
      aria-roledescription="carousel"
      aria-label="Featured"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((s, n) => (
        <div key={s.title} className={`slide ${n === i ? "active" : ""}`} aria-hidden={n !== i} inert={n !== i}>
          <Image src={s.image} alt="" fill sizes="100vw" priority={n === 0} style={{ objectFit: "cover" }} />
          <div className="slide-shade" />
          <div className="container slide-text">
            {n === 0 ? <h1>{s.title}</h1> : <h2 className="h1like">{s.title}</h2>}
            <p>{s.text}</p>
            <Link className="btn" href={s.cta.href}>{s.cta.label}</Link>
          </div>
        </div>
      ))}
      <button className="arrow left" onClick={() => go(-1)} aria-label="Previous slide">‹</button>
      <button className="arrow right" onClick={() => go(1)} aria-label="Next slide">›</button>
      <div className="dots">
        {slides.map((s, n) => (
          <button key={s.title} className={n === i ? "on" : ""} onClick={() => setI(n)} aria-label={`Slide ${n + 1}`} aria-current={n === i} />
        ))}
      </div>
    </section>
  );
}
