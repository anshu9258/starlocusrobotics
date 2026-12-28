import { partners, protocols } from "@/data/site";

export default function PartnersSection() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="title">Hardware &amp; Platforms</h2>
        <p className="center muted lead">
          Supply chain &amp; component sourcing, and the cellular connectivity ecosystem we work with.
        </p>
        <ul className="logos">
          {partners.map((p) => (
            <li key={p.name} title={p.name}>
              {p.logo ? (
                <span className="logo-box">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.logo} alt={p.name} loading="lazy" style={p.zoom ? { height: 44 * p.zoom, margin: `${-6 * p.zoom}px 0` } : undefined} />
                  {p.label && <span className="wordmark">{p.name}</span>}
                </span>
              ) : (
                <span className="wordmark">{p.name}</span>
              )}
            </li>
          ))}
        </ul>
        <h3 className="sub">Wireless Protocols</h3>
        <ul className="protos">
          {protocols.map((t) => (
            <li key={t.name}>
              <div className={`proto-img${t.logos.length > 1 ? " stack" : ""}`}>
                {t.logos.length > 0 ? (
                  t.logos.map((src) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={src} src={src} alt="" loading="lazy" />
                  ))
                ) : (
                  <span className="wordmark">{t.name}</span>
                )}
              </div>
              {t.logos.length > 0 && <span>{t.name}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
