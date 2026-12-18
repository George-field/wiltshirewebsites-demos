/* eslint-disable @next/next/no-img-element -- 1:1 port of the design's plain <img> markup */
import Link from "next/link";
// Shared top bar, nav, reviews and footer for every page except the homepage.
import type { ReactNode } from "react";
import SiteNav, { type Section } from "./SiteNav";

export const MONT = "var(--font-montserrat), sans-serif";

export const Arrow = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>
);
export const Phone = ({ size = 18, stroke = "currentColor", width = "2" }: { size?: number; stroke?: string; width?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"></path></svg>
);
export const Stars = ({ size, gap }: { size: number; gap: string }) => (
  <span role="img" aria-label="Rated 5 out of 5 stars" style={{ display: "flex", gap, color: "#f4b400" }}>
    {[0, 1, 2, 3, 4].map((i) => (
      <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg>
    ))}
  </span>
);

export const SERVICES = [
  { slug: "airport-transfers", title: "Airport transfers" },
  { slug: "nights-out-and-events", title: "Nights out and events" },
  { slug: "weddings", title: "Weddings" },
  { slug: "local-and-long-distance", title: "Local and long distance" },
  { slug: "safe-reliable-and-trusted", title: "Safe, reliable and trusted" },
];


const Shield = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="#4db846"></path><path d="m8.5 12 2.5 2.5 4.5-5" fill="none" stroke="#0a0c0b" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"></path></svg>
);

// section: which nav item is underlined; isIndex: that item is this very page (aria-current).
export function SiteShell({ section, isIndex = false, reviews = true, bookHref, children }: { section: Exclude<Section, "home">; isIndex?: boolean; reviews?: boolean; bookHref: string; children: ReactNode }) {
  return (
<div style={{ width: "100%", fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#0e120f", background: "#f4f6f3" }}>

{/* ============ TOP BAR ============ */}
<div className="top-bar" style={{ background: "#0a0c0b", color: "#ffffff" }}>
  <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "12px 32px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px 32px" }}>
    <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexWrap: "wrap", gap: "10px 28px", fontFamily: MONT, fontWeight: "700", fontSize: "14px" }}>
      <li style={{ display: "flex", alignItems: "center", gap: "8px" }}><Shield />Professional, reliable service</li>
      <li style={{ display: "flex", alignItems: "center", gap: "8px" }}><Shield />Clean, comfortable cars</li>
      <li style={{ display: "flex", alignItems: "center", gap: "8px" }}><Shield />Available day and night</li>
    </ul>
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
    <a href="https://wa.me/447375414304" target="_blank" rel="noopener" aria-label="Message 7C's Cabs on WhatsApp" style={{ width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <img src="/images/whatsapp.png" alt="" style={{ width: "22px", height: "22px", display: "block" }} />
    </a>
    <a href="https://www.facebook.com/profile.php?id=61578378159600" target="_blank" rel="noopener" aria-label="7C's Cabs on Facebook" style={{ width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="22" height="22" viewBox="-337 273 123.5 256" aria-hidden="true"><path d="M-260.9,327.8c0-10.3,9.2-14,19.5-14c10.3,0,21.3,3.2,21.3,3.2l6.6-39.2c0,0-14-4.8-47.4-4.8c-20.5,0-32.4,7.8-41.1,19.3  c-8.2,10.9-8.5,28.4-8.5,39.7v25.7H-337V396h26.5v133h49.6V396h39.3l2.9-38.3h-42.2V327.8z" fill="#4db846"></path></svg>
    </a>
    </div>
  </div>
</div>

{/* ============ NAV BAR (green) ============ */}
<SiteNav section={section} isIndex={isIndex} reviewsHref={reviews ? "#reviews" : "/#reviews"} bookHref={bookHref} />

{children}

{/* ============ REVIEWS ============ */}
{reviews && (
<section id="reviews" aria-labelledby="reviews-title" style={{ background: "#f4f6f3", padding: "112px 32px 120px" }}>
  <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
      <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "9px 20px", borderRadius: "999px", border: "1px solid #d5dcd6", background: "#ffffff", fontSize: "14px", fontWeight: "500", color: "#3a433d" }}>
        <img src="/images/google.png" alt="" style={{ width: "16px", height: "16px", display: "block" }} />
        Testimonials
      </span>
      <h2 id="reviews-title" style={{ margin: "22px 0 0", fontFamily: MONT, fontWeight: "800", fontSize: "clamp(36px, 4vw, 54px)", lineHeight: "1.05", letterSpacing: "-0.02em", textTransform: "uppercase", color: "#0e120f" }}>What our customers say</h2>
      <p style={{ margin: "16px 0 0", maxWidth: "520px", fontSize: "17px", lineHeight: "1.6", color: "#4a544d" }}>48 five-star reviews on Google and counting. Here are a few of our favourites.</p>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "24px", marginTop: "56px" }}>
      {REVIEWS.map((r) => (
      <figure key={r.name} style={{ margin: "0", background: "#ffffff", borderRadius: "18px", padding: "36px 36px 32px", display: "flex", flexDirection: "column", gap: "26px" }}>
        <Stars size={20} gap="6px" />
        <blockquote style={{ margin: "0", flex: "1 1 auto", fontSize: "19px", lineHeight: "1.55", color: "#141816" }}>{r.quote}</blockquote>
        <figcaption style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <img src={r.img} alt="" style={{ width: "52px", height: "52px", borderRadius: "50%", objectFit: "cover", display: "block", flex: "0 0 auto" }} />
          <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span style={{ fontWeight: "600", fontSize: "16px", color: "#141816" }}>{r.name}</span>
            <span style={{ fontSize: "14px", color: "#5f6862" }}>{r.source}</span>
          </span>
        </figcaption>
      </figure>
      ))}
    </div>
    <div style={{ display: "flex", justifyContent: "center", marginTop: "48px" }}>
      <a className="btn-dark" href="https://www.google.com/maps?cid=11826312451147363620" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: "12px", minHeight: "56px", padding: "0 28px 0 12px", borderRadius: "999px", background: "#0a0c0b", color: "#ffffff", textDecoration: "none", fontFamily: MONT, fontWeight: "800", fontSize: "16px" }}>
        <span style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <img src="/images/google.png" alt="" style={{ width: "20px", height: "20px", display: "block" }} />
        </span>
        View all reviews on Google
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4db846" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>
      </a>
    </div>
  </div>
</section>
)}

{/* ============ FOOTER ============ */}
<footer id="contact" style={{ background: "#0a0c0b", color: "#ffffff", padding: "80px 32px 36px" }}>
  <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "48px 64px" }}>
      <div style={{ flex: "1.4 1 280px", minWidth: "0" }}>
        <img src="/images/logo-green.png" alt="7C's Cabs private hire" style={{ height: "110px", width: "auto", display: "block" }} />
        <p style={{ margin: "22px 0 0", maxWidth: "320px", fontSize: "16px", lineHeight: "1.6", color: "#b9c2bc" }}>Private hire for North Wiltshire. Where every ride matters.</p>
      </div>
      <nav aria-label="Footer" style={{ flex: "1 1 160px", minWidth: "0" }}>
        <h3 style={{ margin: "0", fontFamily: MONT, fontWeight: "800", fontSize: "15px", letterSpacing: "0.12em", textTransform: "uppercase", color: "#4db846" }}>Explore</h3>
        <ul style={{ listStyle: "none", margin: "20px 0 0", padding: "0", display: "flex", flexDirection: "column", gap: "12px", fontSize: "16px" }}>
          <li><a className="footlink" href={bookHref}>Book a ride</a></li>
          <li><Link className="footlink" href="/services">Services</Link></li>
          <li><Link className="footlink" href="/areas">Areas we cover</Link></li>
          <li><a className="footlink" href={reviews ? "#reviews" : "/#reviews"}>Reviews</a></li>
        </ul>
      </nav>
      <div style={{ flex: "1 1 180px", minWidth: "0" }}>
        <h3 style={{ margin: "0", fontFamily: MONT, fontWeight: "800", fontSize: "15px", letterSpacing: "0.12em", textTransform: "uppercase", color: "#4db846" }}>Areas</h3>
        <ul style={{ listStyle: "none", margin: "20px 0 0", padding: "0", display: "flex", flexDirection: "column", gap: "12px", fontSize: "16px", color: "#b9c2bc" }}>
          <li><Link className="footlink" href="/areas/castle-combe-taxis">Castle Combe</Link></li>
          <li><Link className="footlink" href="/areas/colerne-taxis">Colerne</Link></li>
          <li><Link className="footlink" href="/areas/cherhill-taxis">Cherhill</Link></li>
          <li><Link className="footlink" href="/areas/calne-taxis">Calne</Link></li>
          <li><Link className="footlink" href="/areas/corsham-taxis">Corsham</Link></li>
          <li><Link className="footlink" href="/areas/chippenham-taxis">Chippenham</Link></li>
        </ul>
      </div>
      <div style={{ flex: "1.2 1 240px", minWidth: "0" }}>
        <h3 style={{ margin: "0", fontFamily: MONT, fontWeight: "800", fontSize: "15px", letterSpacing: "0.12em", textTransform: "uppercase", color: "#4db846" }}>Contact us</h3>
        <ul style={{ listStyle: "none", margin: "20px 0 0", padding: "0", display: "flex", flexDirection: "column", gap: "16px", fontSize: "16px" }}>
          <li style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <Phone stroke="#4db846" />
            <a className="footlink" href="tel:+447375414304" style={{ color: "#ffffff", fontWeight: "600" }}>07375 414304</a>
          </li>
          <li style={{ display: "flex", alignItems: "center", gap: "12px", color: "#b9c2bc" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4db846" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg>
            Day and night availability
          </li>
          <li style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4db846" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            <a className="footlink" href="https://www.facebook.com/profile.php?id=61578378159600" target="_blank" rel="noopener">Find us on Facebook</a>
          </li>
          <li style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <img src="/images/whatsapp.png" alt="" style={{ width: "18px", height: "18px", display: "block" }} />
            <a className="footlink" href="https://wa.me/447375414304" target="_blank" rel="noopener">Message us on WhatsApp</a>
          </li>
        </ul>
      </div>
    </div>
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px", marginTop: "64px", paddingTop: "24px", borderTop: "1px solid rgba(255,255,255,0.1)", fontSize: "14px", color: "#8f9a93" }}>
      <span>© 2026 7C&apos;s Cabs. All rights reserved.</span>
      {PAYMENTS}
    </div>
  </div>
</footer>

</div>
  );
}

const REVIEWS = [
  { name: "Andi Phillips", source: "Local Guide on Google", img: "/images/reviews/andi-phillips.png", quote: "“After being let down by our local taxi service late on a Saturday, I called 7C’s Cabs and they picked us up just before 1am. Very polite, and extremely reasonable for a late call out. We will be calling you from now on for our nights out!”" },
  { name: "Jenny & Andy Birch", source: "Google review", img: "/images/reviews/jenny-andy-birch.png", quote: "“We booked Nick to collect us from Heathrow. He kept in contact while we were away and arrived exactly when he said he would. A very polite, friendly and efficient gentleman, and his car was immaculately clean.”" },
  { name: "Luke Bennett", source: "Google review", img: "/images/reviews/luke-bennett.png", quote: "“Nick is a great guy. Easy to get hold of, always on time and reliable. It’s brilliant having a good service like 7C’s Cabs in Calne! I would definitely recommend.”" },
];

const PAYMENTS = (
      <ul aria-label="Ways to pay" style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px" }}>
        
        <li style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "46px", height: "30px", borderRadius: "5px", background: "#ffffff", boxShadow: "0 1px 2px rgba(0,0,0,0.25)" }}><svg role="img" aria-label="PayPal" width="18" height="21" viewBox="29 0 51 59"><path d="M43.1642 56.413L44.1763 49.985L41.922 49.9327H31.1577L38.6384 2.49905C38.6613 2.35584 38.737 2.22233 38.8473 2.12752C38.9576 2.03272 39.0991 1.98047 39.2461 1.98047H57.3966C63.4224 1.98047 67.5806 3.23437 69.7518 5.70926C70.7695 6.87031 71.4179 8.08356 71.7315 9.41873C72.0601 10.8197 72.0662 12.4935 71.7448 14.535L71.7214 14.684V15.9921L72.7397 16.5687C73.5969 17.0234 74.2776 17.544 74.8001 18.14C75.6713 19.1326 76.2344 20.3943 76.4723 21.89C76.7179 23.4284 76.6366 25.259 76.2344 27.3314C75.7699 29.7154 75.019 31.7917 74.0052 33.4906C73.0722 35.0561 71.8841 36.3542 70.4737 37.3607C69.1268 38.3166 67.5265 39.0424 65.7173 39.5069C63.9638 39.9631 61.9653 40.1937 59.7728 40.1937H58.3602C57.3504 40.1937 56.3689 40.5575 55.5991 41.2097C54.8271 41.8754 54.3157 42.7844 54.1592 43.7793L54.0528 44.358L52.2648 55.6872L52.1834 56.1033C52.1623 56.2353 52.1255 56.301 52.0715 56.3456C52.023 56.3857 51.9534 56.413 51.8854 56.413H43.1642Z" fill="#253B80"></path><path d="M73.7034 14.8354C73.6493 15.1818 73.5875 15.5359 73.5179 15.8997C71.1238 28.1891 62.9351 32.4346 52.4759 32.4346H47.1508C45.8719 32.4346 44.7941 33.3634 44.5947 34.625L41.868 51.9167L41.096 56.818C40.9662 57.6462 41.6051 58.3932 42.4407 58.3932H51.886C53.0045 58.3932 53.9542 57.5805 54.1303 56.4776L54.2233 55.9975L56.0018 44.7123L56.116 44.0934C56.2898 42.9866 57.2418 42.1739 58.3603 42.1739H59.7729C68.9236 42.1739 76.0874 38.4586 78.1812 27.7073C79.0557 23.2161 78.6029 19.466 76.2885 16.8285C75.5883 16.0332 74.7194 15.3734 73.7034 14.8354Z" fill="#179BD7"></path><path d="M71.1984 13.8379C70.833 13.7315 70.4553 13.6347 70.0682 13.5476C69.6794 13.4625 69.2806 13.3871 68.8706 13.3213C67.4346 13.089 65.8616 12.9788 64.1761 12.9788H49.9498C49.5994 12.9788 49.2669 13.0581 48.9689 13.2013C48.3127 13.5167 47.8253 14.1379 47.7072 14.8983L44.6804 34.0668L44.5935 34.626C44.7929 33.3644 45.8708 32.4355 47.1497 32.4355H52.4748C62.9339 32.4355 71.1232 28.1882 73.5167 15.9007C73.588 15.5369 73.6482 15.1828 73.7022 14.8364C73.0967 14.5152 72.4405 14.2404 71.7342 14.0062C71.5605 13.9482 71.3805 13.8921 71.1984 13.8379Z" fill="#222D65"></path><path d="M47.7074 14.8979C47.8255 14.1374 48.3134 13.5162 48.969 13.2027C49.2693 13.0595 49.6001 12.9802 49.95 12.9802H64.1768C65.8623 12.9802 67.4353 13.0905 68.8708 13.3227C69.2813 13.3885 69.6801 13.464 70.0689 13.5491C70.456 13.6362 70.8331 13.733 71.1991 13.8394C71.3807 13.8936 71.5606 13.9496 71.7366 14.0058C72.4429 14.2399 73.0991 14.5166 73.7046 14.8359C74.417 10.2944 73.699 7.2022 71.2437 4.40218C68.5366 1.31969 63.6504 0 57.3984 0H39.2474C37.9702 0 36.8812 0.928773 36.6834 2.19237L29.1236 50.1136C28.9743 51.0616 29.7057 51.9172 30.6615 51.9172H41.8676L44.6811 34.0663L47.7074 14.8979Z" fill="#253B80"></path></svg></li>
        <li style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "46px", height: "30px", borderRadius: "5px", background: "#ffffff", boxShadow: "0 1px 2px rgba(0,0,0,0.25)" }}><svg role="img" aria-label="Visa" width="32" height="11" viewBox="0 0 130 42"><path d="M32.4128 41.0541H21.1928L12.7791 8.95547C12.3798 7.47894 11.5319 6.1736 10.2846 5.55837C7.17185 4.01229 3.74183 2.78185 0 2.16127V0.925479H18.0746C20.5691 0.925479 22.4401 2.78185 22.7519 4.9378L27.1174 28.0916L38.3319 0.925479H49.2401L32.4128 41.0541ZM55.4765 41.0541H44.8801L53.6056 0.925479H64.202L55.4765 41.0541ZM77.9111 12.0423C78.223 9.88101 80.0939 8.64522 82.2766 8.64522C85.7066 8.33493 89.443 8.9555 92.5612 10.4962L94.4321 1.85637C91.3139 0.620572 87.8839 0 84.7712 0C74.4866 0 67.0029 5.5584 67.0029 13.2728C67.0029 19.1415 72.3038 22.2229 76.0457 24.0793C80.0939 25.9303 81.653 27.1661 81.3411 29.0171C81.3411 31.7936 78.2229 33.0294 75.1102 33.0294C71.3684 33.0294 67.6266 32.1039 64.202 30.5578L62.3311 39.2031C66.0729 40.7438 70.1211 41.3644 73.8629 41.3644C85.3948 41.6693 92.5612 36.1162 92.5612 27.7813C92.5612 17.2851 77.9111 16.6699 77.9111 12.0423ZM129.646 41.0541L121.232 0.925479H112.195C110.324 0.925479 108.453 2.16127 107.829 4.01229L92.2494 41.0541H103.158L105.335 35.1907H118.738L119.985 41.0541H129.646ZM113.754 11.732L116.867 26.8558H108.141L113.754 11.732Z" fillRule="evenodd" clipRule="evenodd" fill="#172B85"></path></svg></li>
        <li style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "46px", height: "30px", borderRadius: "5px", background: "#ffffff", boxShadow: "0 1px 2px rgba(0,0,0,0.25)" }}><svg role="img" aria-label="Mastercard" width="28" height="18" viewBox="0 0 120 74"><path d="M59.5312 64.3305C53.2258 69.7718 45.0467 73.0566 36.1091 73.0566C16.1666 73.0566 0 56.7023 0 36.5283C0 16.3543 16.1666 0 36.1091 0C45.0467 0 53.2258 3.28481 59.5312 8.72611C65.8366 3.28481 74.0158 0 82.9534 0C102.896 0 119.062 16.3543 119.062 36.5283C119.062 56.7023 102.896 73.0566 82.9534 73.0566C74.0158 73.0566 65.8366 69.7718 59.5312 64.3305Z" fillRule="evenodd" clipRule="evenodd" fill="#ED0006"></path><path d="M59.5312 64.3305C67.2952 57.6305 72.2182 47.661 72.2182 36.5283C72.2182 25.3956 67.2952 15.4261 59.5312 8.72611C65.8366 3.28481 74.0158 0 82.9534 0C102.896 0 119.062 16.3543 119.062 36.5283C119.062 56.7023 102.896 73.0566 82.9534 73.0566C74.0158 73.0566 65.8366 69.7718 59.5312 64.3305Z" fillRule="evenodd" clipRule="evenodd" fill="#F9A000"></path><path d="M59.5314 8.72632C67.2952 15.4263 72.2182 25.3957 72.2182 36.5284C72.2182 47.661 67.2952 57.6304 59.5314 64.3304C51.7675 57.6304 46.8445 47.661 46.8445 36.5284C46.8445 25.3957 51.7675 15.4263 59.5314 8.72632Z" fillRule="evenodd" clipRule="evenodd" fill="#FF5E00"></path></svg></li>
        <li style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "46px", height: "30px", borderRadius: "5px", boxShadow: "0 1px 2px rgba(0,0,0,0.25)", background: "#1F72CD", overflow: "hidden" }}><svg role="img" aria-label="American Express" width="46" height="30" viewBox="30 28 166 111" preserveAspectRatio="xMidYMid slice"><rect x="21.3229" y="21.3229" width="182.562" height="124.354" rx="14.5521" fill="#1F72CD"></rect><path d="M53.2035 64.9792L35.875 103.327H56.6196L59.1913 97.2124H65.0697L67.6415 103.327H90.4755V98.6601L92.5101 103.327H104.322L106.356 98.5614V103.327H153.845L159.619 97.3712L165.026 103.327L189.417 103.376L172.034 84.26L189.417 64.9792H165.404L159.783 70.8246L154.547 64.9792H102.885L98.4493 74.877L93.909 64.9792H73.2077V69.487L70.9048 64.9792H53.2035ZM124.118 70.4246H151.388L159.729 79.434L168.338 70.4246H176.679L164.006 84.2545L176.679 97.9251H167.96L159.619 88.811L150.966 97.9251H124.118V70.4246ZM130.852 81.1454V76.1222V76.1174H147.868L155.293 84.1507L147.539 92.228H130.852V86.7441H145.729V81.1454H130.852ZM57.2174 70.4246H67.3293L78.8233 96.4281V70.4246H89.9005L98.7782 89.069L106.96 70.4246H117.982V97.9413H111.275L111.221 76.3794L101.443 97.9413H95.4439L85.6117 76.3794V97.9413H71.8148L69.1992 91.7724H55.0679L52.4577 97.9359H45.0655L57.2174 70.4246ZM57.4809 86.0693L62.1366 75.08L66.7869 86.0693H57.4809Z" fillRule="evenodd" clipRule="evenodd" fill="white"></path></svg></li>
      </ul>
);
