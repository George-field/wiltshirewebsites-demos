"use client";
/* eslint-disable @next/next/no-img-element -- 1:1 port of the design's plain <img> markup */
// Green nav bar for every page. Desktop: logo | links | phone + quote.
// Mobile (<=960px, see .site-nav in globals.css): hamburger | logo ... quote, links in a panel overlaying the page.
import Link from "next/link";
import { useState } from "react";

const MONT = "var(--font-montserrat), sans-serif";
const ACTIVE = { color: "#ffffff", fontWeight: "700", textDecoration: "underline", textDecorationColor: "#4db846", textDecorationThickness: "3px", textUnderlineOffset: "10px" } as const;
const PHONE_PATH = "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z";

export type Section = "home" | "services" | "areas" | "vehicles" | "contact";

type Props = {
  section: Section;
  // On a section's own index page the link is also aria-current; detail pages only underline it.
  isIndex?: boolean;
  reviewsHref: string;
  bookHref: string;
};

export default function SiteNav({ section, isIndex = false, reviewsHref, bookHref }: Props) {
  const [open, setOpen] = useState(false);
  const home = section === "home";
  const links = [
    { href: home ? "#top" : "/", label: "Home", key: "home" },
    { href: "/services", label: "Services", key: "services" },
    { href: "/areas", label: "Areas", key: "areas" },
    { href: "/vehicles", label: "Vehicles", key: "vehicles" },
    { href: reviewsHref, label: "Reviews", key: "reviews" },
    { href: "/contact", label: "Contact", key: "contact" },
  ];
  const current = (key: string) => key === section && isIndex;
  const style = (key: string) => (key === section ? (home ? { color: "#ffffff" } : ACTIVE) : undefined);
  const close = () => setOpen(false);

  return (
<div style={{ background: "#2b6e26", color: "#ffffff", position: "sticky", top: "0", zIndex: "10" }}>
  <nav aria-label="Main" className="site-nav" style={{ maxWidth: "1280px", margin: "0 auto", padding: "14px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px" }}>
    <button type="button" className="nav-burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}
      style={{ display: "none", width: "48px", height: "48px", alignItems: "center", justifyContent: "center", border: "0", borderRadius: "12px", background: "rgba(255,255,255,0.14)", color: "#ffffff", cursor: "pointer", padding: "0" }}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
        {open ? <path d="M6 6l12 12M18 6 6 18"></path> : <path d="M4 7h16M4 12h16M4 17h16"></path>}
      </svg>
    </button>
    <Link href={home ? "#top" : "/"} aria-label="7C's Cabs home" className="nav-logo" style={{ display: "flex", alignItems: "center" }}>
      <img src="/images/logo-white.png" alt="7C's Cabs private hire" style={{ height: "68px", width: "auto", display: "block" }} />
    </Link>
    <div className="nav-links" style={{ display: "flex", alignItems: "center", gap: "30px", fontSize: "17px", fontWeight: "500" }}>
      {links.map((l) => (
        <Link key={l.key} className="navlink" href={l.href} aria-current={current(l.key) ? "page" : undefined} style={style(l.key)}>{l.label}</Link>
      ))}
    </div>
    <div className="nav-actions" style={{ display: "flex", alignItems: "center", gap: "22px" }}>
      <a className="nav-links" href="tel:+447375414304" style={{ display: "flex", alignItems: "center", gap: "12px", color: "#ffffff", textDecoration: "none" }}>
        <span style={{ width: "52px", height: "52px", borderRadius: "12px", background: "rgba(255,255,255,0.14)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={PHONE_PATH}></path></svg>
        </span>
        <span style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: "14px", color: "#dbeed9" }}>Call us today</span>
          <span style={{ fontFamily: MONT, fontWeight: "800", fontSize: "20px", lineHeight: "1.15" }}>07375 414304</span>
        </span>
      </a>
      <a className="btn-green nav-quote" href={bookHref} onClick={close} style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 24px", borderRadius: "999px", background: "#4db846", color: "#0a0c0b", textDecoration: "none", fontFamily: MONT, fontWeight: "800", fontSize: "16px", whiteSpace: "nowrap" }}>Get a quote</a>
    </div>
  </nav>
  {open && (
  <div id="mobile-menu" className="mobile-menu" style={{ position: "absolute", top: "100%", left: "0", right: "0", maxHeight: "calc(100vh - 72px)", overflowY: "auto", background: "#2b6e26", borderTop: "1px solid rgba(255,255,255,0.15)", boxShadow: "0 18px 30px rgba(10,12,11,0.35)", padding: "8px 20px 20px" }}>
    <ul style={{ listStyle: "none", margin: "0", padding: "0" }}>
      {links.map((l) => (
        <li key={l.key}>
          <Link href={l.href} onClick={close} aria-current={current(l.key) ? "page" : undefined}
            style={{ display: "block", padding: "14px 4px", borderBottom: "1px solid rgba(255,255,255,0.12)", color: l.key === section ? "#4db846" : "#ffffff", textDecoration: "none", fontFamily: MONT, fontWeight: "700", fontSize: "18px" }}>{l.label}</Link>
        </li>
      ))}
    </ul>
    <a href="tel:+447375414304" style={{ marginTop: "16px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "52px", borderRadius: "999px", background: "rgba(255,255,255,0.14)", color: "#ffffff", textDecoration: "none", fontFamily: MONT, fontWeight: "800", fontSize: "17px" }}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={PHONE_PATH}></path></svg>
      Call 07375 414304
    </a>
  </div>
  )}
</div>
  );
}
