/* eslint-disable @next/next/no-img-element -- 1:1 port of the design's plain <img> markup */
import { seo } from "./_site/seo";
import Link from "next/link";
import BookingForm from "./BookingForm";
import SiteNav from "./_site/SiteNav";

export const metadata = seo(
  "7C's Cabs | Taxis in Chippenham, Calne & Corsham",
  "Local private hire taxis across North Wiltshire. Airport transfers, nights out, weddings and local journeys, day and night. Call 07375 414304.",
  "/",
);

export default function Home() {
  return (
<div style={{ width: "100%", fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#0e120f", background: "#f4f6f3" }}>

{/* ============ TOP BAR ============ */}
<div className="top-bar" style={{ background: "#0a0c0b", color: "#ffffff" }}>
  <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "12px 32px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px 32px" }}>
    <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexWrap: "wrap", gap: "10px 28px", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "700", fontSize: "14px" }}>
      <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="#4db846"></path><path d="m8.5 12 2.5 2.5 4.5-5" fill="none" stroke="#0a0c0b" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"></path></svg>
        Professional, reliable service
      </li>
      <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="#4db846"></path><path d="m8.5 12 2.5 2.5 4.5-5" fill="none" stroke="#0a0c0b" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"></path></svg>
        Clean, comfortable cars
      </li>
      <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="#4db846"></path><path d="m8.5 12 2.5 2.5 4.5-5" fill="none" stroke="#0a0c0b" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"></path></svg>
        Available day and night
      </li>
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
<SiteNav section="home" isIndex reviewsHref="#reviews" bookHref="#book" />

{/* ============ HERO ============ */}
<header id="top" style={{ position: "relative", overflow: "hidden", background: "#0a0c0b", color: "#ffffff" }}>
  <img className="hero-bg" src="/images/hero-bg.jpg" alt="" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%" }} />
  <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(10,12,11,0.92) 0%, rgba(10,12,11,0.8) 45%, rgba(10,12,11,0.6) 100%)" }}></div>
  <div aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "320px", background: "linear-gradient(180deg, rgba(10,12,11,0) 0%, rgba(10,12,11,0.85) 70%, #0a0c0b 100%)" }}></div>
  <div aria-hidden="true" style={{ position: "absolute", right: "-120px", top: "40px", width: "760px", height: "760px", borderRadius: "50%", background: "radial-gradient(circle, rgba(77,184,70,0.22) 0%, rgba(77,184,70,0) 65%)" }}></div>

  <div style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "0 32px", display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "24px 40px" }}>
    <div style={{ flex: "1 1 560px", minWidth: "0", padding: "88px 0 176px" }}>
      <a className="rise review-badge" href="https://www.google.com/maps?cid=11826312451147363620" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "9px 16px", borderRadius: "6px", background: "#ffffff", color: "#191919", textDecoration: "none", fontSize: "15px" }}>
        <span style={{ fontWeight: "700" }}>Excellent</span>
        <span role="img" aria-label="Rated 5 out of 5 stars" style={{ display: "flex", gap: "2px" }}><span style={{ width: "22px", height: "22px", background: "#f4b400", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg></span><span style={{ width: "22px", height: "22px", background: "#f4b400", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg></span><span style={{ width: "22px", height: "22px", background: "#f4b400", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg></span><span style={{ width: "22px", height: "22px", background: "#f4b400", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg></span><span style={{ width: "22px", height: "22px", background: "#f4b400", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg></span></span>
        <span><strong style={{ fontWeight: "700" }}>48</strong> reviews on</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", fontWeight: "600" }}>
          <img src="/images/google.png" alt="" style={{ width: "18px", height: "18px", display: "block" }} />
          Google
        </span>
      </a>
      <h1 className="rise d1" style={{ margin: "22px 0 0", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "clamp(50px, 6.2vw, 88px)", lineHeight: "0.98", letterSpacing: "-0.025em", textTransform: "uppercase" }}>Your <span style={{ color: "#4db846" }}>carriage</span><br />awaits.</h1>
      <p className="rise d2" style={{ margin: "24px 0 0", maxWidth: "580px", fontSize: "19px", lineHeight: "1.6", color: "#e3e8e4" }}>Special occasion, airport transfer or just getting from A to B. We cover Calne, Chippenham, Corsham and the villages around them with comfort, reliability and a touch of class.</p>
      <div className="rise d3" style={{ display: "flex", flexWrap: "wrap", gap: "14px", marginTop: "34px" }}>
        <a className="btn-green" href="tel:+447375414304" style={{ display: "inline-flex", alignItems: "center", gap: "12px", minHeight: "58px", padding: "0 28px", borderRadius: "999px", background: "#4db846", color: "#0a0c0b", textDecoration: "none", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "17px" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"></path></svg>
          Call to book
        </a>
        <a className="btn-ghost" href="#book" style={{ display: "inline-flex", alignItems: "center", gap: "12px", minHeight: "58px", padding: "0 28px", borderRadius: "999px", border: "2px solid rgba(255,255,255,0.35)", color: "#ffffff", textDecoration: "none", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "17px" }}>
          Book online
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>
        </a>
      </div>
      <div className="rise d4 payment-options" style={{ marginTop: "44px" }}>
        <p style={{ margin: "0", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "700", fontSize: "13px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#cfe9cc" }}>Ways to pay</p>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 26px", marginTop: "14px" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "8px", color: "#ffffff", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "700", fontSize: "15px" }}>
            <svg width="40" height="28" viewBox="0 0 40 28" fill="none" aria-hidden="true"><rect x="1" y="1" width="38" height="26" rx="4" fill="#4db846"></rect><rect x="5" y="5" width="30" height="18" rx="2" fill="none" stroke="#0a0c0b" strokeWidth="1.5" opacity="0.5"></rect><circle cx="20" cy="14" r="6.5" fill="#0a0c0b"></circle><path d="M21.9 11.2c-.4-.7-1.1-1-1.9-1-1.2 0-2 .8-2 2v4.6M16.8 14h3.6M16.8 17h5.4" stroke="#4db846" strokeWidth="1.4" strokeLinecap="round" fill="none"></path></svg>
            Cash
          </span>
          <span aria-hidden="true" style={{ width: "1px", height: "30px", background: "rgba(255,255,255,0.25)", display: "block" }}></span>
          <svg role="img" aria-label="Visa" width="68" height="22" viewBox="0 0 130 42" fill="none"><path d="M32.4128 41.0541H21.1928L12.7791 8.95547C12.3798 7.47894 11.5319 6.1736 10.2846 5.55837C7.17185 4.01229 3.74183 2.78185 0 2.16127V0.925479H18.0746C20.5691 0.925479 22.4401 2.78185 22.7519 4.9378L27.1174 28.0916L38.3319 0.925479H49.2401L32.4128 41.0541ZM55.4765 41.0541H44.8801L53.6056 0.925479H64.202L55.4765 41.0541ZM77.9111 12.0423C78.223 9.88101 80.0939 8.64522 82.2766 8.64522C85.7066 8.33493 89.443 8.9555 92.5612 10.4962L94.4321 1.85637C91.3139 0.620572 87.8839 0 84.7712 0C74.4866 0 67.0029 5.5584 67.0029 13.2728C67.0029 19.1415 72.3038 22.2229 76.0457 24.0793C80.0939 25.9303 81.653 27.1661 81.3411 29.0171C81.3411 31.7936 78.2229 33.0294 75.1102 33.0294C71.3684 33.0294 67.6266 32.1039 64.202 30.5578L62.3311 39.2031C66.0729 40.7438 70.1211 41.3644 73.8629 41.3644C85.3948 41.6693 92.5612 36.1162 92.5612 27.7813C92.5612 17.2851 77.9111 16.6699 77.9111 12.0423ZM129.646 41.0541L121.232 0.925479H112.195C110.324 0.925479 108.453 2.16127 107.829 4.01229L92.2494 41.0541H103.158L105.335 35.1907H118.738L119.985 41.0541H129.646ZM113.754 11.732L116.867 26.8558H108.141L113.754 11.732Z" fillRule="evenodd" clipRule="evenodd" fill="#ffffff"></path></svg>
          <svg role="img" aria-label="Mastercard" width="52" height="32" viewBox="0 0 120 74" fill="none"><path d="M59.5312 64.3305C53.2258 69.7718 45.0467 73.0566 36.1091 73.0566C16.1666 73.0566 0 56.7023 0 36.5283C0 16.3543 16.1666 0 36.1091 0C45.0467 0 53.2258 3.28481 59.5312 8.72611C65.8366 3.28481 74.0158 0 82.9534 0C102.896 0 119.062 16.3543 119.062 36.5283C119.062 56.7023 102.896 73.0566 82.9534 73.0566C74.0158 73.0566 65.8366 69.7718 59.5312 64.3305Z" fillRule="evenodd" clipRule="evenodd" fill="#ED0006"></path><path d="M59.5312 64.3305C67.2952 57.6305 72.2182 47.661 72.2182 36.5283C72.2182 25.3956 67.2952 15.4261 59.5312 8.72611C65.8366 3.28481 74.0158 0 82.9534 0C102.896 0 119.062 16.3543 119.062 36.5283C119.062 56.7023 102.896 73.0566 82.9534 73.0566C74.0158 73.0566 65.8366 69.7718 59.5312 64.3305Z" fillRule="evenodd" clipRule="evenodd" fill="#F9A000"></path><path d="M59.5314 8.72632C67.2952 15.4263 72.2182 25.3957 72.2182 36.5284C72.2182 47.661 67.2952 57.6304 59.5314 64.3304C51.7675 57.6304 46.8445 47.661 46.8445 36.5284C46.8445 25.3957 51.7675 15.4263 59.5314 8.72632Z" fillRule="evenodd" clipRule="evenodd" fill="#FF5E00"></path></svg>
          <svg role="img" aria-label="American Express" width="50" height="34" viewBox="20 20 186 127" fill="none"><rect x="21.3229" y="21.3229" width="182.562" height="124.354" rx="14.5521" fill="#1F72CD"></rect><path d="M53.2035 64.9792L35.875 103.327H56.6196L59.1913 97.2124H65.0697L67.6415 103.327H90.4755V98.6601L92.5101 103.327H104.322L106.356 98.5614V103.327H153.845L159.619 97.3712L165.026 103.327L189.417 103.376L172.034 84.26L189.417 64.9792H165.404L159.783 70.8246L154.547 64.9792H102.885L98.4493 74.877L93.909 64.9792H73.2077V69.487L70.9048 64.9792H53.2035ZM124.118 70.4246H151.388L159.729 79.434L168.338 70.4246H176.679L164.006 84.2545L176.679 97.9251H167.96L159.619 88.811L150.966 97.9251H124.118V70.4246ZM130.852 81.1454V76.1222V76.1174H147.868L155.293 84.1507L147.539 92.228H130.852V86.7441H145.729V81.1454H130.852ZM57.2174 70.4246H67.3293L78.8233 96.4281V70.4246H89.9005L98.7782 89.069L106.96 70.4246H117.982V97.9413H111.275L111.221 76.3794L101.443 97.9413H95.4439L85.6117 76.3794V97.9413H71.8148L69.1992 91.7724H55.0679L52.4577 97.9359H45.0655L57.2174 70.4246ZM57.4809 86.0693L62.1366 75.08L66.7869 86.0693H57.4809Z" fillRule="evenodd" clipRule="evenodd" fill="white"></path></svg>
          <svg role="img" aria-label="PayPal" width="46" height="40" viewBox="0 0 106 93" fill="none"><path d="M12.7 63.9646H4.46824C3.90493 63.9646 3.42584 64.374 3.338 64.9299L0.00863536 86.0387C-0.0575385 86.4554 0.265034 86.8308 0.687533 86.8308H4.61747C5.18078 86.8308 5.65987 86.4214 5.74771 85.8644L6.64568 80.1711C6.7323 79.6135 7.21256 79.2046 7.77471 79.2046H10.3806C15.8032 79.2046 18.9325 76.5805 19.7502 71.3807C20.1184 69.1059 19.7658 67.3184 18.7002 66.0662C17.5305 64.6921 15.455 63.9646 12.7 63.9646ZM13.6497 71.6743C13.1997 74.6282 10.9428 74.6282 8.76052 74.6282H7.51831L8.38977 69.1115C8.44151 68.7784 8.73038 68.5327 9.06743 68.5327H9.63676C11.1233 68.5327 12.5257 68.5327 13.2504 69.3799C13.6821 69.8857 13.8146 70.6366 13.6497 71.6743ZM37.3069 71.5796H33.3649C33.029 71.5796 32.7388 71.8252 32.687 72.1589L32.5126 73.2612L32.2369 72.8619C31.3836 71.623 29.4808 71.2092 27.5814 71.2092C23.2249 71.2092 19.5046 74.5084 18.7799 79.1367C18.4034 81.445 18.9386 83.6524 20.2482 85.192C21.4497 86.6074 23.1686 87.1973 25.2135 87.1973C28.7232 87.1973 30.67 84.9403 30.67 84.9403L30.494 86.0359C30.4277 86.4548 30.7502 86.8302 31.1702 86.8302H34.7212C35.286 86.8302 35.7623 86.4208 35.8514 85.8638L37.982 72.3717C38.0494 71.9567 37.728 71.5796 37.3069 71.5796ZM31.8119 79.252C31.4315 81.504 29.644 83.0158 27.3647 83.0158C26.22 83.0158 25.3048 82.6487 24.7177 81.953C24.1351 81.2623 23.9134 80.2786 24.0989 79.1835C24.4542 76.9504 26.2718 75.3896 28.5166 75.3896C29.6356 75.3896 30.5458 75.7611 31.1452 76.463C31.7456 77.1721 31.984 78.1613 31.8119 79.252ZM54.34 71.5791H58.3015C58.8563 71.5791 59.1799 72.2012 58.8647 72.6563L45.6895 91.6741C45.4761 91.9821 45.1247 92.1653 44.7492 92.1653H40.7927C40.2357 92.1653 39.9104 91.5381 40.2329 91.0819L44.3354 85.2912L39.9722 72.4864C39.8213 72.0414 40.1499 71.5791 40.6234 71.5791H44.5158C45.0216 71.5791 45.4678 71.911 45.6137 72.3951L47.9293 80.1287L53.3931 72.0809C53.607 71.7668 53.9623 71.5791 54.34 71.5791Z" fillRule="evenodd" clipRule="evenodd" fill="#ffffff"></path><path d="M97.2897 86.0386L100.668 64.5438C100.72 64.2101 101.009 63.9645 101.345 63.9634H105.148C105.568 63.9634 105.891 64.3399 105.824 64.7566L102.493 85.8643C102.406 86.4213 101.927 86.8307 101.363 86.8307H97.9659C97.5459 86.8307 97.2234 86.4552 97.2897 86.0386ZM71.4167 63.9645H63.1834C62.6214 63.9645 62.1423 64.3739 62.0543 64.9298L58.725 86.0386C58.6587 86.4552 58.9813 86.8307 59.4018 86.8307H63.6262C64.0189 86.8307 64.3548 86.5444 64.4161 86.1545L65.3608 80.171C65.4477 79.6134 65.9278 79.2045 66.4899 79.2045H69.0945C74.5182 79.2045 77.647 76.5804 78.4652 71.3806C78.8345 69.1058 78.4797 67.3183 77.4147 66.0661C76.2455 64.692 74.1717 63.9645 71.4167 63.9645ZM72.3664 71.6742C71.9175 74.6281 69.6604 74.6281 67.4769 74.6281H66.2359L67.1087 69.1113C67.1605 68.7783 67.4468 68.5326 67.7849 68.5326H68.3542C69.8398 68.5326 71.2435 68.5326 71.9676 69.3798C72.3998 69.8856 72.5313 70.6365 72.3664 71.6742ZM96.0214 71.5795H92.0821C91.7434 71.5795 91.456 71.8251 91.4053 72.1588L91.231 73.2611L90.9541 72.8618C90.1008 71.6229 88.1991 71.2091 86.2997 71.2091C81.9433 71.2091 78.224 74.5083 77.4994 79.1366C77.1239 81.4449 77.657 83.6523 78.9665 85.1919C80.1703 86.6073 81.887 87.1972 83.9318 87.1972C87.4416 87.1972 89.3878 84.9401 89.3878 84.9401L89.2123 86.0358C89.1461 86.4547 89.4686 86.8301 89.8914 86.8301H93.4407C94.0027 86.8301 94.4817 86.4207 94.5698 85.8637L96.7015 72.3716C96.7666 71.9566 96.4441 71.5795 96.0214 71.5795ZM90.5269 79.2519C90.1487 81.5039 88.359 83.0157 86.0791 83.0157C84.9367 83.0157 84.0198 82.6486 83.4322 81.9529C82.8495 81.2622 82.6306 80.2785 82.8139 79.1834C83.1709 76.9503 84.9862 75.3895 87.231 75.3895C88.3506 75.3895 89.2603 75.761 89.8602 76.4629C90.4629 77.172 90.7013 78.1612 90.5269 79.2519Z" fillRule="evenodd" clipRule="evenodd" fill="#179BD7"></path><path d="M43.1642 56.413L44.1763 49.985L41.922 49.9327H31.1577L38.6384 2.49905C38.6613 2.35584 38.737 2.22233 38.8473 2.12752C38.9576 2.03272 39.0991 1.98047 39.2461 1.98047H57.3966C63.4224 1.98047 67.5806 3.23437 69.7518 5.70926C70.7695 6.87031 71.4179 8.08356 71.7315 9.41873C72.0601 10.8197 72.0662 12.4935 71.7448 14.535L71.7214 14.684V15.9921L72.7397 16.5687C73.5969 17.0234 74.2776 17.544 74.8001 18.14C75.6713 19.1326 76.2344 20.3943 76.4723 21.89C76.7179 23.4284 76.6366 25.259 76.2344 27.3314C75.7699 29.7154 75.019 31.7917 74.0052 33.4906C73.0722 35.0561 71.8841 36.3542 70.4737 37.3607C69.1268 38.3166 67.5265 39.0424 65.7173 39.5069C63.9638 39.9631 61.9653 40.1937 59.7728 40.1937H58.3602C57.3504 40.1937 56.3689 40.5575 55.5991 41.2097C54.8271 41.8754 54.3157 42.7844 54.1592 43.7793L54.0528 44.358L52.2648 55.6872L52.1834 56.1033C52.1623 56.2353 52.1255 56.301 52.0715 56.3456C52.023 56.3857 51.9534 56.413 51.8854 56.413H43.1642Z" fill="#ffffff"></path><path d="M73.7034 14.8354C73.6493 15.1818 73.5875 15.5359 73.5179 15.8997C71.1238 28.1891 62.9351 32.4346 52.4759 32.4346H47.1508C45.8719 32.4346 44.7941 33.3634 44.5947 34.625L41.868 51.9167L41.096 56.818C40.9662 57.6462 41.6051 58.3932 42.4407 58.3932H51.886C53.0045 58.3932 53.9542 57.5805 54.1303 56.4776L54.2233 55.9975L56.0018 44.7123L56.116 44.0934C56.2898 42.9866 57.2418 42.1739 58.3603 42.1739H59.7729C68.9236 42.1739 76.0874 38.4586 78.1812 27.7073C79.0557 23.2161 78.6029 19.466 76.2885 16.8285C75.5883 16.0332 74.7194 15.3734 73.7034 14.8354Z" fill="#179BD7"></path><path d="M71.1984 13.8379C70.833 13.7315 70.4553 13.6347 70.0682 13.5476C69.6794 13.4625 69.2806 13.3871 68.8706 13.3213C67.4346 13.089 65.8616 12.9788 64.1761 12.9788H49.9498C49.5994 12.9788 49.2669 13.0581 48.9689 13.2013C48.3127 13.5167 47.8253 14.1379 47.7072 14.8983L44.6804 34.0668L44.5935 34.626C44.7929 33.3644 45.8708 32.4355 47.1497 32.4355H52.4748C62.9339 32.4355 71.1232 28.1882 73.5167 15.9007C73.588 15.5369 73.6482 15.1828 73.7022 14.8364C73.0967 14.5152 72.4405 14.2404 71.7342 14.0062C71.5605 13.9482 71.3805 13.8921 71.1984 13.8379Z" fill="#e3ecf7"></path><path d="M47.7074 14.8979C47.8255 14.1374 48.3134 13.5162 48.969 13.2027C49.2693 13.0595 49.6001 12.9802 49.95 12.9802H64.1768C65.8623 12.9802 67.4353 13.0905 68.8708 13.3227C69.2813 13.3885 69.6801 13.464 70.0689 13.5491C70.456 13.6362 70.8331 13.733 71.1991 13.8394C71.3807 13.8936 71.5606 13.9496 71.7366 14.0058C72.4429 14.2399 73.0991 14.5166 73.7046 14.8359C74.417 10.2944 73.699 7.2022 71.2437 4.40218C68.5366 1.31969 63.6504 0 57.3984 0H39.2474C37.9702 0 36.8812 0.928773 36.6834 2.19237L29.1236 50.1136C28.9743 51.0616 29.7057 51.9172 30.6615 51.9172H41.8676L44.6811 34.0663L47.7074 14.8979Z" fill="#ffffff"></path></svg>
        </div>
      </div>
    </div><div className="slide-in hero-cars-col" style={{ flex: "1 1 460px", minWidth: "0", alignSelf: "flex-end", position: "relative", paddingBottom: "136px" }}>
      <div className="hero-cars" style={{ position: "relative", width: "160%", marginLeft: "-40%" }}>
        <div aria-hidden="true" style={{ position: "absolute", left: "6%", right: "2%", bottom: "-6px", height: "46px", borderRadius: "50%", background: "radial-gradient(ellipse at center, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.45) 45%, rgba(0,0,0,0) 72%)" }}></div>
        <img src="/images/cars.webp" alt="Two 7C's Cabs cars: a navy Toyota Corolla estate in front of a silver Toyota Prius, each with a Wiltshire Council private hire plate" style={{ position: "relative", display: "block", width: "100%", height: "auto", filter: "drop-shadow(0 18px 22px rgba(0,0,0,0.6)) brightness(0.96)" }} />
      </div>
    </div>

    {/* hero car */}
    
  </div>
</header>

{/* ============ REQUEST A SERVICE FORM ============ */}
<section id="book" aria-labelledby="book-title" style={{ position: "relative", zIndex: "2", maxWidth: "1280px", margin: "-112px auto 0", padding: "0 32px" }}>
  <div style={{ borderRadius: "14px", overflow: "hidden", boxShadow: "0 30px 70px rgba(10,12,11,0.25)" }}>
    <div style={{ background: "#2b6e26", padding: "20px 36px" }}>
      <h2 id="book-title" style={{ margin: "0", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "28px", textTransform: "uppercase", color: "#ffffff" }}>Request a ride</h2>
    </div>
    <div style={{ background: "#ffffff", padding: "26px 36px 30px" }}>
      <BookingForm />
    </div>
  </div>
</section>

{/* ============ SERVICES ============ */}
<section id="services" aria-labelledby="services-title" style={{ padding: "112px 32px 112px" }}>
  <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "24px 64px" }}>
      <div style={{ flex: "1 1 420px" }}>
        <p style={{ margin: "0", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "700", fontSize: "14px", letterSpacing: "0.16em", textTransform: "uppercase", color: "#2b7526" }}>Welcome to 7C&apos;s Cabs</p>
        <h2 id="services-title" style={{ margin: "12px 0 0", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "clamp(36px, 4vw, 54px)", lineHeight: "1.05", letterSpacing: "-0.02em", textTransform: "uppercase" }}>Our services</h2>
      </div>
      <p style={{ flex: "1 1 380px", margin: "0", maxWidth: "480px", fontSize: "18px", lineHeight: "1.6", color: "#4a544d" }}>One local firm for the airport run, the big night out and everything in between.</p>
    </div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "24px", marginTop: "48px" }}>
      <article style={{ flex: "1 1 340px", minWidth: "0", background: "#ffffff", borderRadius: "20px", padding: "32px 28px", display: "flex", flexDirection: "column", gap: "14px" }}>
        <span style={{ width: "60px", height: "60px", borderRadius: "50%", background: "#0a0c0b", color: "#4db846", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"></path></svg>
        </span>
        <h3 style={{ margin: "6px 0 0", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "19px", textTransform: "uppercase" }}>Airport transfers</h3>
        <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#4a544d" }}>On time, every time. Door to terminal on the way out and straight home when you land.</p>
      </article>
      <article style={{ flex: "1 1 340px", minWidth: "0", background: "#ffffff", borderRadius: "20px", padding: "32px 28px", display: "flex", flexDirection: "column", gap: "14px" }}>
        <span style={{ width: "60px", height: "60px", borderRadius: "50%", background: "#0a0c0b", color: "#4db846", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17 11h1a3 3 0 0 1 0 6h-1"></path><path d="M9 12v6"></path><path d="M13 12v6"></path><path d="M14 7.5c-1 0-1.44.5-3 .5s-2-.5-3-.5-1.72.5-2.5.5a2.5 2.5 0 0 1 0-5c.78 0 1.57.5 2.5.5S9.44 2 11 2s2 1.5 3 1.5 1.72-.5 2.5-.5a2.5 2.5 0 0 1 0 5c-.78 0-1.5-.5-2.5-.5Z"></path><path d="M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"></path></svg>
        </span>
        <h3 style={{ margin: "6px 0 0", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "19px", textTransform: "uppercase" }}>Nights out and events</h3>
        <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#4a544d" }}>Travel together, arrive in style. Parties, dinners and the safe ride home after.</p>
      </article>
      <article style={{ flex: "1 1 340px", minWidth: "0", background: "#ffffff", borderRadius: "20px", padding: "32px 28px", display: "flex", flexDirection: "column", gap: "14px" }}>
        <span style={{ width: "60px", height: "60px", borderRadius: "50%", background: "#0a0c0b", color: "#4db846", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="8.5" cy="15" r="5.5"></circle><circle cx="15.5" cy="15" r="5.5"></circle><path d="M10 5.5 12 3l2 2.5-2 2z"></path></svg>
        </span>
        <h3 style={{ margin: "6px 0 0", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "19px", textTransform: "uppercase" }}>Weddings</h3>
        <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#4a544d" }}>Make an entrance on the big day. Spotless, comfortable rides for the couple and their guests.</p>
      </article>
      <article style={{ flex: "1 1 340px", minWidth: "0", background: "#ffffff", borderRadius: "20px", padding: "32px 28px", display: "flex", flexDirection: "column", gap: "14px" }}>
        <span style={{ width: "60px", height: "60px", borderRadius: "50%", background: "#0a0c0b", color: "#4db846", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
        </span>
        <h3 style={{ margin: "6px 0 0", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "19px", textTransform: "uppercase" }}>Local and long distance</h3>
        <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#4a544d" }}>Wherever you need to go. A quick hop across town or a long run up the motorway.</p>
      </article>
      <article style={{ flex: "1 1 340px", minWidth: "0", background: "#ffffff", borderRadius: "20px", padding: "32px 28px", display: "flex", flexDirection: "column", gap: "14px" }}>
        <span style={{ width: "60px", height: "60px", borderRadius: "50%", background: "#0a0c0b", color: "#4db846", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>
        </span>
        <h3 style={{ margin: "6px 0 0", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "19px", textTransform: "uppercase" }}>Safe, reliable and trusted</h3>
        <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#4a544d" }}>Your journey is our priority. A clean car, a friendly driver and no surprises.</p>
      </article>
      <article style={{ flex: "1 1 340px", minWidth: "0", background: "#ffffff", borderRadius: "20px", padding: "32px 28px", display: "flex", flexDirection: "column", gap: "14px" }}>
        <span style={{ width: "60px", height: "60px", borderRadius: "50%", background: "#0a0c0b", color: "#4db846", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 20a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2"></path><path d="M8 18V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14"></path><path d="M10 20h4"></path><circle cx="16" cy="20" r="2"></circle><circle cx="8" cy="20" r="2"></circle></svg>
        </span>
        <h3 style={{ margin: "6px 0 0", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "19px", textTransform: "uppercase" }}>Large boot space</h3>
        <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#4a544d" }}>Room for all your luggage. Suitcases, golf clubs and pushchairs fit with space to spare.</p>
      </article>
    </div>
  </div>
</section>

{/* ============ AREAS ============ */}
<section id="areas" aria-labelledby="areas-title" style={{ background: "#0a0c0b", color: "#ffffff", padding: "112px 32px" }}>
  <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "56px 72px", alignItems: "center" }}>
    <div style={{ flex: "1 1 380px", minWidth: "0" }}>
      <p style={{ margin: "0", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "700", fontSize: "14px", letterSpacing: "0.16em", textTransform: "uppercase", color: "#4db846" }}>Areas we cover</p>
      <h2 id="areas-title" style={{ margin: "12px 0 0", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "clamp(36px, 4vw, 54px)", lineHeight: "1.05", letterSpacing: "-0.02em", textTransform: "uppercase" }}>Your local cab across North Wiltshire</h2>
      <p style={{ margin: "22px 0 0", fontSize: "18px", lineHeight: "1.6", color: "#c3ccc6" }}>We know these roads and these villages. Book a pickup from any of them, any time of day.</p>
      <p style={{ margin: "18px 0 0", fontSize: "16px", lineHeight: "1.6", color: "#c3ccc6" }}>Heading further? Airports, stations and long trips are one call away on <a href="tel:+447375414304" style={{ fontWeight: "600" }}>07375 414304</a>.</p>
    </div>
    <ul style={{ flex: "1 1 560px", minWidth: "0", listStyle: "none", margin: "0", padding: "0", display: "flex", flexWrap: "wrap", gap: "16px" }}>
      <li style={{ flex: "1 1 calc(33% - 16px)", minWidth: "170px", display: "flex", flexDirection: "column", gap: "18px", padding: "24px", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "18px", background: "#121614" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4db846" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
        <Link href="/areas/castle-combe-taxis" style={{ color: "#ffffff", textDecoration: "none", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "22px", lineHeight: "1.1" }}><span style={{ color: "#4db846", fontSize: "30px" }}>C</span>astle Combe<span className="sr-only"> taxis</span></Link>
      </li>
      <li style={{ flex: "1 1 calc(33% - 16px)", minWidth: "170px", display: "flex", flexDirection: "column", gap: "18px", padding: "24px", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "18px", background: "#121614" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4db846" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
        <Link href="/areas/colerne-taxis" style={{ color: "#ffffff", textDecoration: "none", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "22px", lineHeight: "1.1" }}><span style={{ color: "#4db846", fontSize: "30px" }}>C</span>olerne<span className="sr-only"> taxis</span></Link>
      </li>
      <li style={{ flex: "1 1 calc(33% - 16px)", minWidth: "170px", display: "flex", flexDirection: "column", gap: "18px", padding: "24px", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "18px", background: "#121614" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4db846" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
        <Link href="/areas/cherhill-taxis" style={{ color: "#ffffff", textDecoration: "none", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "22px", lineHeight: "1.1" }}><span style={{ color: "#4db846", fontSize: "30px" }}>C</span>herhill<span className="sr-only"> taxis</span></Link>
      </li>
      <li style={{ flex: "1 1 calc(33% - 16px)", minWidth: "170px", display: "flex", flexDirection: "column", gap: "18px", padding: "24px", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "18px", background: "#121614" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4db846" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
        <Link href="/areas/calne-taxis" style={{ color: "#ffffff", textDecoration: "none", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "22px", lineHeight: "1.1" }}><span style={{ color: "#4db846", fontSize: "30px" }}>C</span>alne<span className="sr-only"> taxis</span></Link>
      </li>
      <li style={{ flex: "1 1 calc(33% - 16px)", minWidth: "170px", display: "flex", flexDirection: "column", gap: "18px", padding: "24px", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "18px", background: "#121614" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4db846" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
        <Link href="/areas/corsham-taxis" style={{ color: "#ffffff", textDecoration: "none", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "22px", lineHeight: "1.1" }}><span style={{ color: "#4db846", fontSize: "30px" }}>C</span>orsham<span className="sr-only"> taxis</span></Link>
      </li>
      <li style={{ flex: "1 1 calc(33% - 16px)", minWidth: "170px", display: "flex", flexDirection: "column", gap: "18px", padding: "24px", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "18px", background: "#121614" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4db846" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
        <Link href="/areas/chippenham-taxis" style={{ color: "#ffffff", textDecoration: "none", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "22px", lineHeight: "1.1" }}><span style={{ color: "#4db846", fontSize: "30px" }}>C</span>hippenham<span className="sr-only"> taxis</span></Link>
      </li>
    </ul>
  </div>
</section>

{/* ============ WHY US (photo split) ============ */}
<section aria-labelledby="why-title" style={{ background: "#ffffff", padding: "112px 32px" }}>
  <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "56px 80px", alignItems: "center" }}>
    <div style={{ flex: "1 1 520px", minWidth: "0", position: "relative" }}>
      <img src="/images/why-us.jpg" alt="A 7C's Cabs Toyota with its door open outside a Cotswold stone manor house" style={{ width: "100%", height: "480px", objectFit: "cover", borderRadius: "24px", display: "block" }} />
      <div style={{ position: "absolute", right: "24px", bottom: "-28px", display: "flex", alignItems: "center", gap: "14px", padding: "18px 22px", borderRadius: "16px", background: "#0a0c0b", color: "#ffffff", boxShadow: "0 20px 40px rgba(10,12,11,0.3)" }}>
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#4db846" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg>
        <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "700", fontSize: "15px", lineHeight: "1.3", textTransform: "uppercase" }}>Day and night<br /><span style={{ color: "#4db846" }}>availability</span></span>
      </div>
    </div>
    <div style={{ flex: "1 1 420px", minWidth: "0" }}>
      <p style={{ margin: "0", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "700", fontSize: "14px", letterSpacing: "0.16em", textTransform: "uppercase", color: "#2b7526" }}>Why ride with us</p>
      <h2 id="why-title" style={{ margin: "12px 0 0", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "clamp(34px, 3.6vw, 48px)", lineHeight: "1.06", letterSpacing: "-0.02em", textTransform: "uppercase" }}>Clean, comfortable rides every time</h2>
      <ul style={{ listStyle: "none", margin: "32px 0 0", padding: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
        <li style={{ display: "flex", gap: "14px", alignItems: "flex-start", fontSize: "17px", lineHeight: "1.5", color: "#2b332e" }}>
          <span style={{ flex: "0 0 auto", width: "28px", height: "28px", borderRadius: "50%", background: "#4db846", color: "#0a0c0b", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></span>
          <span><strong>Professional service.</strong> A friendly, local driver who turns up when you need them.</span>
        </li>
        <li style={{ display: "flex", gap: "14px", alignItems: "flex-start", fontSize: "17px", lineHeight: "1.5", color: "#2b332e" }}>
          <span style={{ flex: "0 0 auto", width: "28px", height: "28px", borderRadius: "50%", background: "#4db846", color: "#0a0c0b", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></span>
          <span><strong>Comfort as standard.</strong> A spotless car with room for you and your bags.</span>
        </li>
        <li style={{ display: "flex", gap: "14px", alignItems: "flex-start", fontSize: "17px", lineHeight: "1.5", color: "#2b332e" }}>
          <span style={{ flex: "0 0 auto", width: "28px", height: "28px", borderRadius: "50%", background: "#4db846", color: "#0a0c0b", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></span>
          <span><strong>Day and night.</strong> Early flights, late trains and the last orders run.</span>
        </li>
        <li style={{ display: "flex", gap: "14px", alignItems: "flex-start", fontSize: "17px", lineHeight: "1.5", color: "#2b332e" }}>
          <span style={{ flex: "0 0 auto", width: "28px", height: "28px", borderRadius: "50%", background: "#4db846", color: "#0a0c0b", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></span>
          <span><strong>Safe and trusted.</strong> Your journey is our priority, start to finish.</span>
        </li>
      </ul>
      <a className="btn-dark" href="tel:+447375414304" style={{ display: "inline-flex", alignItems: "center", gap: "12px", minHeight: "56px", marginTop: "36px", padding: "0 28px", borderRadius: "999px", background: "#0a0c0b", color: "#ffffff", textDecoration: "none", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "16px" }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4db846" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"></path></svg>
        Call 07375 414304
      </a>
    </div>
  </div>
</section>

{/* ============ REVIEWS ============ */}
<section id="reviews" aria-labelledby="reviews-title" style={{ background: "#f4f6f3", padding: "112px 32px 120px" }}>
  <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
      <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "9px 20px", borderRadius: "999px", border: "1px solid #d5dcd6", background: "#ffffff", fontSize: "14px", fontWeight: "500", color: "#3a433d" }}>
        <img src="/images/google.png" alt="" style={{ width: "16px", height: "16px", display: "block" }} />
        Testimonials
      </span>
      <h2 id="reviews-title" style={{ margin: "22px 0 0", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "clamp(36px, 4vw, 54px)", lineHeight: "1.05", letterSpacing: "-0.02em", textTransform: "uppercase", color: "#0e120f" }}>What our customers say</h2>
      <p style={{ margin: "16px 0 0", maxWidth: "520px", fontSize: "17px", lineHeight: "1.6", color: "#4a544d" }}>48 five-star reviews on Google and counting. Here are a few of our favourites.</p>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "24px", marginTop: "56px" }}>
      <figure style={{ margin: "0", background: "#ffffff", borderRadius: "18px", padding: "36px 36px 32px", display: "flex", flexDirection: "column", gap: "26px" }}>
        <span role="img" aria-label="Rated 5 out of 5 stars" style={{ display: "flex", gap: "6px", color: "#f4b400" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg></span>
        <blockquote style={{ margin: "0", flex: "1 1 auto", fontSize: "19px", lineHeight: "1.55", color: "#141816" }}>“After being let down by our local taxi service late on a Saturday, I called 7C’s Cabs and they picked us up just before 1am. Very polite, and extremely reasonable for a late call out. We will be calling you from now on for our nights out!”</blockquote>
        <figcaption style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <img src="/images/reviews/andi-phillips.png" alt="" style={{ width: "52px", height: "52px", borderRadius: "50%", objectFit: "cover", display: "block", flex: "0 0 auto" }} />
          <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span style={{ fontWeight: "600", fontSize: "16px", color: "#141816" }}>Andi Phillips</span>
            <span style={{ fontSize: "14px", color: "#5f6862" }}>Local Guide on Google</span>
          </span>
        </figcaption>
      </figure>
      <figure style={{ margin: "0", background: "#ffffff", borderRadius: "18px", padding: "36px 36px 32px", display: "flex", flexDirection: "column", gap: "26px" }}>
        <span role="img" aria-label="Rated 5 out of 5 stars" style={{ display: "flex", gap: "6px", color: "#f4b400" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg></span>
        <blockquote style={{ margin: "0", flex: "1 1 auto", fontSize: "19px", lineHeight: "1.55", color: "#141816" }}>“We booked Nick to collect us from Heathrow. He kept in contact while we were away and arrived exactly when he said he would. A very polite, friendly and efficient gentleman, and his car was immaculately clean.”</blockquote>
        <figcaption style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <img src="/images/reviews/jenny-andy-birch.png" alt="" style={{ width: "52px", height: "52px", borderRadius: "50%", objectFit: "cover", display: "block", flex: "0 0 auto" }} />
          <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span style={{ fontWeight: "600", fontSize: "16px", color: "#141816" }}>Jenny &amp; Andy Birch</span>
            <span style={{ fontSize: "14px", color: "#5f6862" }}>Google review</span>
          </span>
        </figcaption>
      </figure>
      <figure style={{ margin: "0", background: "#ffffff", borderRadius: "18px", padding: "36px 36px 32px", display: "flex", flexDirection: "column", gap: "26px" }}>
        <span role="img" aria-label="Rated 5 out of 5 stars" style={{ display: "flex", gap: "6px", color: "#f4b400" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg></span>
        <blockquote style={{ margin: "0", flex: "1 1 auto", fontSize: "19px", lineHeight: "1.55", color: "#141816" }}>“Nick is a great guy. Easy to get hold of, always on time and reliable. It’s brilliant having a good service like 7C’s Cabs in Calne! I would definitely recommend.”</blockquote>
        <figcaption style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <img src="/images/reviews/luke-bennett.png" alt="" style={{ width: "52px", height: "52px", borderRadius: "50%", objectFit: "cover", display: "block", flex: "0 0 auto" }} />
          <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span style={{ fontWeight: "600", fontSize: "16px", color: "#141816" }}>Luke Bennett</span>
            <span style={{ fontSize: "14px", color: "#5f6862" }}>Google review</span>
          </span>
        </figcaption>
      </figure>
      <figure style={{ margin: "0", background: "#ffffff", borderRadius: "18px", padding: "36px 36px 32px", display: "flex", flexDirection: "column", gap: "26px" }}>
        <span role="img" aria-label="Rated 5 out of 5 stars" style={{ display: "flex", gap: "6px", color: "#f4b400" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg></span>
        <blockquote style={{ margin: "0", flex: "1 1 auto", fontSize: "19px", lineHeight: "1.55", color: "#141816" }}>“Used 7C’s for the first time a couple of weeks ago and was very impressed with the service. Driver was on time and was very friendly and courteous.”</blockquote>
        <figcaption style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <img src="/images/reviews/allison-carey.png" alt="" style={{ width: "52px", height: "52px", borderRadius: "50%", objectFit: "cover", display: "block", flex: "0 0 auto" }} />
          <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span style={{ fontWeight: "600", fontSize: "16px", color: "#141816" }}>Allison Carey</span>
            <span style={{ fontSize: "14px", color: "#5f6862" }}>Local Guide on Google</span>
          </span>
        </figcaption>
      </figure>
      <figure style={{ margin: "0", background: "#ffffff", borderRadius: "18px", padding: "36px 36px 32px", display: "flex", flexDirection: "column", gap: "26px" }}>
        <span role="img" aria-label="Rated 5 out of 5 stars" style={{ display: "flex", gap: "6px", color: "#f4b400" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg></span>
        <blockquote style={{ margin: "0", flex: "1 1 auto", fontSize: "19px", lineHeight: "1.55", color: "#141816" }}>“We are from out of town and went to a wedding. 7C’s Cabs was punctual and polite, and kept us informed of how long all of our trips would take. I would definitely use again.”</blockquote>
        <figcaption style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <img src="/images/reviews/aaron-latimer.png" alt="" style={{ width: "52px", height: "52px", borderRadius: "50%", objectFit: "cover", display: "block", flex: "0 0 auto" }} />
          <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span style={{ fontWeight: "600", fontSize: "16px", color: "#141816" }}>Aaron Latimer</span>
            <span style={{ fontSize: "14px", color: "#5f6862" }}>Google review</span>
          </span>
        </figcaption>
      </figure>
      <figure style={{ margin: "0", background: "#ffffff", borderRadius: "18px", padding: "36px 36px 32px", display: "flex", flexDirection: "column", gap: "26px" }}>
        <span role="img" aria-label="Rated 5 out of 5 stars" style={{ display: "flex", gap: "6px", color: "#f4b400" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg></span>
        <blockquote style={{ margin: "0", flex: "1 1 auto", fontSize: "19px", lineHeight: "1.55", color: "#141816" }}>“Great service. First time using for our airport run. All on time, great communication and fair price. Will definitely use again.”</blockquote>
        <figcaption style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <img src="/images/reviews/vicky-craig.png" alt="" style={{ width: "52px", height: "52px", borderRadius: "50%", objectFit: "cover", display: "block", flex: "0 0 auto" }} />
          <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span style={{ fontWeight: "600", fontSize: "16px", color: "#141816" }}>Vicky Craig</span>
            <span style={{ fontSize: "14px", color: "#5f6862" }}>Google review</span>
          </span>
        </figcaption>
      </figure>
      <figure style={{ margin: "0", background: "#ffffff", borderRadius: "18px", padding: "36px 36px 32px", display: "flex", flexDirection: "column", gap: "26px" }}>
        <span role="img" aria-label="Rated 5 out of 5 stars" style={{ display: "flex", gap: "6px", color: "#f4b400" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg></span>
        <blockquote style={{ margin: "0", flex: "1 1 auto", fontSize: "19px", lineHeight: "1.55", color: "#141816" }}>“7Cs picked us up from Bristol Airport following a 4am arrival. Pick up instructions were easy and clear, and the drive was nice and relaxing. A nice way to end the holiday.”</blockquote>
        <figcaption style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <span aria-hidden="true" style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#0a0c0b", color: "#4db846", display: "flex", alignItems: "center", justifyContent: "center", flex: "0 0 auto", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "20px" }}>J</span>
          <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span style={{ fontWeight: "600", fontSize: "16px", color: "#141816" }}>James Simmons</span>
            <span style={{ fontSize: "14px", color: "#5f6862" }}>Google review</span>
          </span>
        </figcaption>
      </figure>
      <figure style={{ margin: "0", background: "#ffffff", borderRadius: "18px", padding: "36px 36px 32px", display: "flex", flexDirection: "column", gap: "26px" }}>
        <span role="img" aria-label="Rated 5 out of 5 stars" style={{ display: "flex", gap: "6px", color: "#f4b400" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg></span>
        <blockquote style={{ margin: "0", flex: "1 1 auto", fontSize: "19px", lineHeight: "1.55", color: "#141816" }}>“I have used Nick a few times now and would absolutely recommend him. He’s prompt, friendly and reliable.”</blockquote>
        <figcaption style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <img src="/images/reviews/natasha-brown.png" alt="" style={{ width: "52px", height: "52px", borderRadius: "50%", objectFit: "cover", display: "block", flex: "0 0 auto" }} />
          <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span style={{ fontWeight: "600", fontSize: "16px", color: "#141816" }}>Natasha Brown</span>
            <span style={{ fontSize: "14px", color: "#5f6862" }}>Google review</span>
          </span>
        </figcaption>
      </figure>
      <figure style={{ margin: "0", background: "#ffffff", borderRadius: "18px", padding: "36px 36px 32px", display: "flex", flexDirection: "column", gap: "26px" }}>
        <span role="img" aria-label="Rated 5 out of 5 stars" style={{ display: "flex", gap: "6px", color: "#f4b400" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg></span>
        <blockquote style={{ margin: "0", flex: "1 1 auto", fontSize: "19px", lineHeight: "1.55", color: "#141816" }}>“This company is by far the best around our area. It takes bookings after 9 o’clock in the evening and is 100% reliable.”</blockquote>
        <figcaption style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <img src="/images/reviews/dorina-stefanics.png" alt="" style={{ width: "52px", height: "52px", borderRadius: "50%", objectFit: "cover", display: "block", flex: "0 0 auto" }} />
          <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span style={{ fontWeight: "600", fontSize: "16px", color: "#141816" }}>Dorina Stefanics</span>
            <span style={{ fontSize: "14px", color: "#5f6862" }}>Google review</span>
          </span>
        </figcaption>
      </figure>
      <figure style={{ margin: "0", background: "#ffffff", borderRadius: "18px", padding: "36px 36px 32px", display: "flex", flexDirection: "column", gap: "26px" }}>
        <span role="img" aria-label="Rated 5 out of 5 stars" style={{ display: "flex", gap: "6px", color: "#f4b400" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg></span>
        <blockquote style={{ margin: "0", flex: "1 1 auto", fontSize: "19px", lineHeight: "1.55", color: "#141816" }}>“Great service and great price. I will definitely be using this service again in the future!”</blockquote>
        <figcaption style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <img src="/images/reviews/ryan-veal.png" alt="" style={{ width: "52px", height: "52px", borderRadius: "50%", objectFit: "cover", display: "block", flex: "0 0 auto" }} />
          <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span style={{ fontWeight: "600", fontSize: "16px", color: "#141816" }}>Ryan Veal</span>
            <span style={{ fontSize: "14px", color: "#5f6862" }}>Local Guide on Google</span>
          </span>
        </figcaption>
      </figure>
      <figure style={{ margin: "0", background: "#ffffff", borderRadius: "18px", padding: "36px 36px 32px", display: "flex", flexDirection: "column", gap: "26px" }}>
        <span role="img" aria-label="Rated 5 out of 5 stars" style={{ display: "flex", gap: "6px", color: "#f4b400" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg></span>
        <blockquote style={{ margin: "0", flex: "1 1 auto", fontSize: "19px", lineHeight: "1.55", color: "#141816" }}>“Quality service and a clean car. Highly recommended!”</blockquote>
        <figcaption style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <img src="/images/reviews/csaba-gere.png" alt="" style={{ width: "52px", height: "52px", borderRadius: "50%", objectFit: "cover", display: "block", flex: "0 0 auto" }} />
          <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span style={{ fontWeight: "600", fontSize: "16px", color: "#141816" }}>Csaba Gere</span>
            <span style={{ fontSize: "14px", color: "#5f6862" }}>Google review</span>
          </span>
        </figcaption>
      </figure>
      <figure style={{ margin: "0", background: "#ffffff", borderRadius: "18px", padding: "36px 36px 32px", display: "flex", flexDirection: "column", gap: "26px" }}>
        <span role="img" aria-label="Rated 5 out of 5 stars" style={{ display: "flex", gap: "6px", color: "#f4b400" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"></path></svg></span>
        <blockquote style={{ margin: "0", flex: "1 1 auto", fontSize: "19px", lineHeight: "1.55", color: "#141816" }}>“Great service.”</blockquote>
        <figcaption style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <img src="/images/reviews/michelle-mooney.png" alt="" style={{ width: "52px", height: "52px", borderRadius: "50%", objectFit: "cover", display: "block", flex: "0 0 auto" }} />
          <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span style={{ fontWeight: "600", fontSize: "16px", color: "#141816" }}>Michelle Mooney</span>
            <span style={{ fontSize: "14px", color: "#5f6862" }}>Google review</span>
          </span>
        </figcaption>
      </figure>
    </div>
    <div style={{ display: "flex", justifyContent: "center", marginTop: "48px" }}>
      <a className="btn-dark" href="https://www.google.com/maps?cid=11826312451147363620" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: "12px", minHeight: "56px", padding: "0 28px 0 12px", borderRadius: "999px", background: "#0a0c0b", color: "#ffffff", textDecoration: "none", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "16px" }}>
        <span style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <img src="/images/google.png" alt="" style={{ width: "20px", height: "20px", display: "block" }} />
        </span>
        View all reviews on Google
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4db846" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>
      </a>
    </div>
  </div>
</section>

{/* ============ CTA BAND ============ */}
<section aria-label="Call to book" style={{ background: "#4db846", color: "#0a0c0b", padding: "64px 32px" }}>
  <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "28px 48px" }}>
    <p style={{ margin: "0", flex: "1 1 480px", fontFamily: "var(--font-caveat), cursive", fontWeight: "600", fontSize: "clamp(38px, 4vw, 56px)", lineHeight: "1.05" }}>Sit back, relax… and let us take the journey.</p>
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "20px" }}>
      <span style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "700", fontSize: "14px", letterSpacing: "0.14em", textTransform: "uppercase" }}>Call today to book</span>
        <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "40px", lineHeight: "1.1" }}>07375 414304</span>
      </span>
      <a className="btn-dark" href="tel:+447375414304" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "58px", padding: "0 30px", borderRadius: "999px", background: "#0a0c0b", color: "#ffffff", textDecoration: "none", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "17px" }}>
        Call now
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4db846" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>
      </a>
    </div>
  </div>
</section>

{/* ============ FOOTER ============ */}
<footer id="contact" style={{ background: "#0a0c0b", color: "#ffffff", padding: "80px 32px 36px" }}>
  <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "48px 64px" }}>
      <div style={{ flex: "1.4 1 280px", minWidth: "0" }}>
        <img src="/images/logo-green.png" alt="7C's Cabs private hire" style={{ height: "110px", width: "auto", display: "block" }} />
        <p style={{ margin: "22px 0 0", maxWidth: "320px", fontSize: "16px", lineHeight: "1.6", color: "#b9c2bc" }}>Private hire for North Wiltshire. Where every ride matters.</p>
      </div>
      <nav aria-label="Footer" style={{ flex: "1 1 160px", minWidth: "0" }}>
        <h3 style={{ margin: "0", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "15px", letterSpacing: "0.12em", textTransform: "uppercase", color: "#4db846" }}>Explore</h3>
        <ul style={{ listStyle: "none", margin: "20px 0 0", padding: "0", display: "flex", flexDirection: "column", gap: "12px", fontSize: "16px" }}>
          <li><a className="footlink" href="#book">Book a ride</a></li>
          <li><Link className="footlink" href="/services">Services</Link></li>
          <li><Link className="footlink" href="/areas">Areas we cover</Link></li>
          <li><a className="footlink" href="#reviews">Reviews</a></li>
        </ul>
      </nav>
      <div style={{ flex: "1 1 180px", minWidth: "0" }}>
        <h3 style={{ margin: "0", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "15px", letterSpacing: "0.12em", textTransform: "uppercase", color: "#4db846" }}>Areas</h3>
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
        <h3 style={{ margin: "0", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: "800", fontSize: "15px", letterSpacing: "0.12em", textTransform: "uppercase", color: "#4db846" }}>Contact us</h3>
        <ul style={{ listStyle: "none", margin: "20px 0 0", padding: "0", display: "flex", flexDirection: "column", gap: "16px", fontSize: "16px" }}>
          <li style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4db846" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"></path></svg>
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
      <ul aria-label="Ways to pay" style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px" }}>
        
        <li style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "46px", height: "30px", borderRadius: "5px", background: "#ffffff", boxShadow: "0 1px 2px rgba(0,0,0,0.25)" }}><svg role="img" aria-label="PayPal" width="18" height="21" viewBox="29 0 51 59"><path d="M43.1642 56.413L44.1763 49.985L41.922 49.9327H31.1577L38.6384 2.49905C38.6613 2.35584 38.737 2.22233 38.8473 2.12752C38.9576 2.03272 39.0991 1.98047 39.2461 1.98047H57.3966C63.4224 1.98047 67.5806 3.23437 69.7518 5.70926C70.7695 6.87031 71.4179 8.08356 71.7315 9.41873C72.0601 10.8197 72.0662 12.4935 71.7448 14.535L71.7214 14.684V15.9921L72.7397 16.5687C73.5969 17.0234 74.2776 17.544 74.8001 18.14C75.6713 19.1326 76.2344 20.3943 76.4723 21.89C76.7179 23.4284 76.6366 25.259 76.2344 27.3314C75.7699 29.7154 75.019 31.7917 74.0052 33.4906C73.0722 35.0561 71.8841 36.3542 70.4737 37.3607C69.1268 38.3166 67.5265 39.0424 65.7173 39.5069C63.9638 39.9631 61.9653 40.1937 59.7728 40.1937H58.3602C57.3504 40.1937 56.3689 40.5575 55.5991 41.2097C54.8271 41.8754 54.3157 42.7844 54.1592 43.7793L54.0528 44.358L52.2648 55.6872L52.1834 56.1033C52.1623 56.2353 52.1255 56.301 52.0715 56.3456C52.023 56.3857 51.9534 56.413 51.8854 56.413H43.1642Z" fill="#253B80"></path><path d="M73.7034 14.8354C73.6493 15.1818 73.5875 15.5359 73.5179 15.8997C71.1238 28.1891 62.9351 32.4346 52.4759 32.4346H47.1508C45.8719 32.4346 44.7941 33.3634 44.5947 34.625L41.868 51.9167L41.096 56.818C40.9662 57.6462 41.6051 58.3932 42.4407 58.3932H51.886C53.0045 58.3932 53.9542 57.5805 54.1303 56.4776L54.2233 55.9975L56.0018 44.7123L56.116 44.0934C56.2898 42.9866 57.2418 42.1739 58.3603 42.1739H59.7729C68.9236 42.1739 76.0874 38.4586 78.1812 27.7073C79.0557 23.2161 78.6029 19.466 76.2885 16.8285C75.5883 16.0332 74.7194 15.3734 73.7034 14.8354Z" fill="#179BD7"></path><path d="M71.1984 13.8379C70.833 13.7315 70.4553 13.6347 70.0682 13.5476C69.6794 13.4625 69.2806 13.3871 68.8706 13.3213C67.4346 13.089 65.8616 12.9788 64.1761 12.9788H49.9498C49.5994 12.9788 49.2669 13.0581 48.9689 13.2013C48.3127 13.5167 47.8253 14.1379 47.7072 14.8983L44.6804 34.0668L44.5935 34.626C44.7929 33.3644 45.8708 32.4355 47.1497 32.4355H52.4748C62.9339 32.4355 71.1232 28.1882 73.5167 15.9007C73.588 15.5369 73.6482 15.1828 73.7022 14.8364C73.0967 14.5152 72.4405 14.2404 71.7342 14.0062C71.5605 13.9482 71.3805 13.8921 71.1984 13.8379Z" fill="#222D65"></path><path d="M47.7074 14.8979C47.8255 14.1374 48.3134 13.5162 48.969 13.2027C49.2693 13.0595 49.6001 12.9802 49.95 12.9802H64.1768C65.8623 12.9802 67.4353 13.0905 68.8708 13.3227C69.2813 13.3885 69.6801 13.464 70.0689 13.5491C70.456 13.6362 70.8331 13.733 71.1991 13.8394C71.3807 13.8936 71.5606 13.9496 71.7366 14.0058C72.4429 14.2399 73.0991 14.5166 73.7046 14.8359C74.417 10.2944 73.699 7.2022 71.2437 4.40218C68.5366 1.31969 63.6504 0 57.3984 0H39.2474C37.9702 0 36.8812 0.928773 36.6834 2.19237L29.1236 50.1136C28.9743 51.0616 29.7057 51.9172 30.6615 51.9172H41.8676L44.6811 34.0663L47.7074 14.8979Z" fill="#253B80"></path></svg></li>
        <li style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "46px", height: "30px", borderRadius: "5px", background: "#ffffff", boxShadow: "0 1px 2px rgba(0,0,0,0.25)" }}><svg role="img" aria-label="Visa" width="32" height="11" viewBox="0 0 130 42"><path d="M32.4128 41.0541H21.1928L12.7791 8.95547C12.3798 7.47894 11.5319 6.1736 10.2846 5.55837C7.17185 4.01229 3.74183 2.78185 0 2.16127V0.925479H18.0746C20.5691 0.925479 22.4401 2.78185 22.7519 4.9378L27.1174 28.0916L38.3319 0.925479H49.2401L32.4128 41.0541ZM55.4765 41.0541H44.8801L53.6056 0.925479H64.202L55.4765 41.0541ZM77.9111 12.0423C78.223 9.88101 80.0939 8.64522 82.2766 8.64522C85.7066 8.33493 89.443 8.9555 92.5612 10.4962L94.4321 1.85637C91.3139 0.620572 87.8839 0 84.7712 0C74.4866 0 67.0029 5.5584 67.0029 13.2728C67.0029 19.1415 72.3038 22.2229 76.0457 24.0793C80.0939 25.9303 81.653 27.1661 81.3411 29.0171C81.3411 31.7936 78.2229 33.0294 75.1102 33.0294C71.3684 33.0294 67.6266 32.1039 64.202 30.5578L62.3311 39.2031C66.0729 40.7438 70.1211 41.3644 73.8629 41.3644C85.3948 41.6693 92.5612 36.1162 92.5612 27.7813C92.5612 17.2851 77.9111 16.6699 77.9111 12.0423ZM129.646 41.0541L121.232 0.925479H112.195C110.324 0.925479 108.453 2.16127 107.829 4.01229L92.2494 41.0541H103.158L105.335 35.1907H118.738L119.985 41.0541H129.646ZM113.754 11.732L116.867 26.8558H108.141L113.754 11.732Z" fillRule="evenodd" clipRule="evenodd" fill="#172B85"></path></svg></li>
        <li style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "46px", height: "30px", borderRadius: "5px", background: "#ffffff", boxShadow: "0 1px 2px rgba(0,0,0,0.25)" }}><svg role="img" aria-label="Mastercard" width="28" height="18" viewBox="0 0 120 74"><path d="M59.5312 64.3305C53.2258 69.7718 45.0467 73.0566 36.1091 73.0566C16.1666 73.0566 0 56.7023 0 36.5283C0 16.3543 16.1666 0 36.1091 0C45.0467 0 53.2258 3.28481 59.5312 8.72611C65.8366 3.28481 74.0158 0 82.9534 0C102.896 0 119.062 16.3543 119.062 36.5283C119.062 56.7023 102.896 73.0566 82.9534 73.0566C74.0158 73.0566 65.8366 69.7718 59.5312 64.3305Z" fillRule="evenodd" clipRule="evenodd" fill="#ED0006"></path><path d="M59.5312 64.3305C67.2952 57.6305 72.2182 47.661 72.2182 36.5283C72.2182 25.3956 67.2952 15.4261 59.5312 8.72611C65.8366 3.28481 74.0158 0 82.9534 0C102.896 0 119.062 16.3543 119.062 36.5283C119.062 56.7023 102.896 73.0566 82.9534 73.0566C74.0158 73.0566 65.8366 69.7718 59.5312 64.3305Z" fillRule="evenodd" clipRule="evenodd" fill="#F9A000"></path><path d="M59.5314 8.72632C67.2952 15.4263 72.2182 25.3957 72.2182 36.5284C72.2182 47.661 67.2952 57.6304 59.5314 64.3304C51.7675 57.6304 46.8445 47.661 46.8445 36.5284C46.8445 25.3957 51.7675 15.4263 59.5314 8.72632Z" fillRule="evenodd" clipRule="evenodd" fill="#FF5E00"></path></svg></li>
        <li style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "46px", height: "30px", borderRadius: "5px", boxShadow: "0 1px 2px rgba(0,0,0,0.25)", background: "#1F72CD", overflow: "hidden" }}><svg role="img" aria-label="American Express" width="46" height="30" viewBox="30 28 166 111" preserveAspectRatio="xMidYMid slice"><rect x="21.3229" y="21.3229" width="182.562" height="124.354" rx="14.5521" fill="#1F72CD"></rect><path d="M53.2035 64.9792L35.875 103.327H56.6196L59.1913 97.2124H65.0697L67.6415 103.327H90.4755V98.6601L92.5101 103.327H104.322L106.356 98.5614V103.327H153.845L159.619 97.3712L165.026 103.327L189.417 103.376L172.034 84.26L189.417 64.9792H165.404L159.783 70.8246L154.547 64.9792H102.885L98.4493 74.877L93.909 64.9792H73.2077V69.487L70.9048 64.9792H53.2035ZM124.118 70.4246H151.388L159.729 79.434L168.338 70.4246H176.679L164.006 84.2545L176.679 97.9251H167.96L159.619 88.811L150.966 97.9251H124.118V70.4246ZM130.852 81.1454V76.1222V76.1174H147.868L155.293 84.1507L147.539 92.228H130.852V86.7441H145.729V81.1454H130.852ZM57.2174 70.4246H67.3293L78.8233 96.4281V70.4246H89.9005L98.7782 89.069L106.96 70.4246H117.982V97.9413H111.275L111.221 76.3794L101.443 97.9413H95.4439L85.6117 76.3794V97.9413H71.8148L69.1992 91.7724H55.0679L52.4577 97.9359H45.0655L57.2174 70.4246ZM57.4809 86.0693L62.1366 75.08L66.7869 86.0693H57.4809Z" fillRule="evenodd" clipRule="evenodd" fill="white"></path></svg></li>
      </ul>
    </div>
  </div>
</footer>

</div>  );
}
