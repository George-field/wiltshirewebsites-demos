"use client";

import { useState } from "react";

const FIELD = { height: "52px", padding: "0 16px", border: "1px solid #d5dcd6", borderRadius: "10px", font: "inherit", fontSize: "16px", background: "#f5f7f5", color: "#0e120f" };
const ROW = { display: "flex", flexDirection: "column", gap: "7px" } as const;
const LABEL = { fontSize: "15px", fontWeight: "600", color: "#1c221e" };
const Req = () => <span aria-hidden="true" style={{ color: "#2b7526" }}>*</span>;

// ponytail: no backend yet, same as the booking forms; submit only shows the confirmation.
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent)
    return <div role="status" style={{ marginTop: "24px", padding: "22px 24px", borderRadius: "14px", background: "#eaf6e9", color: "#1d4f1a", fontSize: "16px", lineHeight: "1.55", textAlign: "center" }}><strong>Thanks, message sent.</strong> We&apos;ll get back to you as soon as we can.</div>;

  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "24px" }}>
      <div style={ROW}>
        <label htmlFor="ct-name" style={LABEL}>Your name <Req /></label>
        <input id="ct-name" name="name" type="text" placeholder="Your name" required className="field" style={FIELD} />
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
        <div style={{ ...ROW, flex: "1 1 200px", minWidth: "0" }}>
          <label htmlFor="ct-email" style={LABEL}>Email <Req /></label>
          <input id="ct-email" name="email" type="email" placeholder="you@example.com" required className="field" style={FIELD} />
        </div>
        <div style={{ ...ROW, flex: "1 1 200px", minWidth: "0" }}>
          <label htmlFor="ct-phone" style={LABEL}>Phone (optional)</label>
          <input id="ct-phone" name="phone" type="tel" placeholder="Your number" className="field" style={FIELD} />
        </div>
      </div>
      <div style={ROW}>
        <label htmlFor="ct-msg" style={LABEL}>Message <Req /></label>
        <textarea id="ct-msg" name="message" rows={6} placeholder="How can we help?" required className="field" style={{ ...FIELD, height: "auto", padding: "14px 16px", lineHeight: "1.5", resize: "vertical" }}></textarea>
      </div>
      <button className="btn-green" type="submit" style={{ alignSelf: "center", marginTop: "8px", display: "inline-flex", alignItems: "center", gap: "10px", height: "54px", padding: "0 40px", border: "0", borderRadius: "999px", background: "#4db846", color: "#0a0c0b", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "17px", cursor: "pointer" }}>Send <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></button>
      <p style={{ margin: "0", textAlign: "center", fontSize: "13px", color: "#5f6862" }}><Req /> Required</p>
    </form>
  );
}
