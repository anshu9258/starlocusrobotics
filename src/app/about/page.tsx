import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Starlocus Robotics is a Robotics & IoT company from Gorakhpur building service robots and connected systems.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <section className="page-hero"><div className="container"><h1>About Us</h1></div></section>
      <section className="section">
        <div className="container split">
          <div>
            <h2 className="title left">Robotics &amp; IoT company</h2>
            <p>{site.name} is a Robotics &amp; IoT company based in Gorakhpur, Uttar Pradesh. We build intelligent robots and connected systems for hospitality, industry and smart cities.</p>
            <p>Founded and led by <strong>Mr. {site.founder.name}</strong> ({site.founder.role}), the company brings together hands-on engineering experience and a focus on practical, deployable technology.</p>
          </div>
          <div className="img-wrap">
            <Image src="/images/robot-waiter.jpg" alt="Starlocus service robot" fill sizes="(max-width: 800px) 100vw, 50vw" style={{ objectFit: "cover" }} />
          </div>
        </div>
      </section>
    </>
  );
}
