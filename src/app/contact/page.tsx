import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Starlocus Robotics Pvt Ltd, Arya Nagar, Gorakhpur — phone, email and enquiry form.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <section className="page-hero">
        <div className="container"><h1>Contact Us</h1><p>{site.phone} · {site.email}</p></div>
      </section>
      <ContactSection />
    </>
  );
}
