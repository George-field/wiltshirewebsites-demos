/* eslint-disable @next/next/no-img-element -- 1:1 port of the design's plain <img> markup */
// Content for the five Service-*.dc.html artboards; layout lives in _site/DetailPage.
import { seo } from "../_site/seo";
import type { ReactNode } from "react";
import { MONT, SERVICES } from "../_site/chrome";
import DetailPage, { META_ICON, type Quote } from "../_site/DetailPage";

type Service = {
  title: string;
  journey: string;
  media: ReactNode;
  lead: string;
  paras: string[];
  extra?: ReactNode;
  quote: Quote;
};

const PHOTO = { width: "100%", height: "auto", aspectRatio: "16 / 9", objectFit: "cover", display: "block", borderRadius: "20px" } as const;
const Tick = () => (
  <span style={{ flex: "0 0 auto", width: "24px", height: "24px", borderRadius: "50%", background: "#4db846", color: "#0a0c0b", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></span>
);

export const DETAILS: Record<string, Service> = {
  "airport-transfers": {
    title: "Airport transfers",
    journey: "airport",
    media: <img src="/images/services/airport.jpg" alt="Airport terminals: Heathrow with a plane taking off, an arrivals entrance at dusk and a busy departures hall" style={PHOTO} />,
    lead: "On time, every time. We take you from your door to the terminal and bring you home again when you land.",
    paras: [
      "Early flight or late arrival, we work around your times. Book ahead with your flight details and we will be there when you need us. We keep in touch while you are away, so you know exactly when your driver will be waiting.",
      "You travel in a clean, comfortable car with room for you and your bags. We have taken customers to Heathrow and Bristol, and we are happy to quote for other airports too.",
    ],
    extra: (
      <section aria-labelledby="boot-title" style={{ margin: "36px 0 0", display: "flex", flexWrap: "wrap", gap: "0", borderRadius: "18px", overflow: "hidden", background: "#ffffff" }}>
        <img src="/images/services/boot.jpg" alt="The open boot of the 7C's Cabs Toyota Corolla estate, empty and ready for luggage" style={{ flex: "1 1 300px", minWidth: "0", width: "100%", height: "300px", objectFit: "cover", display: "block" }} />
        <div style={{ flex: "1 1 300px", minWidth: "0", padding: "28px 30px" }}>
          <p style={{ margin: "0", fontFamily: MONT, fontWeight: "700", fontSize: "13px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#2b7526" }}>Boot space</p>
          <h2 id="boot-title" style={{ margin: "8px 0 0", fontFamily: MONT, fontWeight: "800", fontSize: "24px", lineHeight: "1.15", textTransform: "uppercase", color: "#0e120f" }}>Room for all your luggage</h2>
          <p style={{ margin: "12px 0 0", fontSize: "16px", lineHeight: "1.65", color: "#3a433d" }}>Our Toyota Corolla estate has a large boot, so there is plenty of space for suitcases and hand luggage. No squeezing bags onto laps on the way to the airport.</p>
          <ul style={{ listStyle: "none", margin: "16px 0 0", padding: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
            {["Large estate boot", "Space for suitcases and hand luggage", "Licensed for up to 4 passengers"].map((t) => (
              <li key={t} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "16px", color: "#1c221e" }}><Tick />{t}</li>
            ))}
          </ul>
        </div>
      </section>
    ),
    quote: { text: "“We booked Nick to collect us from Heathrow. He kept in contact while we were away and arrived exactly when he said he would.”", name: "Jenny & Andy Birch", source: "Google review", img: "/images/reviews/jenny-andy-birch.png" },
  },
  "nights-out-and-events": {
    title: "Nights out and events",
    journey: "night",
    media: <img src="/images/services/nights-out.jpg" alt="A town-centre hotel lit up at dusk, with flags and hanging baskets along its front" style={PHOTO} />,
    lead: "Travel together, arrive in style. Enjoy your evening and leave the driving to us.",
    paras: [
      "Dinners, parties, birthdays and gigs. We drop you at the door and pick you up when the night is over, even late. Booking your ride home in advance means no waiting around at the end of the night.",
      "Our cars are clean and comfortable, and our driver is local and friendly, so getting home is the easy part of the evening.",
    ],
    quote: { text: "“After being let down by our local taxi service late on a Saturday, I called 7C’s Cabs and they picked us up just before 1am.”", name: "Andi Phillips", source: "Local Guide on Google" },
  },
  weddings: {
    title: "Weddings",
    journey: "wedding",
    media: (
      <figure style={{ margin: "0" }}>
        <img src="/images/services/weddings.jpg" alt="An outdoor wedding ceremony set up under a wooden gazebo, with rows of white chairs on a terrace" style={{ ...PHOTO, aspectRatio: "3 / 2" }} />
        <figcaption style={{ marginTop: "10px", fontSize: "13px", color: "#5f6862" }}>Photo courtesy of Bowood</figcaption>
      </figure>
    ),
    lead: "Make an entrance on the big day. Spotless, comfortable rides for the couple and their guests.",
    paras: [
      "Getting everyone to the ceremony and on to the reception takes planning. Tell us your times and venues and we will plan the journeys around your day, from the first pickup to the last ride home.",
      "Guests from out of town can book with us too, so nobody is left looking for a lift after the celebrations.",
    ],
    quote: { text: "“We are from out of town and went to a wedding. 7C’s Cabs was punctual and polite, and kept us informed of how long all of our trips would take.”", name: "Aaron Latimer", source: "Google review" },
  },
  "local-and-long-distance": {
    title: "Local and long distance",
    journey: "local",
    media: <img src="/images/hero-bg.jpg" alt="Calne town hall, a Wiltshire market cross and the Flemish Weaver pub" style={PHOTO} />,
    lead: "Wherever you need to go. A quick hop across town or a long run up the motorway.",
    paras: [
      "We cover Calne, Chippenham, Corsham, Castle Combe, Colerne and Cherhill, and everywhere in between. Shopping trips, appointments, the train station or a night away, just tell us where and when.",
      "Going further? We take longer journeys too. Call or book online and we will give you a price before you travel.",
    ],
    quote: { text: "“Nick is a great guy. Easy to get hold of, always on time and reliable. It’s brilliant having a good service like 7C’s Cabs in Calne!”", name: "Luke Bennett", source: "Google review" },
  },
  "safe-reliable-and-trusted": {
    title: "Safe, reliable and trusted",
    journey: "",
    media: (
      <div style={{ position: "relative", height: "440px", borderRadius: "20px", overflow: "hidden", background: "#0f1311", display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "0 32px 44px" }}>
        <div aria-hidden="true" style={{ position: "absolute", left: "50%", top: "46%", width: "560px", height: "560px", margin: "-280px 0 0 -280px", borderRadius: "50%", background: "radial-gradient(circle, rgba(77,184,70,0.25) 0%, rgba(77,184,70,0) 65%)" }}></div>
        <div aria-hidden="true" style={{ position: "absolute", left: "14%", right: "14%", bottom: "34px", height: "40px", borderRadius: "50%", background: "radial-gradient(ellipse at center, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 70%)" }}></div>
        <img src="/images/cars.webp" alt="Two 7C's Cabs cars, each with a Wiltshire Council private hire plate" style={{ position: "relative", width: "88%", maxHeight: "380px", objectFit: "contain", display: "block" }} />
      </div>
    ),
    lead: "Your journey is our priority, from the moment you book to the moment you arrive.",
    paras: [
      "7C’s Cabs is a licensed private hire firm, and every car carries its Wiltshire Council private hire plate. We turn up when we say we will and let you know if anything changes.",
      "Our cars are kept clean and comfortable, and our driver knows the local roads well. It is why so many of our customers book with us again.",
    ],
    quote: { text: "“Excellent service. Cannot recommend Nick enough. Nice to have another local taxi firm that’s reliable and safe for us to use!”", name: "Emma Haskins", source: "Facebook recommendation" },
  },
};

const SEO: Record<string, [string, string]> = {
  "airport-transfers": ["Airport Transfers from Chippenham, Calne & Corsham | 7C's Cabs", "Airport taxis from North Wiltshire to Heathrow, Bristol and beyond. On time, room for your luggage, and we keep in touch while you are away. Call 07375 414304."],
  "nights-out-and-events": ["Nights Out & Event Taxis in North Wiltshire | 7C's Cabs", "Taxis for nights out, parties, dinners and events across Chippenham, Calne and Corsham. Book your ride home in advance. Call 07375 414304."],
  weddings: ["Wedding Taxis in North Wiltshire | 7C's Cabs", "Spotless, comfortable wedding taxis for the couple and their guests, planned around your day from first pickup to last ride home. Call 07375 414304."],
  "local-and-long-distance": ["Local & Long Distance Taxis in Wiltshire | 7C's Cabs", "Local taxis across Calne, Chippenham, Corsham and the villages, plus longer journeys with a price before you travel. Call 07375 414304."],
  "safe-reliable-and-trusted": ["Safe, Licensed Private Hire in Wiltshire | 7C's Cabs", "A licensed private hire firm with Wiltshire Council plates, clean cars and a friendly local driver who turns up when we say. Call 07375 414304."],
};

export const serviceMetadata = (slug: string) => seo(SEO[slug][0], SEO[slug][1], `/services/${slug}`);

export default function ServiceDetail({ slug }: { slug: string }) {
  const s = DETAILS[slug];
  return (
    <DetailPage
      section="services"
      parent={{ label: "Services", href: "/services" }}
      crumb={s.title}
      heading={s.title}
      media={s.media}
      meta2={{ icon: <svg {...META_ICON}><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>, text: "Covering North Wiltshire" }}
      lead={s.lead}
      paras={s.paras}
      extra={s.extra}
      quote={s.quote}
      cta="Book this journey"
      journey={s.journey}
      list={{ title: "Our services", items: SERVICES.map((o) => ({ href: `/services/${o.slug}`, title: o.title })), current: `/services/${slug}` }}
    />
  );
}
