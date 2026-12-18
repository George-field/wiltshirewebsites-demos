/* eslint-disable @next/next/no-img-element -- 1:1 port of the design's plain <img> markup */
// Article + sidebar layout shared by the Service-*.dc.html and Area-*.dc.html artboards.
import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow, MONT, Phone, SiteShell, Stars } from "./chrome";
import SidebarBookingForm from "./SidebarBookingForm";

export type Quote = { text: string; name: string; source: string; img?: string };

export const META_ICON = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
const BTN = { display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "54px", padding: "0 26px", borderRadius: "999px", textDecoration: "none", fontFamily: MONT, fontWeight: "800", fontSize: "16px" } as const;
const ROW = { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", padding: "12px 0", borderBottom: "1px solid #e6ebe7" } as const;

type Props = {
  section: "services" | "areas";
  parent: { label: string; href: string };
  crumb: string;
  heading: ReactNode;
  // Area pages blur their own photo behind the header; service pages use the shared town collage.
  headerImg?: string;
  media: ReactNode;
  meta2: { icon: ReactNode; text: string };
  lead: string;
  paras: string[];
  extra?: ReactNode;
  quote: Quote;
  cta: string;
  // Optional boxed call to action (area pages); otherwise just the two buttons.
  ctaBox?: { heading: string; text: string };
  journey: string;
  pickup?: string;
  list: { title: string; items: { href: string; title: string }[]; current: string };
};

export default function DetailPage(p: Props) {
  const buttons = (
    <>
      <a className="btn-green" href="#book" style={{ ...BTN, background: "#4db846", color: "#0a0c0b" }}>{p.cta} <Arrow /></a>
      <a className="btn-dark" href="tel:+447375414304" style={{ ...BTN, background: "#0a0c0b", color: "#ffffff" }}><span style={{ color: "#4db846", display: "flex" }}><Phone /></span>Call 07375 414304</a>
    </>
  );
  return (
<SiteShell section={p.section} bookHref="#book">

{/* ============ PAGE HEADER ============ */}
<header id="top" style={{ position: "relative", overflow: "hidden", background: "#0a0c0b", color: "#ffffff" }}>
  <img src={p.headerImg ?? "/images/hero-bg.jpg"} alt="" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 45%", filter: p.headerImg ? "blur(2px)" : undefined }} />
  <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: p.headerImg ? "linear-gradient(90deg, rgba(10,12,11,0.92) 0%, rgba(10,12,11,0.78) 55%, rgba(10,12,11,0.6) 100%)" : "linear-gradient(90deg, rgba(10,12,11,0.9) 0%, rgba(10,12,11,0.75) 55%, rgba(10,12,11,0.55) 100%)" }}></div>
  <div style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "80px 32px 88px" }}>
    <nav aria-label="Breadcrumb">
      <ol style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px", fontSize: "15px", fontWeight: "500", color: "#cfd6d1" }}>
        <li><Link href="/" style={{ color: "#4db846", textDecoration: "none" }}>Home</Link></li>
        <li aria-hidden="true" style={{ color: "#6f7a73" }}>{"//"}</li>
        <li><Link href={p.parent.href} style={{ color: "#4db846", textDecoration: "none" }}>{p.parent.label}</Link></li>
        <li aria-hidden="true" style={{ color: "#6f7a73" }}>{"//"}</li>
        <li aria-current="page">{p.crumb}</li>
      </ol>
    </nav>
    <h1 className="rise" style={{ margin: "16px 0 0", fontFamily: MONT, fontWeight: "800", fontSize: "clamp(44px, 5vw, 68px)", lineHeight: "1.02", letterSpacing: "-0.025em", textTransform: "uppercase" }}>{p.heading}</h1>
  </div>
</header>

{/* ============ ARTICLE + SIDEBAR ============ */}
<section style={{ padding: "72px 32px 96px" }}>
  <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "40px 48px" }}>
    <article style={{ flex: "999 1 560px", minWidth: "0" }}>
      {p.media}
      <ul style={{ listStyle: "none", margin: "22px 0 0", padding: "0 0 20px", display: "flex", flexWrap: "wrap", gap: "10px 28px", borderBottom: "1px solid #dfe5e0", fontSize: "15px", color: "#4a544d" }}>
        <li style={{ display: "flex", alignItems: "center", gap: "8px" }}><span style={{ color: "#2f8a2a", display: "flex" }}><svg {...META_ICON}><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg></span>Available day and night</li>
        <li style={{ display: "flex", alignItems: "center", gap: "8px" }}><span style={{ color: "#2f8a2a", display: "flex" }}>{p.meta2.icon}</span>{p.meta2.text}</li>
        <li style={{ display: "flex", alignItems: "center", gap: "8px" }}><span style={{ color: "#2f8a2a", display: "flex" }}><Phone /></span><a href="tel:+447375414304" style={{ color: "#2b7526", fontWeight: "600" }}>07375 414304</a></li>
      </ul>
      <p style={{ margin: "28px 0 0", fontSize: "21px", lineHeight: "1.6", fontWeight: "600", color: "#0e120f" }}>{p.lead}</p>
      {p.paras.map((t) => <p key={t} style={{ margin: "18px 0 0", fontSize: "17px", lineHeight: "1.75", color: "#3a433d" }}>{t}</p>)}
      {p.extra}
      <figure style={{ margin: "32px 0 0", padding: "28px 32px", borderRadius: "18px", background: "#ffffff" }}>
        <Stars size={18} gap="4px" />
        <blockquote style={{ margin: "16px 0 0", fontSize: "20px", lineHeight: "1.55", color: "#141816" }}>{p.quote.text}</blockquote>
        {p.quote.img ? (
        <figcaption style={{ marginTop: "18px", display: "flex", alignItems: "center", gap: "14px" }}>
          <img src={p.quote.img} alt="" style={{ width: "48px", height: "48px", borderRadius: "50%", objectFit: "cover", display: "block", flex: "0 0 auto" }} />
          <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span style={{ fontWeight: "600", fontSize: "16px", color: "#141816" }}>{p.quote.name}</span>
            <span style={{ fontSize: "14px", color: "#5f6862" }}>{p.quote.source}</span>
          </span>
        </figcaption>
        ) : (
        <figcaption style={{ marginTop: "14px", fontSize: "15px", color: "#4a544d" }}><strong style={{ color: "#141816" }}>{p.quote.name}</strong> · {p.quote.source}</figcaption>
        )}
      </figure>
      {p.ctaBox ? (
      <section aria-labelledby="cta-title" style={{ marginTop: "32px", padding: "30px 32px", borderRadius: "18px", background: "#eaf6e9" }}>
        <h2 id="cta-title" style={{ margin: "0", fontFamily: MONT, fontWeight: "800", fontSize: "24px", lineHeight: "1.15", textTransform: "uppercase", color: "#0e120f" }}>{p.ctaBox.heading}</h2>
        <p style={{ margin: "10px 0 0", fontSize: "17px", lineHeight: "1.65", color: "#3a433d" }}>{p.ctaBox.text}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "20px" }}>{buttons}</div>
      </section>
      ) : (
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "32px" }}>{buttons}</div>
      )}
    </article>
    <div style={{ flex: "1 1 340px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
      <aside id="book" aria-labelledby="book-title" style={{ background: "#ffffff", borderRadius: "20px", overflow: "hidden", boxShadow: "0 20px 50px rgba(10,12,11,0.1)" }}>
        <div style={{ background: "#2b6e26", padding: "20px 28px" }}>
          <h2 id="book-title" style={{ margin: "0", fontFamily: MONT, fontWeight: "800", fontSize: "22px", textTransform: "uppercase", color: "#ffffff" }}>Book a taxi</h2>
        </div>
        <div style={{ padding: "24px 28px 28px" }}>
          <SidebarBookingForm journey={p.journey} pickup={p.pickup} />
        </div>
      </aside>
      <nav aria-labelledby="list-title" style={{ background: "#ffffff", borderRadius: "20px", padding: "26px 28px 18px" }}>
        <h2 id="list-title" style={{ margin: "0", fontFamily: MONT, fontWeight: "800", fontSize: "18px", textTransform: "uppercase", color: "#0e120f" }}>{p.list.title}</h2>
        <ul style={{ listStyle: "none", margin: "10px 0 0", padding: "0", fontSize: "16px" }}>
          {p.list.items.map((o) => (
          <li key={o.href}>
            {o.href === p.list.current ? (
              <span aria-current="page" style={{ ...ROW, fontWeight: "700", color: "#2b7526" }}>{o.title}</span>
            ) : (
              <Link className="svclink" href={o.href} style={{ ...ROW, color: "#1c221e", textDecoration: "none" }}>{o.title}<span style={{ color: "#4db846", display: "flex" }}><Arrow /></span></Link>
            )}
          </li>
          ))}
        </ul>
      </nav>
      <div style={{ background: "#0a0c0b", color: "#ffffff", borderRadius: "20px", padding: "26px 28px" }}>
        <p style={{ margin: "0", fontFamily: MONT, fontWeight: "700", fontSize: "13px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#cfe9cc" }}>Prefer to talk?</p>
        <a href="tel:+447375414304" style={{ display: "inline-flex", alignItems: "center", gap: "10px", marginTop: "10px", color: "#ffffff", textDecoration: "none", fontFamily: MONT, fontWeight: "800", fontSize: "26px" }}><span style={{ color: "#4db846", display: "flex" }}><Phone /></span>07375 414304</a>
        <p style={{ margin: "8px 0 0", fontSize: "15px", color: "#b9c2bc" }}>Available day and night.</p>
      </div>
    </div>
  </div>
</section>

</SiteShell>
  );
}
