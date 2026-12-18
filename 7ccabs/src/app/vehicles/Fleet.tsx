"use client";
/* eslint-disable @next/next/no-img-element -- 1:1 port of the design's plain <img> markup */

import Link from "next/link";
import { useState, type ReactNode } from "react";

const MONT = "var(--font-montserrat), sans-serif";
const ICON = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "#2b7526", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
const PEOPLE = <svg {...ICON}><circle cx="12" cy="8" r="4"></circle><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"></path></svg>;
const BAG = <svg {...ICON}><rect x="4" y="7" width="16" height="13" rx="2"></rect><path d="M9 7V4.5h6V7M9 11v5M15 11v5"></path></svg>;
const LEAF = <svg {...ICON}><path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"></path><path d="M5 19l7-7"></path></svg>;

type Kind = "estate" | "hatchback" | "mpv";
const FILTERS: { id: Kind | "all"; label: string }[] = [
  { id: "all", label: "All vehicles" },
  { id: "estate", label: "Estate" },
  { id: "hatchback", label: "Hatchback" },
  { id: "mpv", label: "People carrier" },
];

const CARS: { kind: Kind; img: string; alt: string; type: string; name: string; tags: [ReactNode, string][]; text: [string, string] }[] = [
  { kind: "estate", img: "/images/vehicles/corolla-touring-sports.webp", alt: "Navy Toyota Corolla Touring Sports estate, side view", type: "Hybrid estate", name: "Toyota Corolla Touring Sports",
    tags: [[PEOPLE, "4 passengers"], [BAG, "Large estate boot"], [LEAF, "Hybrid"]],
    text: ["Our go-to car for airport runs. The estate boot swallows big suitcases, golf bags and pushchairs with room to spare.", "It's quiet and smooth on the motorway, so longer trips to Bristol, Heathrow or Gatwick feel easy."] },
  { kind: "hatchback", img: "/images/vehicles/prius.webp", alt: "Silver Toyota Prius with Wiltshire Council private hire plate, side view", type: "Hybrid hatchback", name: "Toyota Prius",
    tags: [[PEOPLE, "5 passengers"], [BAG, "4 suitcases"], [LEAF, "Hybrid"]],
    text: ["A quiet, comfortable hybrid for everyday journeys around North Wiltshire.", "Ideal for trips into town, the station, appointments and nights out in Chippenham, Calne and Corsham."] },
  { kind: "mpv", img: "/images/vehicles/s-max.webp", alt: "Silver Ford S-Max people carrier, side view", type: "People carrier (MPV)", name: "Ford S-Max",
    tags: [[PEOPLE, "Up to 7 passengers"], [BAG, "Large boot"]],
    text: ["More room for groups and families. Book the S-Max when everyone is travelling together.", "Great for group nights out, family airport runs and trips with extra luggage."] },
];

const TAB = { height: "46px", padding: "0 24px", borderRadius: "999px", border: "2px solid", fontFamily: MONT, fontSize: "15px", cursor: "pointer" } as const;

export default function Fleet() {
  const [filter, setFilter] = useState<Kind | "all">("all");
  return (
    <>
      <div role="group" aria-label="Filter vehicles" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px", marginTop: "34px" }}>
        {FILTERS.map((f) => {
          const on = f.id === filter;
          return (
            <button key={f.id} type="button" className={on ? undefined : "ftab"} aria-pressed={on} onClick={() => setFilter(f.id)}
              style={on ? { ...TAB, borderColor: "#4db846", background: "#4db846", color: "#0a0c0b", fontWeight: "800" } : { ...TAB, borderColor: "#d5dcd6", background: "#ffffff", color: "#3a433d", fontWeight: "700" }}>{f.label}</button>
          );
        })}
      </div>
      {EVERY_CAR}
      <div style={{ display: "flex", flexDirection: "column", gap: "28px", marginTop: "28px" }}>
        {CARS.filter((c) => filter === "all" || filter === c.kind).map((c) => (
        <article key={c.kind} className="carrow" style={{ display: "grid", gridTemplateColumns: "minmax(0, 560px) minmax(0, 1fr)", gap: "56px", alignItems: "center", background: "#ffffff", borderRadius: "22px", padding: "36px 48px 36px 36px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
            <div style={{ background: "linear-gradient(180deg, #f4f6f3 0%, #e6ebe5 100%)", borderRadius: "16px", padding: "40px 28px 30px", display: "flex", alignItems: "flex-end", justifyContent: "center", minHeight: "250px" }}>
              <img src={c.img} alt={c.alt} style={{ width: "100%", maxWidth: "500px", height: "auto", display: "block", filter: "drop-shadow(0 14px 12px rgba(10,12,11,0.22))" }} />
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {c.tags.map(([icon, label]) => (
                <span key={label} style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "9px 16px", borderRadius: "999px", background: "#ffffff", border: "1px solid #dfe5df", fontSize: "14px", fontWeight: "600", color: "#1f2a22" }}>{icon}{label}</span>
              ))}
            </div>
          </div>
          <div>
            <p style={{ margin: "0", fontFamily: MONT, fontWeight: "700", fontSize: "15px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#2b7526" }}>{c.type}</p>
            <h3 style={{ margin: "8px 0 0", fontFamily: MONT, fontWeight: "800", fontSize: "34px", lineHeight: "1.1", letterSpacing: "-0.015em", color: "#0e120f" }}>{c.name}</h3>
            {c.text.map((t) => <p key={t} style={{ margin: "14px 0 0", fontSize: "17px", lineHeight: "1.7", color: "#4a544d" }}>{t}</p>)}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "22px", marginTop: "30px" }}>
              <Link className="btn-green" href="/#book" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "52px", padding: "0 26px", borderRadius: "999px", background: "#4db846", color: "#0a0c0b", textDecoration: "none", fontFamily: MONT, fontWeight: "800", fontSize: "16px" }}>Book this car<span className="sr-only">: {c.name}</span> <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></Link>
              <a className="svclink" href="tel:+447375414304" style={{ color: "#2b7526", fontWeight: "700", fontSize: "16px", textDecoration: "underline", textUnderlineOffset: "4px" }}>or call 07375 414304</a>
            </div>
          </div>
        </article>
        ))}
      </div>
    </>
  );
}

const BAR = { width: 26, height: 26, viewBox: "0 0 24 24", fill: "none", stroke: "#4db846", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
const LI = { display: "flex", alignItems: "center", gap: "12px", fontSize: "15px", fontWeight: "600", color: "#ffffff" } as const;
const EVERY_CAR = (
  <div style={{ marginTop: "40px", background: "#0a0c0b", borderRadius: "18px", padding: "26px 40px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "18px 40px" }}>
    <p style={{ margin: "0", fontFamily: MONT, fontWeight: "800", fontSize: "15px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4db846" }}>Every car</p>
    <ul style={{ listStyle: "none", margin: "0", padding: "0", flex: "1 1 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "18px 32px" }}>
      <li style={LI}><svg {...BAR}><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z"></path><path d="M8.5 12l2.5 2.5 4.5-5"></path></svg>Licensed by Wiltshire Council</li>
      <li style={LI}><svg {...BAR}><path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"></path><path d="M5 19l7-7"></path></svg>Hybrid cars</li>
      <li style={LI}><svg {...BAR}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"></path><path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7L19 16z"></path></svg>Clean and comfortable</li>
      <li style={LI}><svg {...BAR}><rect x="3" y="5.5" width="18" height="13" rx="2"></rect><path d="M3 10h18M7 15h4"></path></svg>Card or cash</li>
      <li style={LI}><svg {...BAR}><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"></path></svg>Day and night</li>
    </ul>
  </div>
);
