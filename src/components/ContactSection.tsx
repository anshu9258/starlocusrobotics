"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/data/site";

type Status = "idle" | "sending" | "ok" | "error";

export default function ContactSection() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      form.reset();
      setStatus("ok");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  };

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`;
  return (
    <section className="section">
      <div className="container contact">
        <form onSubmit={onSubmit} className="form">
          <h2>Send us a message</h2>
          <label>Name<input name="name" required maxLength={100} autoComplete="name" /></label>
          <label>Email<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
          <label>Phone<input name="phone" type="tel" maxLength={30} autoComplete="tel" /></label>
          <label>Message<textarea name="message" rows={5} required minLength={5} maxLength={4000} /></label>
          <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className="btn" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send Message"}
          </button>
          {status === "ok" && <p className="ok" role="status">Thank you! We have received your message and will get back to you soon.</p>}
          {status === "error" && <p className="err" role="alert">{error}</p>}
        </form>
        <div className="map">
          <iframe title="Starlocus Robotics location" src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </section>
  );
}
