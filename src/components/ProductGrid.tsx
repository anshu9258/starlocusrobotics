import Image from "next/image";
import type { Product } from "@/data/site";

export default function ProductGrid({ items }: { items: Product[] }) {
  if (items.length === 0) return <p className="muted">No products match your search.</p>;
  return (
    <div className="grid">
      {items.map((p) => (
        <article key={p.slug} className="card">
          <div className="card-img">
            <Image src={p.image} alt={p.name} fill sizes="(max-width: 700px) 100vw, 33vw" style={{ objectFit: "cover" }} />
            <span className="tag">{p.tag}</span>
          </div>
          <div className="card-body">
            <h3>{p.name}</h3>
            <p>{p.summary}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
