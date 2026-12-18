/* eslint-disable @next/next/no-img-element -- 1:1 port of the design's plain <img> markup */
import Link from "next/link";
import { seo } from "../_site/seo";
import type { ReactNode } from "react";
import { Arrow, MONT, Phone, SiteShell } from "../_site/chrome";
import ContactForm from "./ContactForm";

export const metadata = seo(
  "Contact Us | 7C's Cabs Taxis, Chippenham & Calne",
  "Contact 7C's Cabs, your local North Wiltshire taxi firm. Call 07375 414304, message us on WhatsApp or send a message. Available day and night.",
  "/contact",
);

const LABEL = { fontSize: "13px", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase", color: "#5f6862" } as const;

const Item = ({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) => (
  <li style={{ display: "flex", alignItems: "center", gap: "16px" }}>
    <span style={{ flex: "0 0 auto", width: "52px", height: "52px", borderRadius: "14px", background: "#eaf6e9", color: "#2b7526", display: "flex", alignItems: "center", justifyContent: "center" }}>{icon}</span>
    <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}><span style={LABEL}>{label}</span>{children}</span>
  </li>
);

export default function ContactPage() {
  return (
<SiteShell section="contact" isIndex reviews={false} bookHref="/#book">

{/* ============ PAGE HEADER ============ */}
<header id="top" style={{ position: "relative", overflow: "hidden", background: "#0a0c0b", color: "#ffffff" }}>
  <img src="/images/hero-bg.jpg" alt="" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 45%" }} />
  <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(10,12,11,0.9) 0%, rgba(10,12,11,0.75) 55%, rgba(10,12,11,0.55) 100%)" }}></div>
  <div style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "80px 32px 88px" }}>
    <nav aria-label="Breadcrumb">
      <ol style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", alignItems: "center", gap: "10px", fontSize: "15px", fontWeight: "500", color: "#cfd6d1" }}>
        <li><Link href="/" style={{ color: "#4db846", textDecoration: "none" }}>Home</Link></li>
        <li aria-hidden="true" style={{ color: "#6f7a73" }}>{"//"}</li>
        <li aria-current="page">Contact</li>
      </ol>
    </nav>
    <h1 className="rise" style={{ margin: "16px 0 0", fontFamily: MONT, fontWeight: "800", fontSize: "clamp(48px, 5.6vw, 76px)", lineHeight: "1", letterSpacing: "-0.025em", textTransform: "uppercase" }}>Contact <span style={{ color: "#4db846" }}>us</span></h1>
    <p className="rise d1" style={{ margin: "20px 0 0", maxWidth: "560px", fontSize: "18px", lineHeight: "1.6", color: "#dfe5e1" }}>Call, message or send us a note. We&apos;re here day and night.</p>
  </div>
</header>

{/* ============ CONTACT ============ */}
<section id="page-contacts" aria-label="Contact details and message form" style={{ padding: "88px 32px 96px" }}>
  <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "48px 64px" }}>
    <div style={{ flex: "1 1 460px", minWidth: "0" }}>
      <h2 style={{ margin: "0", fontFamily: MONT, fontWeight: "800", fontSize: "clamp(30px, 3vw, 40px)", lineHeight: "1.1", textTransform: "uppercase", color: "#0e120f" }}><span style={{ color: "#2b7526" }}>Opening hours:</span> Day and night</h2>
      <p style={{ margin: "18px 0 0", maxWidth: "520px", fontSize: "17px", lineHeight: "1.7", color: "#3a433d" }}>Early flight, late finish or a last-minute lift, give us a call or drop us a message and we&apos;ll get back to you as soon as we can. For the quickest booking, call or WhatsApp.</p>
      <ul style={{ listStyle: "none", margin: "32px 0 0", padding: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
        <Item icon={<Phone size={22} />} label="Call us">
          <a href="tel:+447375414304" style={{ fontFamily: MONT, fontWeight: "800", fontSize: "28px", lineHeight: "1.15", color: "#0e120f", textDecoration: "none" }}>07375 414304</a>
        </Item>
        <Item icon={<img src="/images/whatsapp.png" alt="" style={{ width: "24px", height: "24px", display: "block" }} />} label="WhatsApp">
          <a href="https://wa.me/447375414304" target="_blank" rel="noopener" style={{ fontSize: "18px", fontWeight: "600", color: "#2b7526" }}>Message us on WhatsApp</a>
        </Item>
        <Item icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-10 6L2 7"></path></svg>} label="Email">
          <a href="mailto:admin@7cscab.com" style={{ fontSize: "18px", fontWeight: "600", color: "#2b7526" }}>admin@7cscab.com</a>
        </Item>
        <Item icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>} label="Areas we cover">
          <span style={{ fontSize: "17px", color: "#0e120f" }}>Chippenham, Calne, Corsham, Castle Combe, Colerne and Cherhill</span>
        </Item>
      </ul>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 24px", marginTop: "36px" }}>
        <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <strong style={{ fontSize: "15px", color: "#1c221e" }}>Social:</strong>
          <a href="https://www.facebook.com/profile.php?id=61578378159600" target="_blank" rel="noopener" aria-label="7C's Cabs on Facebook" style={{ width: "48px", height: "48px", borderRadius: "50%", background: "#4db846", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="24" height="24" viewBox="-337 273 123.5 256" aria-hidden="true"><path d="M-260.9,327.8c0-10.3,9.2-14,19.5-14c10.3,0,21.3,3.2,21.3,3.2l6.6-39.2c0,0-14-4.8-47.4-4.8c-20.5,0-32.4,7.8-41.1,19.3  c-8.2,10.9-8.5,28.4-8.5,39.7v25.7H-337V396h26.5v133h49.6V396h39.3l2.9-38.3h-42.2V327.8z" fill="#ffffff"></path></svg>
          </a>
          <a href="https://wa.me/447375414304" target="_blank" rel="noopener" aria-label="Message 7C's Cabs on WhatsApp" style={{ width: "48px", height: "48px", borderRadius: "50%", background: "#0a0c0b", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <img src="/images/whatsapp.png" alt="" style={{ width: "24px", height: "24px", display: "block" }} />
          </a>
        </span>
        <Link className="btn-dark" href="/#book" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "52px", padding: "0 24px", borderRadius: "999px", background: "#0a0c0b", color: "#ffffff", textDecoration: "none", fontFamily: MONT, fontWeight: "800", fontSize: "16px" }}>Book a taxi online <span style={{ color: "#4db846", display: "flex" }}><Arrow /></span></Link>
      </div>
    </div>

    <div style={{ flex: "1 1 460px", minWidth: "0", background: "#ffffff", borderRadius: "20px", padding: "36px", boxShadow: "0 20px 50px rgba(10,12,11,0.08)" }}>
      <h2 style={{ margin: "0", textAlign: "center", fontFamily: MONT, fontWeight: "800", fontSize: "26px", textTransform: "uppercase", color: "#0e120f" }}>Send a message</h2>
      <ContactForm />
    </div>
  </div>
</section>

</SiteShell>
  );
}
