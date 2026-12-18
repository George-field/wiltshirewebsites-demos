/* eslint-disable @next/next/no-img-element -- 1:1 port of the design's plain <img> markup */
import Link from "next/link";
import { seo } from "../_site/seo";
import { Arrow, MONT, SiteShell } from "../_site/chrome";
import { AREAS } from "./AreaDetail";

export const metadata = seo(
  "Wiltshire Taxis | Chippenham, Calne & Corsham Taxis | 7C's Cabs",
  "Local Wiltshire taxis covering Chippenham, Calne, Corsham, Castle Combe, Colerne and Cherhill. Day and night, airport transfers and long distance. Call 07375 414304.",
  "/areas",
);

export default function AreasPage() {
  return (
<SiteShell section="areas" isIndex bookHref="/#book">

{/* ============ PAGE HEADER ============ */}
<header id="top" style={{ position: "relative", overflow: "hidden", background: "#0a0c0b", color: "#ffffff" }}>
  <img src="/images/hero-bg.jpg" alt="" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 45%" }} />
  <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(10,12,11,0.9) 0%, rgba(10,12,11,0.75) 55%, rgba(10,12,11,0.55) 100%)" }}></div>
  <div style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "88px 32px 96px" }}>
    <nav aria-label="Breadcrumb">
      <ol style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", alignItems: "center", gap: "10px", fontSize: "15px", fontWeight: "500", color: "#cfd6d1" }}>
        <li><Link href="/" style={{ color: "#4db846", textDecoration: "none" }}>Home</Link></li>
        <li aria-hidden="true" style={{ color: "#6f7a73" }}>{"//"}</li>
        <li aria-current="page">Areas</li>
      </ol>
    </nav>
    <h1 className="rise" style={{ margin: "16px 0 0", fontFamily: MONT, fontWeight: "800", fontSize: "clamp(48px, 5.6vw, 76px)", lineHeight: "1", letterSpacing: "-0.025em", textTransform: "uppercase" }}>North Wiltshire <span style={{ color: "#4db846" }}>taxis</span></h1>
    <p className="rise d1" style={{ margin: "20px 0 0", maxWidth: "560px", fontSize: "18px", lineHeight: "1.6", color: "#dfe5e1" }}>Local taxis across North Wiltshire, from Chippenham, Calne and Corsham to the villages in between.</p>
  </div>
</header>

{/* ============ AREAS ============ */}
<section id="areas" aria-labelledby="areas-title" style={{ background: "#ffffff", padding: "104px 32px 112px" }}>
  <div style={{ maxWidth: "1280px", margin: "0 auto", textAlign: "center" }}>
    <p style={{ margin: "0", fontFamily: MONT, fontWeight: "700", fontSize: "18px", textTransform: "uppercase", color: "#2b7526" }}>North Wiltshire</p>
    <h2 id="areas-title" style={{ margin: "8px 0 0", fontFamily: MONT, fontWeight: "800", fontSize: "clamp(38px, 4.2vw, 56px)", lineHeight: "1.05", letterSpacing: "-0.02em", textTransform: "uppercase", color: "#0e120f" }}>Your local Wiltshire taxi firm</h2>
    <p style={{ margin: "22px auto 0", maxWidth: "720px", fontSize: "18px", lineHeight: "1.7", color: "#4a544d" }}>7C&apos;s Cabs covers North Wiltshire, with taxis in Chippenham, Calne and Corsham and the villages around them. Wherever you are, we can pick you up day or night, for a quick local trip, a night out or an airport transfer.</p>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "56px 40px", marginTop: "64px", textAlign: "center" }}>
      {Object.entries(AREAS).map(([slug, a]) => (
      <div key={slug} style={{ flex: "1 1 300px", minWidth: "0", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
        <img src={a.thumb} alt={a.alt} style={{ width: "148px", height: "148px", borderRadius: "50%", objectFit: "cover", display: "block", boxShadow: "0 0 0 6px #4db846, 0 0 0 14px #eaf6e9" }} />
        <h3 style={{ margin: "28px 0 0", fontFamily: MONT, fontWeight: "800", fontSize: "20px", textTransform: "uppercase", color: "#0e120f" }}><span style={{ color: "#2f8a2a" }}>{a.name[0]}</span>{a.name.slice(1)}</h3>
        <p style={{ margin: "10px 0 0", maxWidth: "320px", fontSize: "16px", lineHeight: "1.6", color: "#4a544d" }}>{a.blurb}</p>
        <Link className="svclink more" href={`/areas/${slug}`} style={{ marginTop: "14px", display: "inline-flex", alignItems: "center", gap: "6px", color: "#2b7526", fontWeight: "700", fontSize: "15px", textDecoration: "underline", textUnderlineOffset: "4px" }}>{a.name} taxis<Arrow /></Link>
      </div>
      ))}
    </div>
    <div style={{ display: "inline-flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "12px 20px", marginTop: "64px", padding: "22px 28px", borderRadius: "18px", background: "#f4f6f3" }}>
      <span style={{ fontSize: "17px", color: "#1c221e" }}><strong>Going somewhere else?</strong> We take long-distance journeys too.</span>
      <a className="btn-green" href="tel:+447375414304" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "50px", padding: "0 24px", borderRadius: "999px", background: "#4db846", color: "#0a0c0b", textDecoration: "none", fontFamily: MONT, fontWeight: "800", fontSize: "16px" }}>Call 07375 414304 for a quote</a>
    </div>
  </div>
</section>

</SiteShell>
  );
}
