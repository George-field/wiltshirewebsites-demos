/* eslint-disable @next/next/no-img-element -- 1:1 port of the design's plain <img> markup */
// Content for the six Area-*.dc.html artboards; layout lives in _site/DetailPage.
// Slugs, titles, H1s and copy follow the search terms people use ("chippenham taxis", "taxi calne", ...).
import { seo } from "../_site/seo";
import Link from "next/link";
import type { ReactNode } from "react";
import { MONT } from "../_site/chrome";
import DetailPage, { META_ICON, type Quote } from "../_site/DetailPage";

type Area = {
  name: string;
  img: string;
  alt: string;
  ratio: string;
  thumb: string;
  title: string;
  description: string;
  blurb: string;
  lead: string;
  paras: string[];
  sections: { h2: string; body: ReactNode }[];
  quote: Quote;
};

const review = (text: string, name: string, file: string): Quote => ({ text, name, source: "Google review", img: `/images/reviews/${file}.png` });
const svc = (slug: string, label: string) => <Link href={`/services/${slug}`} style={{ color: "#2b7526", fontWeight: "600" }}>{label}</Link>;

export const AREAS: Record<string, Area> = {
  "chippenham-taxis": {
    name: "Chippenham", img: "/images/areas/chippenham.jpg", ratio: "4 / 3", thumb: "/images/areas/chippenham-thumb.jpg",
    alt: "The Buttercross in Chippenham Market Place",
    title: "Chippenham Taxis | Local Taxi Service & Airport Transfers | 7C's Cabs",
    description: "Need a taxi in Chippenham? 7C's Cabs is a local Chippenham taxi company for station pickups, nights out and airport transfers, day and night. Call 07375 414304.",
    blurb: "Taxis in Chippenham for the station, the town centre, nights out and airport transfers.",
    lead: "Looking for a taxi in Chippenham? 7C’s Cabs is a local Chippenham taxi company covering the whole town, day and night.",
    paras: [
      "We pick up from Chippenham railway station, the town centre and homes right across Chippenham, and out to the villages around it. Shopping trips, appointments, work runs and nights out, just tell us where and when.",
      "Our Chippenham taxi service is private hire, so you book ahead by phone or online and we confirm your fare before you travel.",
    ],
    sections: [
      { h2: "Chippenham station taxis", body: <>Catching a train or coming home on one? Book a taxi to or from Chippenham station and we will be there to meet you. Tell us your train time and we will plan around it.</> },
      { h2: "Airport transfers from Chippenham", body: <>We have taken customers from Chippenham to Heathrow and Bristol, and we are happy to quote for other airports and longer journeys too. See our {svc("airport-transfers", "airport transfers")}, or book us for {svc("nights-out-and-events", "nights out and events")} and {svc("weddings", "weddings")} in Chippenham.</> },
    ],
    quote: review("“I have used Nick a few times now and would absolutely recommend him. He’s prompt, friendly and reliable.”", "Natasha Brown", "natasha-brown"),
  },
  "calne-taxis": {
    name: "Calne", img: "/images/areas/calne.jpg", ratio: "799 / 428", thumb: "/images/areas/calne-thumb.jpg",
    alt: "Calne Town Hall and its clock tower",
    title: "Calne Taxis | Your Local Taxi in Calne | 7C's Cabs",
    description: "Calne taxis from a local, friendly firm. Trips around town, Chippenham station and airport transfers from Calne, day and night. Call 07375 414304.",
    blurb: "Your local taxi in Calne. Quick trips around town, rides to Chippenham station and airport runs.",
    lead: "Your local taxi in Calne. A friendly, reliable taxi firm that knows the town and the roads around it.",
    paras: [
      "Quick trips around Calne, the run to Chippenham station or a night out in town, call or book online and we will be there.",
      "We cover Calne, Cherhill and the villages nearby, so wherever you are heading we can get you there.",
    ],
    sections: [
      { h2: "Taxi service in Calne", body: <>Need a taxi in Calne for the shops, an appointment or a night out? Our Calne taxi service runs day and night. Book ahead and we will confirm your fare before you travel.</> },
      { h2: "Airport transfers from Calne", body: <>Flying from Heathrow or Bristol? We run {svc("airport-transfers", "airport transfers")} from Calne with a large estate boot for your luggage, and we keep in touch while you are away so your ride home is waiting.</> },
    ],
    quote: review("“Nick is a great guy. Easy to get hold of, always on time and reliable. It’s brilliant having a good service like 7C’s Cabs in Calne!”", "Luke Bennett", "luke-bennett"),
  },
  "corsham-taxis": {
    name: "Corsham", img: "/images/areas/corsham.jpg", ratio: "697 / 440", thumb: "/images/areas/corsham-thumb.jpg",
    alt: "One of Corsham's peacocks outside the gates of a stone manor",
    title: "Corsham Taxis | Taxi in Corsham & Airport Transfers | 7C's Cabs",
    description: "Reliable Corsham taxis for local trips, Chippenham station, Bath and airport transfers from Corsham, day and night. Call 07375 414304.",
    blurb: "A taxi in Corsham for the high street, appointments and longer journeys further afield.",
    lead: "Reliable Corsham taxis for local trips and longer journeys.",
    paras: [
      "We pick up across Corsham, from the high street to homes on the edge of town, and take you wherever you need to go. Chippenham station, Bath or further afield.",
      "Book your taxi in Corsham by phone or online, and we will confirm your fare before you travel.",
    ],
    sections: [
      { h2: "Taxi service in Corsham", body: <>Shopping, appointments, work or a night out, our Corsham taxi service runs day and night and takes bookings late into the evening.</> },
      { h2: "Airport transfers from Corsham", body: <>Flying out? Our {svc("airport-transfers", "airport transfers")} from Corsham run day and night, with plenty of room in the boot for your luggage.</> },
    ],
    quote: review("“This company is by far the best around our area. It takes bookings after 9 o’clock in the evening and is 100% reliable.”", "Dorina Stefanics", "dorina-stefanics"),
  },
  "castle-combe-taxis": {
    name: "Castle Combe", img: "/images/areas/castle-combe.jpg", ratio: "599 / 512", thumb: "/images/areas/castle-combe-thumb.jpg",
    alt: "The main street of Castle Combe with its stone cottages",
    title: "Castle Combe Taxis | Taxis to the Village & Circuit | 7C's Cabs",
    description: "Castle Combe taxis to and from the village, the race circuit, weddings and events nearby. Book your ride home in advance. Call 07375 414304.",
    blurb: "Rides to and from the village, the race circuit and the venues nearby.",
    lead: "Getting to and from Castle Combe is easy with 7C’s Cabs.",
    paras: [
      "Visiting the village, heading to the race circuit or going to a wedding or event nearby? We will pick you up and drop you off right where you need to be.",
      "Book your ride home before you go, so you can relax and enjoy your day without worrying about the drive.",
    ],
    sections: [
      { h2: "Taxis to Castle Combe Circuit", body: <>Race days and track events are easier without parking. Book a taxi to Castle Combe Circuit and arrange your pickup for the end of the day.</> },
      { h2: "Weddings and events near Castle Combe", body: <>Guests travelling to a wedding or event near Castle Combe can book with us too. See our {svc("weddings", "wedding taxis")} and {svc("nights-out-and-events", "event transport")}.</> },
    ],
    quote: review("“We are from out of town and went to a wedding. 7C’s Cabs was punctual and polite, and kept us informed of how long all of our trips would take.”", "Aaron Latimer", "aaron-latimer"),
  },
  "colerne-taxis": {
    name: "Colerne", img: "/images/areas/colerne.jpg", ratio: "300 / 289", thumb: "/images/areas/colerne-thumb.jpg",
    alt: "Rooftops and the village street of Colerne seen from above",
    title: "Colerne Taxis | Local Taxi to Chippenham, Corsham & Bath | 7C's Cabs",
    description: "Colerne taxis, day and night. Local journeys to Chippenham, Corsham and Bath, plus airport transfers from Colerne. Call 07375 414304.",
    blurb: "Reliable pickups from Colerne to Chippenham, Corsham, Bath and the airports.",
    lead: "Local Colerne taxis, day and night.",
    paras: [
      "Colerne sits up on the hill between Chippenham, Corsham and Bath, and we cover journeys to all three. Shopping, appointments, the station or a night out, just let us know.",
      "Book your taxi in Colerne by phone or online, and we will confirm your fare before you travel.",
    ],
    sections: [
      { h2: "Taxi service in Colerne", body: <>From the village to Chippenham station, Corsham or Bath, our Colerne taxi service gets you there on time, with a friendly local driver.</> },
      { h2: "Airport transfers from Colerne", body: <>We run {svc("airport-transfers", "airport transfers")} from Colerne too, and we are happy to quote for any {svc("local-and-long-distance", "longer journey")}.</> },
    ],
    quote: review("“Used 7C’s for the first time a couple of weeks ago and was very impressed with the service. Driver was on time and was very friendly and courteous.”", "Allison Carey", "allison-carey"),
  },
  "cherhill-taxis": {
    name: "Cherhill", img: "/images/areas/cherhill.jpg", ratio: "750 / 430", thumb: "/images/areas/cherhill-thumb.jpg",
    alt: "The Cherhill White Horse cut into the chalk hillside",
    title: "Cherhill Taxis | Taxi to Calne & Chippenham | 7C's Cabs",
    description: "Cherhill taxis from just down the road in Calne. Journeys to Calne, Chippenham station and airport transfers, day and night. Call 07375 414304.",
    blurb: "Taxis from Cherhill, below the White Horse, to Calne, Chippenham and beyond.",
    lead: "Cherhill taxis, from just below the White Horse.",
    paras: [
      "Cherhill is just outside Calne, so we are never far away. We will take you into Calne, to Chippenham station or further afield.",
      "Book your taxi in Cherhill by phone or online, and we will confirm your fare before you travel.",
    ],
    sections: [
      { h2: "Taxi service in Cherhill", body: <>Everyday journeys, {svc("nights-out-and-events", "nights out")} and trips into Calne or Chippenham are all covered, day and night.</> },
      { h2: "Airport transfers from Cherhill", body: <>Heading to Heathrow or Bristol? Book {svc("airport-transfers", "airport transfers")} from Cherhill with room in the boot for your bags.</> },
    ],
    quote: review("“Great service and great price. I will definitely be using this service again in the future!”", "Ryan Veal", "ryan-veal"),
  },
};

export const areaMetadata = (slug: string) => seo(AREAS[slug].title, AREAS[slug].description, `/areas/${slug}`);

export default function AreaDetail({ slug }: { slug: string }) {
  const a = AREAS[slug];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    name: `${a.name} taxis`,
    provider: { "@type": "LocalBusiness", name: "7C's Cabs", telephone: "+447375414304" },
    areaServed: { "@type": "Place", name: `${a.name}, Wiltshire` },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <DetailPage
        section="areas"
        parent={{ label: "Areas", href: "/areas" }}
        crumb={a.name}
        heading={<><span style={{ color: "#4db846" }}>{a.name}</span> taxis</>}
        headerImg={a.img}
        media={<img src={a.img} alt={a.alt} style={{ width: "100%", height: "auto", maxHeight: "520px", aspectRatio: a.ratio, objectFit: "cover", display: "block", borderRadius: "20px" }} />}
        meta2={{ icon: <svg {...META_ICON}><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"></path></svg>, text: `Airport transfers from ${a.name}` }}
        lead={a.lead}
        paras={a.paras}
        extra={a.sections.map((s) => (
          <section key={s.h2} style={{ marginTop: "32px" }}>
            <h2 style={{ margin: "0", fontFamily: MONT, fontWeight: "800", fontSize: "22px", lineHeight: "1.2", textTransform: "uppercase", color: "#0e120f" }}>{s.h2}</h2>
            <p style={{ margin: "12px 0 0", fontSize: "17px", lineHeight: "1.75", color: "#3a433d" }}>{s.body}</p>
          </section>
        ))}
        quote={a.quote}
        cta={`Book a ${a.name} taxi`}
        ctaBox={{ heading: `Need a taxi in ${a.name}?`, text: `Call our ${a.name} taxi number, 07375 414304, or book online and we will call or text to confirm your fare. Available day and night.` }}
        journey=""
        pickup={`Pickup address in ${a.name}`}
        list={{ title: "Areas we cover", items: Object.entries(AREAS).map(([s, o]) => ({ href: `/areas/${s}`, title: `${o.name} taxis` })), current: `/areas/${slug}` }}
      />
    </>
  );
}
