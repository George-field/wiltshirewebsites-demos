"use client";

import { useState } from "react";

const FIELD = { height: "48px", padding: "0 14px", border: "1px solid #d5dcd6", borderRadius: "10px", font: "inherit", fontSize: "15px", background: "#f5f7f5", color: "#0e120f" };
const ROW = { display: "flex", flexDirection: "column", gap: "7px" } as const;
const LABEL = { fontSize: "14px", fontWeight: "600", color: "#1c221e" };

const INPUTS = [
  { id: "bk-name", name: "name", label: "Full name", type: "text", placeholder: "Your name" },
  { id: "bk-phone", name: "phone", label: "Phone number", type: "tel", placeholder: "Your number" },
  { id: "bk-from", name: "from", label: "Pickup", type: "text", placeholder: "Pickup address" },
  { id: "bk-to", name: "to", label: "Drop-off", type: "text", placeholder: "Where to?" },
  { id: "bk-when", name: "when", label: "Date and time", type: "text", placeholder: "e.g. Fri 6pm" },
];

// ponytail: no backend yet, same as the homepage BookingForm; submit only shows the confirmation.
export default function SidebarBookingForm({ journey, pickup = "Pickup address" }: { journey: string; pickup?: string }) {
  const [sent, setSent] = useState(false);

  if (sent)
    return <div role="status" style={{ padding: "18px 20px", borderRadius: "12px", background: "#eaf6e9", color: "#1d4f1a", fontSize: "15px", lineHeight: "1.5" }}><strong>Thanks, request received.</strong> We&apos;ll call or text shortly to confirm your fare.</div>;

  return (
    <>
      <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        {INPUTS.map((f) => (
          <div key={f.id} style={ROW}>
            <label htmlFor={f.id} style={LABEL}>{f.label}</label>
            <input id={f.id} name={f.name} type={f.type} placeholder={f.name === "from" ? pickup : f.placeholder} className="field" style={FIELD} />
          </div>
        ))}
        <div style={ROW}>
          <label htmlFor="bk-type" style={LABEL}>Journey type</label>
          <select id="bk-type" name="type" defaultValue={journey} className="field" style={FIELD}>
            <option value="">Choose a journey</option>
            <option value="local">Local</option>
            <option value="airport">Airport transfer</option>
            <option value="night">Night out or event</option>
            <option value="wedding">Wedding</option>
            <option value="long">Long distance</option>
          </select>
        </div>
        <button className="btn-green" type="submit" style={{ marginTop: "6px", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", height: "52px", border: "0", borderRadius: "999px", background: "#4db846", color: "#0a0c0b", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "16px", cursor: "pointer" }}>Request a quote <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></button>
      </form>
      <p style={{ margin: "14px 0 0", fontSize: "14px", color: "#556058", textAlign: "center" }}>We&apos;ll call or text to confirm your fare.</p>
    </>
  );
}
