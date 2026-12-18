"use client";

import { useState } from "react";

// ponytail: no backend yet; submit only shows the confirmation. Wire to an API route / email when ready.
export default function BookingForm() {
  const [sent, setSent] = useState(false);

  if (sent)
    return (
  <div role="status" style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 22px", borderRadius: "10px", background: "#eaf6e9", color: "#1d4f1a" }}>
    <span style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#4db846", color: "#0a0c0b", display: "flex", alignItems: "center", justifyContent: "center", flex: "0 0 auto" }}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
    </span>
    <span style={{ fontSize: "16px", lineHeight: "1.5" }}><strong>Thanks, request received.</strong> We&apos;ll call or text shortly to confirm your fare.</span>
  </div>
    );

  return (
  <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "16px" }}>
    <div style={{ flex: "1 1 180px", minWidth: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
      <label htmlFor="b-name" style={{ fontSize: "16px", fontWeight: "500", color: "#1c221e" }}>Full name</label>
      <input className="field" id="b-name" name="name" type="text" placeholder="Your name" style={{ height: "52px", padding: "0 16px", border: "1px solid #d5dcd6", borderRadius: "8px", font: "inherit", fontSize: "16px", background: "#f5f7f5", color: "#0e120f" }} />
    </div>
    <div style={{ flex: "1 1 180px", minWidth: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
      <label htmlFor="b-phone" style={{ fontSize: "16px", fontWeight: "500", color: "#1c221e" }}>Phone number</label>
      <input className="field" id="b-phone" name="phone" type="tel" placeholder="Your number" style={{ height: "52px", padding: "0 16px", border: "1px solid #d5dcd6", borderRadius: "8px", font: "inherit", fontSize: "16px", background: "#f5f7f5", color: "#0e120f" }} />
    </div>
    <div style={{ flex: "1 1 180px", minWidth: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
      <label htmlFor="b-from" style={{ fontSize: "16px", fontWeight: "500", color: "#1c221e" }}>Pickup</label>
      <input className="field" id="b-from" name="from" type="text" placeholder="Pickup address" style={{ height: "52px", padding: "0 16px", border: "1px solid #d5dcd6", borderRadius: "8px", font: "inherit", fontSize: "16px", background: "#f5f7f5", color: "#0e120f" }} />
    </div>
    <div style={{ flex: "1 1 180px", minWidth: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
      <label htmlFor="b-to" style={{ fontSize: "16px", fontWeight: "500", color: "#1c221e" }}>Drop-off</label>
      <input className="field" id="b-to" name="to" type="text" placeholder="Where to?" style={{ height: "52px", padding: "0 16px", border: "1px solid #d5dcd6", borderRadius: "8px", font: "inherit", fontSize: "16px", background: "#f5f7f5", color: "#0e120f" }} />
    </div>
    <div style={{ flex: "1 1 180px", minWidth: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
      <label htmlFor="b-when" style={{ fontSize: "16px", fontWeight: "500", color: "#1c221e" }}>Date and time</label>
      <input className="field" id="b-when" name="when" type="text" placeholder="e.g. Fri 6pm" style={{ height: "52px", padding: "0 16px", border: "1px solid #d5dcd6", borderRadius: "8px", font: "inherit", fontSize: "16px", background: "#f5f7f5", color: "#0e120f" }} />
    </div>
    <button className="btn-green" type="submit" style={{ flex: "0 0 auto", display: "inline-flex", alignItems: "center", gap: "12px", height: "52px", padding: "0 28px", border: "0", borderRadius: "999px", background: "#4db846", color: "#0a0c0b", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "17px", cursor: "pointer" }}>Submit<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></button>
  </form>
  );
}
