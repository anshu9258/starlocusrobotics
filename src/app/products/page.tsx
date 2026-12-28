import type { Metadata } from "next";
import ProductGrid from "@/components/ProductGrid";
import { products } from "@/data/site";

export const metadata: Metadata = {
  title: "Products",
  description: "Service robots, 5G IoT gateways, smart city platforms and industrial automation from Starlocus Robotics.",
  alternates: { canonical: "/products" },
};

export default async function Products({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const term = q?.trim().toLowerCase() ?? "";
  const items = term
    ? products.filter((p) => `${p.name} ${p.summary} ${p.tag}`.toLowerCase().includes(term))
    : products;
  return (
    <>
      <section className="page-hero"><div className="container"><h1>Products</h1>{term && <p>Results for “{q}”</p>}</div></section>
      <section className="section"><div className="container"><ProductGrid items={items} /></div></section>
    </>
  );
}
