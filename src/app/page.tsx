import Image from "next/image";
import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import ProductGrid from "@/components/ProductGrid";
import TeamSection from "@/components/TeamSection";
import PartnersSection from "@/components/PartnersSection";
import ContactSection from "@/components/ContactSection";
import { products, segments, site } from "@/data/site";

export default function Home() {
  return (
    <>
      <HeroSlider />

      <section className="section">
        <div className="container">
          <h2 className="title">Robotics &amp; IoT — All Products</h2>
          <ProductGrid items={products} />
          <p className="center"><Link className="btn" href="/products">See all products</Link></p>
        </div>
      </section>

      <section className="section alt">
        <div className="container split">
          <div>
            <h2 className="title left">Technology that works for you</h2>
            <p>{site.name} designs robotics and IoT solutions that automate everyday work — from serving robots in restaurants to 5G-connected sensor networks across cities.</p>
            <p><strong>Segments:</strong> {segments}.</p>
            <p>Led by founder &amp; CEO {site.founder.name}, we combine hardware, software and connectivity into products that are ready to deploy.</p>
            <Link className="btn" href="/about">Learn more</Link>
          </div>
          <div className="img-wrap">
            <Image src="/images/robot-restaurant.jpg" alt="Service robot in a restaurant" fill sizes="(max-width: 800px) 100vw, 50vw" style={{ objectFit: "cover" }} />
          </div>
        </div>
      </section>

      <TeamSection />
      <PartnersSection />

      <div className="container"><h2 className="title" style={{ marginTop: 56 }}>Contact Us</h2></div>
      <ContactSection />
    </>
  );
}
