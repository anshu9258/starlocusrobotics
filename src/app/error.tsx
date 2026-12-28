"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="section">
      <div className="container center">
        <h1>Something went wrong</h1>
        <p className="muted" style={{ margin: "12px 0 24px" }}>Please try again.</p>
        <button className="btn" onClick={reset}>Try again</button>
      </div>
    </section>
  );
}
