/* eslint-disable @next/next/no-img-element -- 1:1 port of the design's plain <img> markup */
import Link from "next/link";
import { seo } from "../_site/seo";
import { MONT, SiteShell } from "../_site/chrome";
import Fleet from "./Fleet";

export const metadata = seo(
  "Our Vehicles | Hybrid Taxis & 7-Seater | 7C's Cabs",
  "Clean, comfortable hybrid taxis and a 7-seater people carrier, all licensed by Wiltshire Council. Estate, hatchback and MPV. Call 07375 414304.",
  "/vehicles",
);

export default function VehiclesPage() {
  return (
<SiteShell section="vehicles" isIndex bookHref="/#book">

{/* ============ PAGE HEADER ============ */}
<header id="top" style={{ position: "relative", overflow: "hidden", background: "#0a0c0b", color: "#ffffff" }}>
  <img src="/images/hero-bg.jpg" alt="" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 45%" }} />
  <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(10,12,11,0.9) 0%, rgba(10,12,11,0.75) 55%, rgba(10,12,11,0.55) 100%)" }}></div>
  <div style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "80px 32px 88px" }}>
    <nav aria-label="Breadcrumb">
      <ol style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", alignItems: "center", gap: "10px", fontSize: "15px", fontWeight: "500", color: "#cfd6d1" }}>
        <li><Link href="/" style={{ color: "#4db846", textDecoration: "none" }}>Home</Link></li>
        <li aria-hidden="true" style={{ color: "#6f7a73" }}>{"//"}</li>
        <li aria-current="page">Our vehicles</li>
      </ol>
    </nav>
    <h1 className="rise" style={{ margin: "16px 0 0", fontFamily: MONT, fontWeight: "800", fontSize: "clamp(48px, 5.6vw, 76px)", lineHeight: "1", letterSpacing: "-0.025em", textTransform: "uppercase" }}>Our <span style={{ color: "#4db846" }}>vehicles</span></h1>
    <p className="rise d1" style={{ margin: "20px 0 0", maxWidth: "560px", fontSize: "18px", lineHeight: "1.6", color: "#dfe5e1" }}>Clean, comfortable cars for every journey. From quick trips into town to airport runs with a full boot.</p>
  </div>
</header>

{/* ============ FLEET ============ */}
<section id="fleet" aria-labelledby="fleet-title" style={{ background: "#f4f6f3", padding: "104px 32px 112px" }}>
  <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
    <div style={{ textAlign: "center" }}>
      <p style={{ margin: "0", fontFamily: MONT, fontWeight: "700", fontSize: "18px", textTransform: "uppercase", color: "#2b7526" }}>Choose your ride</p>
      <h2 id="fleet-title" style={{ margin: "8px 0 0", fontFamily: MONT, fontWeight: "800", fontSize: "clamp(38px, 4.2vw, 56px)", lineHeight: "1.05", letterSpacing: "-0.02em", textTransform: "uppercase", color: "#0e120f" }}>Our fleet</h2>
    </div>
    <Fleet />
  </div>
</section>

</SiteShell>
  );
}
