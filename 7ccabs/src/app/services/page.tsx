/* eslint-disable @next/next/no-img-element -- 1:1 port of the design's plain <img> markup */
import Link from "next/link";
import { seo } from "../_site/seo";
import type { ReactNode } from "react";
import { Arrow, MONT, SiteShell } from "../_site/chrome";

export const metadata = seo(
  "Taxi Services | Airport Transfers, Nights Out & Weddings | 7C's Cabs",
  "Airport transfers, nights out, weddings and local or long-distance journeys across North Wiltshire. Clean cars, friendly local driver. Call 07375 414304.",
  "/services",
);

const ICON = { width: 44, height: 44, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.7", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

const CARDS: { slug: string; title: string; text: string; icon: ReactNode }[] = [
  { slug: "airport-transfers", title: "Airport transfers", text: "On time, every time. Door to terminal on the way out and straight home when you land.",
    icon: <svg {...ICON}><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"></path></svg> },
  { slug: "nights-out-and-events", title: "Nights out and events", text: "Travel together, arrive in style. Parties, dinners and the safe ride home after.",
    icon: <svg {...ICON}><path d="M17 11h1a3 3 0 0 1 0 6h-1"></path><path d="M9 12v6"></path><path d="M13 12v6"></path><path d="M14 7.5c-1 0-1.44.5-3 .5s-2-.5-3-.5-1.72.5-2.5.5a2.5 2.5 0 0 1 0-5c.78 0 1.57.5 2.5.5S9.44 2 11 2s2 1.5 3 1.5 1.72-.5 2.5-.5a2.5 2.5 0 0 1 0 5c-.78 0-1.5-.5-2.5-.5Z"></path><path d="M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"></path></svg> },
  { slug: "weddings", title: "Weddings", text: "Make an entrance on the big day. Spotless, comfortable rides for the couple and their guests.",
    icon: <svg {...ICON}><circle cx="8.5" cy="15" r="5.5"></circle><circle cx="15.5" cy="15" r="5.5"></circle><path d="M10 5.5 12 3l2 2.5-2 2z"></path></svg> },
  { slug: "local-and-long-distance", title: "Local and long distance", text: "Wherever you need to go. A quick hop across town or a long run up the motorway.",
    icon: <svg {...ICON}><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"></path><circle cx="12" cy="10" r="3"></circle></svg> },
  { slug: "safe-reliable-and-trusted", title: "Safe, reliable and trusted", text: "Your journey is our priority. A clean car, a friendly driver and no surprises.",
    icon: <svg {...ICON}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg> },
];

export default function ServicesPage() {
  return (
<SiteShell section="services" isIndex bookHref="/#book">

{/* ============ PAGE HEADER ============ */}
<header id="top" style={{ position: "relative", overflow: "hidden", background: "#0a0c0b", color: "#ffffff" }}>
  <img src="/images/hero-bg.jpg" alt="" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 45%" }} />
  <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(10,12,11,0.9) 0%, rgba(10,12,11,0.75) 55%, rgba(10,12,11,0.55) 100%)" }}></div>
  <div style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "88px 32px 96px" }}>
    <nav aria-label="Breadcrumb">
      <ol style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", alignItems: "center", gap: "10px", fontSize: "15px", fontWeight: "500", color: "#cfd6d1" }}>
        <li><Link href="/" style={{ color: "#4db846", textDecoration: "none" }}>Home</Link></li>
        <li aria-hidden="true" style={{ color: "#6f7a73" }}>{"//"}</li>
        <li aria-current="page">Services</li>
      </ol>
    </nav>
    <h1 className="rise" style={{ margin: "16px 0 0", fontFamily: MONT, fontWeight: "800", fontSize: "clamp(48px, 5.6vw, 76px)", lineHeight: "1", letterSpacing: "-0.025em", textTransform: "uppercase" }}>Our <span style={{ color: "#4db846" }}>services</span></h1>
    <p className="rise d1" style={{ margin: "20px 0 0", maxWidth: "560px", fontSize: "18px", lineHeight: "1.6", color: "#dfe5e1" }}>Comfortable, reliable private hire across North Wiltshire, day and night.</p>
  </div>
</header>

{/* ============ SERVICES ============ */}
<section id="services" aria-labelledby="services-title" style={{ background: "#ffffff", padding: "104px 32px 112px" }}>
  <div style={{ maxWidth: "1280px", margin: "0 auto", textAlign: "center" }}>
    <p style={{ margin: "0", fontFamily: MONT, fontWeight: "700", fontSize: "18px", textTransform: "uppercase", color: "#2b7526" }}>Welcome</p>
    <h2 id="services-title" style={{ margin: "8px 0 0", fontFamily: MONT, fontWeight: "800", fontSize: "clamp(38px, 4.2vw, 56px)", lineHeight: "1.05", letterSpacing: "-0.02em", textTransform: "uppercase", color: "#0e120f" }}>Our services</h2>
    <p style={{ margin: "22px auto 0", maxWidth: "680px", fontSize: "18px", lineHeight: "1.7", color: "#4a544d" }}>Whether it&apos;s a special occasion, an airport transfer or just getting from A to B, we&apos;ve got you covered with comfort, reliability and a touch of class.</p>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "48px 32px", marginTop: "64px", textAlign: "center" }}>
      {CARDS.map((c) => (
      <div key={c.slug} style={{ flex: "1 1 190px", minWidth: "0", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
        <span style={{ width: "108px", height: "108px", borderRadius: "50%", background: "#4db846", color: "#0a0c0b", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 0 8px #eaf6e9" }}>{c.icon}</span>
        <h3 style={{ margin: "28px 0 0", fontFamily: MONT, fontWeight: "800", fontSize: "18px", textTransform: "uppercase", color: "#0e120f" }}>{c.title}</h3>
        <p style={{ margin: "10px 0 0", fontSize: "16px", lineHeight: "1.6", color: "#4a544d" }}>{c.text}</p>
        <Link className="svclink more" href={`/services/${c.slug}`} style={{ marginTop: "14px", display: "inline-flex", alignItems: "center", gap: "6px", color: "#2b7526", fontWeight: "700", fontSize: "15px", textDecoration: "underline", textUnderlineOffset: "4px" }}>Find out more<span className="sr-only"> about {c.title.toLowerCase()}</span><Arrow /></Link>
      </div>
      ))}
    </div>
  </div>
</section>

</SiteShell>
  );
}
