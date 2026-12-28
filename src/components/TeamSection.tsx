import { team } from "@/data/site";

export default function TeamSection() {
  return (
    <section id="team" className="section alt">
      <div className="container">
        <h2 className="title">Our Team</h2>
        <div className="team">
          {team.map((m, n) => (
            <div key={n} className="member">
              <div className="avatar" aria-hidden>{m.name.charAt(0)}</div>
              <h3>{m.name}</h3>
              <p>{m.role}</p>
              {m.detail && <p className="muted small">{m.detail}</p>}
            </div>
          ))}
        </div>
        <p className="muted center">Team photos coming soon.</p>
      </div>
    </section>
  );
}
